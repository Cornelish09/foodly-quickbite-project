"""
food_embedding_index.py
───────────────────────
Solusi Big Data untuk Foodly AI.

MASALAH ARSITEKTUR SEBELUMNYA:
    Zero-shot pipeline CLIP mengirim SEMUA label ke model setiap query.
    Karena VRAM dan waktu terbatas, ada batasan max_labels=180.
    Artinya: ribuan label taxonomy tidak pernah dipakai sama sekali.

SOLUSI — Embedding Index (standar industri):
    1. Pre-compute: encode SEMUA sinonim taxonomy ke vector CLIP SEKALI saja
       → simpan ke disk sebagai cache (.npy + .json)
    2. Query time: encode gambar user → cosine_similarity vs semua text vectors
       → hasilnya top-k label paling mirip
    3. Matrix multiply jauh lebih cepat dari inference CLIP berulang
    4. Bisa handle 10.000+ label tanpa penalty waktu query

PERBANDINGAN:
    | Cara lama          | Embedding Index          |
    |--------------------|--------------------------|
    | Max 180 label      | Unlimited (10.000+)      |
    | Inference per label| Pre-computed, 1x saja    |
    | Tambah label baru  | Slow (rebuild candidates)| 
    | Tambah label baru  | Fast (add_label())       |
    | Cocok Big Data?    | TIDAK                    |
    | Cocok Big Data?    | YA                       |

Ini teknik yang sama yang dipakai di production (Spotify, Pinterest, dll)
untuk large-scale visual search.
"""

from __future__ import annotations

import json
import os
from pathlib import Path
from typing import Any

import numpy as np
import torch
import torch.nn.functional as F
from transformers import CLIPModel, CLIPProcessor


# Path default untuk cache embedding
DEFAULT_INDEX_DIR = Path(__file__).parent / "embedding_cache"


