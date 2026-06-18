"""
food_search_engine.py (v3 — Hybrid Architecture)
──────────────────────────────────────────────────
Class utama FoodSearchEngine — hybrid Gemini Vision + CLIP Embedding Index.

ARSITEKTUR v3:
    PRIMARY:  Gemini Vision → multimodal LLM untuk label makanan Indonesia
    BACKUP:   CLIP Embedding Index → cosine similarity Big Data
    RETRIEVAL: VisualRetriever → kemiripan gambar user vs menu Foodly
    FUSION:   embedding_score + visual_score + text_match_score

CARA MENJELASKAN KE DOSEN:
    "Kami mengimplementasikan arsitektur hybrid. Untuk pengenalan gambar,
     sistem memakai multimodal vision model sebagai recognizer utama untuk
     mengubah gambar menjadi label makanan. Setelah label didapat, backend
     Python melakukan normalization, retrieval, filtering, dan ranking ke
     data menu Foodly. Selain itu, saya juga membuat CLIP embedding index
     sebagai backup dan sebagai pendekatan big data retrieval, karena
     seluruh label taxonomy makanan diubah menjadi vector embedding dan
     dicari menggunakan cosine similarity."
"""

from __future__ import annotations

from pathlib import Path

import torch
import torch.nn.functional as F
from PIL import Image
from transformers import CLIPModel, CLIPProcessor

from core.food_taxonomy import (
    FOOD_TAXONOMY,
    get_canonical_from_synonym,
)

from core.food_utils import (
    build_menu_prompt,
    score_confidence_label,
    text_match_score,
    rank_results,
)

from core.visual_retriever import VisualRetriever
from core.food_embedding_index import FoodEmbeddingIndex
from core.vision_food_labeler import VisionFoodLabeler


