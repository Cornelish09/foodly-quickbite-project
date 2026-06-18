"""
vision_food_labeler.py
──────────────────────
Primary food recognizer untuk Foodly.

Tujuan:
- Mengenali makanan dari gambar secara lebih stabil.
- Mengubah gambar makanan menjadi label teks Indonesia.
- Menghindari kesalahan seperti ayam geprek terbaca nasi liwet.
- Tetap dipakai dari backend Python, jadi cocok untuk dijelaskan ke dosen.

Catatan:
- Ini bukan pengganti backend data science.
- Ini adalah primary recognizer.
- CLIP embedding index tetap dipakai sebagai backup dan big data explanation.
"""

from __future__ import annotations

import json
import os
from typing import Any

from dotenv import load_dotenv
from google import genai
from PIL import Image


load_dotenv()


class VisionFoodLabeler:
    """
    Class OOP untuk mengenali makanan dari gambar menggunakan Vision LLM.

    Output utama:
    {
        "food_name": "ayam geprek",
        "confidence": "tinggi",
        "alternatives": ["ayam penyet", "ayam goreng sambal"]
    }
    """

    def __init__(self, model_name: str = "gemini-2.5-flash") -> None:
        self.model_name = model_name
        self.api_key = os.getenv("GEMINI_API_KEY", "").strip()
        self.enabled = bool(self.api_key)

        if self.enabled:
            self.client = genai.Client(api_key=self.api_key)
            print(f"[VisionFoodLabeler] Ready with model: {self.model_name}")
        else:
            self.client = None
            print("[VisionFoodLabeler] GEMINI_API_KEY kosong. Fallback ke CLIP.")

    def predict(
        self,
        image: Image.Image,
        allowed_labels: list[str] | None = None,
    ) -> dict[str, Any] | None:
        """
        Prediksi makanan dari gambar.

        Args:
            image:
                PIL image dari upload user.
            allowed_labels:
                daftar nama makanan yang dikenal sistem Foodly.
                Ini membantu model memilih nama makanan yang lebih konsisten.

        Returns:
            dict hasil prediksi atau None kalau API tidak aktif/gagal.
        """

        if not self.enabled or self.client is None:
            return None

        labels_text = ""
        if allowed_labels:
            labels_text = ", ".join(sorted(set(allowed_labels)))

        prompt = f"""
You are Foodly's food image recognition engine.

Task:
Identify the MAIN FOOD in the image and return the result in Indonesian food name.

Very important rules:
1. Focus on the main dish, not side components.
2. Do NOT answer "nasi", "nasi putih", "nasi liwet", "nasi campur", "plate", "cucumber", or "rice" if there is a clear main dish.
3. If the image contains fried chicken with red chili sambal, rice, cucumber, and lime, prefer "ayam geprek" unless it clearly looks like another dish.
4. If there are multiple foods, choose the food that user most likely wants to search/order.
5. Return JSON only. No markdown. No explanation.

Allowed Foodly labels:
{labels_text}

JSON schema:
{{
  "food_name": "nama makanan indonesia",
  "confidence": "tinggi|sedang|rendah",
  "alternatives": ["alternatif 1", "alternatif 2", "alternatif 3"]
}}
"""

        try:
            response = self.client.models.generate_content(
                model=self.model_name,
                contents=[prompt, image],
            )

            raw_text = (response.text or "").strip()
            raw_text = raw_text.replace("```json", "").replace("```", "").strip()

            data = json.loads(raw_text)

            food_name = str(data.get("food_name") or "").strip().lower()
            confidence = str(data.get("confidence") or "sedang").strip().lower()
            alternatives = data.get("alternatives") or []

            if not food_name:
                return None

            return {
                "food_name": food_name,
                "confidence": confidence,
                "alternatives": [
                    str(item).strip().lower()
                    for item in alternatives
                    if str(item).strip()
                ],
                "source": "gemini_vision",
            }

        except Exception as error:
            print(f"[VisionFoodLabeler] gagal prediksi: {error}")
            return None