class FoodEmbeddingIndex:
    """
    Index embedding CLIP untuk seluruh taxonomy makanan.

    Pipeline:
    1. build()   — encode semua sinonim taxonomy, simpan ke cache
    2. search()  — query image → top-k hasil paling relevan
    3. add_label() — tambah label baru tanpa rebuild semua (berguna pas demo!)

    Cara pakai:
        index = FoodEmbeddingIndex(processor, model, device)
        index.build(taxonomy_labels)  # atau load_from_cache()
        results = index.search(image_embedding, top_k=10)
    """

    def __init__(
        self,
        processor: CLIPProcessor,
        model: CLIPModel,
        device: str = "cpu",
        cache_dir: Path | str = DEFAULT_INDEX_DIR,
    ) -> None:
        self.processor = processor
        self.model = model
        self.device = device
        self.cache_dir = Path(cache_dir)

        # Data inti index
        # _label_texts[i] = teks sinonim ke-i
        # _canonical_names[i] = nama kanonik untuk sinonim ke-i
        # _embeddings = tensor (N, 512) — N = jumlah total sinonim
        self._label_texts: list[str] = []
        self._canonical_names: list[str] = []
        self._embeddings: torch.Tensor | None = None

        self._is_built = False

    # ─── BUILD ────────────────────────────────────────────────────────────

    def build(
        self,
        taxonomy: dict[str, list[str]],
        batch_size: int = 64,
        save_cache: bool = True,
    ) -> None:
        """
        Encode semua sinonim dari taxonomy ke CLIP text embeddings.

        Args:
            taxonomy:   dict canonical_name → list[sinonim]
            batch_size: batch encoding untuk efisiensi memory
            save_cache: simpan hasil ke disk agar tidak perlu rebuild

        Kenapa batch_size=64?
        CLIP text encoder bisa proses banyak teks sekaligus.
        Batch 64 = optimal antara kecepatan dan memory usage.
        """
        print(
            f"[FoodEmbeddingIndex] Building index dari "
            f"{len(taxonomy)} kategori makanan..."
        )

        all_texts: list[str] = []
        all_canonicals: list[str] = []

        for canonical, synonyms in taxonomy.items():
            for synonym in synonyms:
                if synonym and len(synonym.strip()) >= 3:
                    all_texts.append(synonym.strip().lower())
                    all_canonicals.append(canonical)

        total = len(all_texts)
        print(f"[FoodEmbeddingIndex] Total sinonim yang akan di-encode: {total}")

        all_embeddings: list[torch.Tensor] = []

        for start in range(0, total, batch_size):
            batch = all_texts[start : start + batch_size]

            inputs = self.processor(
                text=batch,
                return_tensors="pt",
                padding=True,
                truncation=True,
                max_length=77,  # CLIP max token length
            ).to(self.device)

            with torch.no_grad():
                text_features = self.model.get_text_features(**inputs)

            text_features = F.normalize(text_features, p=2, dim=-1)
            all_embeddings.append(text_features.cpu())

            if (start // batch_size + 1) % 5 == 0:
                done = min(start + batch_size, total)
                print(
                    f"[FoodEmbeddingIndex] Progress: {done}/{total} "
                    f"({100*done//total}%)"
                )

        self._embeddings = torch.cat(all_embeddings, dim=0)
        self._label_texts = all_texts
        self._canonical_names = all_canonicals
        self._is_built = True

        print(
            f"[FoodEmbeddingIndex] Index selesai dibangun. "
            f"Shape: {self._embeddings.shape}"
        )

        if save_cache:
            self.save_cache()

    # ─── CACHE I/O ────────────────────────────────────────────────────────

    def save_cache(self) -> None:
        """
        Simpan index ke disk.
        Format:
            embedding_cache/embeddings.npy  — matrix embedding (N, 512)
            embedding_cache/labels.json     — teks + nama kanonik
        """
        if not self._is_built:
            raise RuntimeError("Index belum dibangun. Panggil build() dulu.")

        self.cache_dir.mkdir(parents=True, exist_ok=True)

        emb_path = self.cache_dir / "embeddings.npy"
        label_path = self.cache_dir / "labels.json"

        np.save(str(emb_path), self._embeddings.numpy())

        with open(label_path, "w", encoding="utf-8") as f:
            json.dump(
                {
                    "label_texts": self._label_texts,
                    "canonical_names": self._canonical_names,
                    "total": len(self._label_texts),
                },
                f,
                ensure_ascii=False,
                indent=2,
            )

        size_mb = emb_path.stat().st_size / (1024 * 1024)
        print(
            f"[FoodEmbeddingIndex] Cache tersimpan: "
            f"{emb_path} ({size_mb:.1f} MB), "
            f"{len(self._label_texts)} label"
        )

    def load_cache(self) -> bool:
        """
        Load index dari cache.
        Return True kalau berhasil, False kalau cache tidak ada.
        """
        emb_path = self.cache_dir / "embeddings.npy"
        label_path = self.cache_dir / "labels.json"

        if not emb_path.exists() or not label_path.exists():
            print("[FoodEmbeddingIndex] Cache tidak ditemukan, perlu build().")
            return False

        try:
            embeddings_np = np.load(str(emb_path))
            self._embeddings = torch.from_numpy(embeddings_np)

            with open(label_path, "r", encoding="utf-8") as f:
                data = json.load(f)

            self._label_texts = data["label_texts"]
            self._canonical_names = data["canonical_names"]
            self._is_built = True

            print(
                f"[FoodEmbeddingIndex] Cache loaded: "
                f"{len(self._label_texts)} label, "
                f"shape {self._embeddings.shape}"
            )
            return True

        except Exception as e:
            print(f"[FoodEmbeddingIndex] Gagal load cache: {e}")
            return False

    def invalidate_cache(self) -> None:
        """Hapus cache — force rebuild next time."""
        for f in ["embeddings.npy", "labels.json"]:
            path = self.cache_dir / f
            if path.exists():
                path.unlink()
        print("[FoodEmbeddingIndex] Cache dihapus.")

    # ─── SEARCH ───────────────────────────────────────────────────────────

    def search(
        self,
        image_embedding: torch.Tensor,
        top_k: int = 10,
    ) -> list[dict[str, Any]]:
        """
        Cari label paling mirip dengan gambar.

        Args:
            image_embedding: tensor (1, 512) hasil encode gambar CLIP
            top_k: jumlah hasil teratas

        Returns:
            list[dict] dengan keys: label, canonical, score

        Cara kerjanya:
            cosine_similarity(image_emb, all_text_embs)
            → scores tensor (N,)
            → ambil top-k index
            → map ke nama label + kanonik

        Ini O(N) dot product — jauh lebih cepat dari N kali CLIP inference.
        Dengan N=5000 label, ini selesai dalam <10ms di CPU biasa.
        """
        if not self._is_built or self._embeddings is None:
            raise RuntimeError("Index belum siap. Panggil build() atau load_cache().")

        image_emb = image_embedding.to("cpu")

        # Cosine similarity: dot product karena embeddings sudah di-normalize
        # Shape: (N,)
        scores = (self._embeddings @ image_emb.T).squeeze(-1)

        top_k_indices = scores.topk(min(top_k, len(scores))).indices

        results = []
        seen_canonicals: set[str] = set()

        for idx in top_k_indices:
            idx = idx.item()
            canonical = self._canonical_names[idx]
            score = float(scores[idx])

            results.append(
                {
                    "label": self._label_texts[idx],
                    "canonical": canonical,
                    "score": round(score, 4),
                    "is_top_per_canonical": canonical not in seen_canonicals,
                }
            )
            seen_canonicals.add(canonical)

        return results

    def get_top_canonicals(
        self,
        image_embedding: torch.Tensor,
        top_k: int = 5,
    ) -> list[dict[str, Any]]:
        """
        Seperti search(), tapi dedupe per nama kanonik.
        Berguna untuk menampilkan hasil bersih ke user.

        Contoh: kalau ada 3 sinonim "ayam geprek" yang masuk top-10,
        hanya canonical "ayam geprek" yang muncul sekali dengan score tertinggi.
        """
        all_results = self.search(image_embedding, top_k=top_k * 10)

        seen: dict[str, dict] = {}
        for r in all_results:
            c = r["canonical"]
            if c not in seen or r["score"] > seen[c]["score"]:
                seen[c] = r

        sorted_unique = sorted(seen.values(), key=lambda x: x["score"], reverse=True)
        return sorted_unique[:top_k]

    # ─── DYNAMIC ADD (untuk demo saat ada request menu baru) ──────────────

    def add_label(
        self,
        label_text: str,
        canonical_name: str,
        persist: bool = True,
    ) -> None:
        """
        Tambah label baru ke index TANPA rebuild semua.
        Berguna saat presentasi: mahasiswa lain request menu yang belum ada.

        Args:
            label_text:     sinonim baru (misal "mie lidi pedas")
            canonical_name: nama kanonik (misal "mie lidi")
            persist:        simpan ke cache setelah penambahan

        Cara kerjanya:
            1. Encode 1 teks baru → 1 embedding vector (sangat cepat, <100ms)
            2. Concat ke matrix embedding yang ada
            3. Simpan ke cache (opsional)
        """
        label_text = label_text.strip().lower()

        if not self._is_built:
            raise RuntimeError("Index belum siap.")

        inputs = self.processor(
            text=[label_text],
            return_tensors="pt",
            padding=True,
            truncation=True,
            max_length=77,
        ).to(self.device)

        with torch.no_grad():
            new_emb = self.model.get_text_features(**inputs)

        new_emb = F.normalize(new_emb, p=2, dim=-1).cpu()

        self._embeddings = torch.cat([self._embeddings, new_emb], dim=0)
        self._label_texts.append(label_text)
        self._canonical_names.append(canonical_name)

        print(
            f"[FoodEmbeddingIndex] Label baru ditambahkan: "
            f"'{label_text}' → '{canonical_name}'. "
            f"Total: {len(self._label_texts)}"
        )

        if persist:
            self.save_cache()

    # ─── INFO ─────────────────────────────────────────────────────────────

    def stats(self) -> dict:
        """Statistik index — berguna untuk slide presentasi."""
        if not self._is_built:
            return {"status": "belum dibangun"}

        unique_canonicals = len(set(self._canonical_names))
        total_synonyms = len(self._label_texts)
        emb_shape = list(self._embeddings.shape) if self._embeddings is not None else []

        return {
            "status": "ready",
            "total_synonyms": total_synonyms,
            "unique_food_categories": unique_canonicals,
            "avg_synonyms_per_food": round(total_synonyms / max(unique_canonicals, 1), 1),
            "embedding_shape": emb_shape,
            "embedding_dim": emb_shape[1] if len(emb_shape) > 1 else 0,
            "cache_dir": str(self.cache_dir),
        }