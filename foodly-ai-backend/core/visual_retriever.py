"""
visual_retriever.py
───────────────────
Backend Python untuk visual retrieval Foodly.

Tugas:
1. Download gambar menu dari imageUrl.
2. Encode gambar user dan gambar menu menggunakan CLIP.
3. Hitung cosine similarity.
4. Ambil menu yang paling mirip secara visual.

Ini bagian penting untuk menjelaskan ke dosen:
Foodly tidak hanya melakukan klasifikasi gambar, tetapi juga melakukan
retrieval berbasis kemiripan visual antara gambar user dan gambar menu.
"""

from __future__ import annotations

import io
from typing import Any

import requests
import torch
import torch.nn.functional as F
from PIL import Image
from transformers import CLIPModel, CLIPProcessor


class VisualRetriever:
    """
    Class OOP untuk visual retrieval.

    Input:
        - gambar user
        - list menu dari Firestore yang punya imageUrl

    Output:
        - menu yang paling mirip secara visual
    """

    def __init__(self, model_name: str = "openai/clip-vit-base-patch32") -> None:
        print(f"[VisualRetriever] Loading model: {model_name}")

        self.model_name = model_name
        self.device = "cuda" if torch.cuda.is_available() else "cpu"

        self.processor = CLIPProcessor.from_pretrained(model_name)
        self.model = CLIPModel.from_pretrained(model_name).to(self.device)
        self.model.eval()

        self._image_embedding_cache: dict[str, torch.Tensor] = {}

        print(f"[VisualRetriever] Ready on device: {self.device}")

    def retrieve(
        self,
        query_image: Image.Image,
        menu_candidates: list[dict[str, Any]],
        top_n: int = 10,
    ) -> list[dict[str, Any]]:
        """
        Cari menu yang gambarnya paling mirip dengan gambar upload user.

        Args:
            query_image:
                Gambar yang diupload user.
            menu_candidates:
                List menu dari Firestore.
                Minimal punya id, foodName, restaurantId, imageUrl.
            top_n:
                Jumlah hasil terbaik yang dikembalikan.

        Returns:
            List menu dengan tambahan field visual_score.
        """

        valid_menus = [
            menu for menu in menu_candidates
            if menu.get("imageUrl")
        ]

        if not valid_menus:
            return []

        query_embedding = self._encode_image(query_image)

        scored_results: list[dict[str, Any]] = []

        for menu in valid_menus:
            image_url = str(menu.get("imageUrl") or "")

            try:
                menu_embedding = self._get_or_create_menu_embedding(image_url)

                similarity = F.cosine_similarity(
                    query_embedding,
                    menu_embedding,
                    dim=-1,
                ).item()

                scored_results.append(
                    {
                        **menu,
                        "visual_score": round(float(similarity), 4),
                    }
                )

            except Exception as error:
                print(
                    f"[VisualRetriever] Skip imageUrl gagal: "
                    f"{image_url} | error: {error}"
                )

        scored_results.sort(
            key=lambda item: item.get("visual_score", 0.0),
            reverse=True,
        )

        return scored_results[:top_n]

    def _get_or_create_menu_embedding(self, image_url: str) -> torch.Tensor:
        """
        Ambil embedding gambar menu dari cache.
        Kalau belum ada, download gambar lalu encode.
        """

        if image_url in self._image_embedding_cache:
            return self._image_embedding_cache[image_url]

        image = self._download_image(image_url)
        embedding = self._encode_image(image)

        self._image_embedding_cache[image_url] = embedding

        return embedding

    def _download_image(self, image_url: str) -> Image.Image:
        """
        Download gambar menu dari URL.
        """

        response = requests.get(
            image_url,
            timeout=10,
            headers={
                "User-Agent": "FoodlyAI/1.0"
            },
        )
        response.raise_for_status()

        return Image.open(io.BytesIO(response.content)).convert("RGB")

    def _encode_image(self, image: Image.Image) -> torch.Tensor:
        """
        Ubah gambar menjadi embedding CLIP yang sudah dinormalisasi.
        """

        inputs = self.processor(
            images=image,
            return_tensors="pt",
        ).to(self.device)

        with torch.no_grad():
            image_features = self.model.get_image_features(**inputs)

        image_features = F.normalize(image_features, p=2, dim=-1)

        return image_features