class FoodSearchEngine:
    """
    Engine utama Foodly — Hybrid Big Data Architecture.

    Pipeline:
    1. STARTUP: Load CLIP model → build/load embedding index dari taxonomy.
    2. QUERY:   Gemini Vision (primary) → label makanan Indonesia.
                CLIP Embedding Index (backup) → cosine similarity.
    3. RETRIEVAL: Bandingkan gambar user vs imageUrl menu Foodly (VisualRetriever).
    4. FUSION:  Gabungkan embedding_score + visual_score + text_match_score.
    5. RETURN:  Nama makanan, menu IDs, restaurant IDs.
    """

    MODEL_NAME = "openai/clip-vit-base-patch32"
    CACHE_DIR = Path(__file__).parent.parent / "embedding_cache"

    def __init__(self) -> None:
        print(f"[FoodSearchEngine] Loading CLIP model: {self.MODEL_NAME}")

        self.device = "cuda" if torch.cuda.is_available() else "cpu"

        self._processor = CLIPProcessor.from_pretrained(self.MODEL_NAME)
        self._model = CLIPModel.from_pretrained(self.MODEL_NAME).to(self.device)
        self._model.eval()

        print(f"[FoodSearchEngine] Device: {self.device}")

        self._embedding_index = FoodEmbeddingIndex(
            processor=self._processor,
            model=self._model,
            device=self.device,
            cache_dir=self.CACHE_DIR,
        )

        loaded = self._embedding_index.load_cache()
        if not loaded:
            print("[FoodSearchEngine] Cache tidak ada, building index dari taxonomy...")
            self._embedding_index.build(
                taxonomy=FOOD_TAXONOMY,
                batch_size=64,
                save_cache=True,
            )

        stats = self._embedding_index.stats()
        print(
            f"[FoodSearchEngine] Index siap: "
            f"{stats['total_synonyms']} sinonim, "
            f"{stats['unique_food_categories']} kategori"
        )

        self._visual_retriever = VisualRetriever(model_name=self.MODEL_NAME)
        self._vision_labeler = VisionFoodLabeler()

    def predict(
        self,
        image: Image.Image,
        firestore_labels: list[str] | None = None,
        menu_candidates: list[dict] | None = None,
    ) -> dict:
        """Pipeline lengkap: gambar → hasil pencarian Foodly."""
        menu_candidates = menu_candidates or []

        image_embedding = self._encode_image(image)

        top_results = self._embedding_index.get_top_canonicals(
            image_embedding=image_embedding,
            top_k=10,
        )

        if firestore_labels:
            self._sync_firestore_labels(firestore_labels)
            top_results = self._embedding_index.get_top_canonicals(
                image_embedding=image_embedding,
                top_k=10,
            )

        if not top_results:
            return self._empty_result("Tidak ada hasil dari embedding index.")

        top_result = top_results[0]
        embedding_label = top_result["canonical"]
        embedding_score = top_result["score"]

        # ── PRIMARY: Gemini Vision ──────────────────────────────────────────
        vision_result = self._vision_labeler.predict(
            image=image,
            allowed_labels=list(FOOD_TAXONOMY.keys()),
        )

        if vision_result and vision_result.get("food_name"):
            zero_shot_label = str(vision_result["food_name"]).strip().lower()
            recognition_source = "gemini_vision"
        else:
            zero_shot_label = embedding_label
            recognition_source = "clip_embedding"
        # ────────────────────────────────────────────────────────────────────

        second_score = top_results[1]["score"] if len(top_results) > 1 else 0.0
        score_gap = embedding_score - second_score

        confidence = score_confidence_label(embedding_score)
        if recognition_source == "gemini_vision":
            # Pakai confidence dari Gemini kalau dia yang jadi primary
            confidence = str(vision_result.get("confidence") or confidence)
        elif score_gap < 0.015:
            confidence = "rendah"

        visual_matches = []
        if menu_candidates:
            visual_matches = self._visual_retriever.retrieve(
                query_image=image,
                menu_candidates=menu_candidates,
                top_n=15,
            )

        retrieved_menus = self._fusion_rerank(
            zero_shot_label=zero_shot_label,
            embedding_score=embedding_score,
            visual_matches=visual_matches,
            menu_candidates=menu_candidates,
        )

        retrieved_menu_ids = [m["id"] for m in retrieved_menus if m.get("id")]
        retrieved_restaurant_ids = list(dict.fromkeys(
            m["restaurantId"] for m in retrieved_menus if m.get("restaurantId")
        ))

        top_labels = self._dedupe([r["canonical"] for r in top_results[:5]])

        debug_top_results = [
            {"label": r["label"], "canonical": r["canonical"], "score": r["score"]}
            for r in top_results[:10]
        ]

        debug_visual_matches = [
            {
                "id": m.get("id"),
                "foodName": m.get("foodName"),
                "restaurantId": m.get("restaurantId"),
                "imageUrl": m.get("imageUrl"),
                "visual_score": m.get("visual_score"),
            }
            for m in visual_matches[:10]
        ]

        final_food_name = self._choose_final_food_name(zero_shot_label, retrieved_menus)

        return {
            "food_name": final_food_name,
            "zero_shot_label": zero_shot_label,
            "embedding_label": embedding_label,
            "recognition_source": recognition_source,
            "vision_result": vision_result,
            "confidence": confidence,
            "score": round(embedding_score, 4),
            "score_gap": round(score_gap, 4),
            "top_labels": top_labels,
            "retrieved_menu_ids": retrieved_menu_ids,
            "retrieved_restaurant_ids": retrieved_restaurant_ids,
            "description": (
                f"Terdeteksi sebagai {final_food_name} "
                f"(source: {recognition_source}, confidence: {confidence})"
            ),
            "debug_top_results": debug_top_results,
            "debug_visual_matches": debug_visual_matches,
            "index_stats": self._embedding_index.stats(),
        }

    def _encode_image(self, image: Image.Image) -> torch.Tensor:
        inputs = self._processor(images=image, return_tensors="pt").to(self.device)
        with torch.no_grad():
            image_features = self._model.get_image_features(**inputs)
        return F.normalize(image_features, p=2, dim=-1)

    def _sync_firestore_labels(self, firestore_labels: list[str]) -> None:
        """Tambah label Firestore baru ke index tanpa rebuild."""
        existing = set(self._embedding_index._label_texts)
        new_labels = [
            l.strip().lower() for l in firestore_labels
            if l and l.strip().lower() not in existing and len(l.strip()) >= 3
        ]
        if not new_labels:
            return
        print(f"[FoodSearchEngine] Sync {len(new_labels)} label baru dari Firestore...")
        for label in new_labels:
            canonical = get_canonical_from_synonym(label)
            self._embedding_index.add_label(label, canonical, persist=False)
        self._embedding_index.save_cache()

    def _fusion_rerank(
        self,
        zero_shot_label: str,
        embedding_score: float,
        visual_matches: list[dict],
        menu_candidates: list[dict],
    ) -> list[dict]:
        """Fusion: 60% visual + 30% text match + 10% embedding confidence."""
        visual_score_map = {
            str(m.get("id") or m.get("menuId") or ""): float(m.get("visual_score") or 0.0)
            for m in visual_matches
        }
        scored = []
        for menu in menu_candidates:
            menu_id = str(menu.get("id") or menu.get("menuId") or "")
            food_name = str(menu.get("foodName") or "")
            menu_prompt = build_menu_prompt(food_name, str(menu.get("category") or ""), str(menu.get("description") or ""))
            t_score = text_match_score(zero_shot_label, menu_prompt)
            v_score = visual_score_map.get(menu_id, 0.0)
            final_score = 0.60 * v_score + 0.30 * t_score + 0.10 * embedding_score
            scored.append({
                **menu,
                "id": menu_id,
                "restaurantId": str(menu.get("restaurantId") or ""),
                "imageUrl": str(menu.get("imageUrl") or ""),
                "visual_score": round(v_score, 4),
                "text_match_score": round(t_score, 4),
                "embedding_score": round(embedding_score, 4),
                "final_score": round(final_score, 4),
            })
        ranked = rank_results(scored, score_key="final_score", top_n=10)
        return [m for m in ranked if m.get("final_score", 0.0) >= 0.08]

    def _choose_final_food_name(self, zero_shot_label: str, retrieved_menus: list[dict]) -> str:
        """
        Pilih nama makanan final.

        Kalau visual retrieval menemukan menu Foodly yang kuat, pakai nama menu.
        Kalau tidak ada menu candidate, pakai hasil recognizer utama.
        """
        if retrieved_menus:
            best = retrieved_menus[0]
            best_food_name = str(best.get("foodName") or "").strip()
            best_visual_score = float(best.get("visual_score") or 0.0)

            if best_food_name and best_visual_score >= 0.20:
                return best_food_name.lower()

        return zero_shot_label

    def _dedupe(self, labels: list[str]) -> list[str]:
        seen: set[str] = set()
        return [l for l in labels if not (l in seen or seen.add(l))]

    def _empty_result(self, message: str) -> dict:
        return {
            "error": message, "food_name": "", "zero_shot_label": "",
            "confidence": "rendah", "score": 0.0, "score_gap": 0.0,
            "top_labels": [], "retrieved_menu_ids": [], "retrieved_restaurant_ids": [],
            "description": message, "debug_top_results": [], "debug_visual_matches": [],
        }

    def add_menu_on_the_fly(self, food_name: str, synonyms: list[str] | None = None) -> dict:
        """
        Tambah menu baru secara live selama presentasi.
        Tidak perlu restart server sama sekali.
        """
        all_labels = [food_name] + (synonyms or [])
        added = []
        for label in all_labels:
            label = label.strip().lower()
            if label and len(label) >= 3:
                self._embedding_index.add_label(label, food_name.lower(), persist=False)
                added.append(label)
        if added:
            self._embedding_index.save_cache()
        return {
            "message": f"Menu '{food_name}' berhasil ditambahkan.",
            "labels_added": added,
            "total_index_size": len(self._embedding_index._label_texts),
        }

    def get_index_stats(self) -> dict:
        return self._embedding_index.stats()