"""
food_utils.py
─────────────
Pure functions (Functional Programming) untuk transformasi data.
Tidak ada side effect, tidak ada state — mudah ditest dan dijelaskan ke dosen.

Semua fungsi di sini bisa ditest secara independen:
    python -m pytest core/food_utils.py
"""

from __future__ import annotations
import re
import unicodedata
from typing import Any


# ─── TEXT NORMALIZATION ────────────────────────────────────────────────────

def normalize_text(text: str) -> str:
    """
    Bersihkan dan normalisasi string:
    - lowercase
    - hapus karakter aneh
    - strip whitespace berlebih

    >>> normalize_text("  Bakso  Sapi! ")
    'bakso sapi'
    """
    if not text:
        return ""
    # Normalisasi unicode (é → e, dll)
    text = unicodedata.normalize("NFKD", text)
    text = text.encode("ascii", "ignore").decode("ascii")
    # Lowercase + hapus karakter selain huruf, angka, spasi, tanda hubung
    text = text.lower().strip()
    text = re.sub(r"[^a-z0-9\s\-]", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def dedupe_preserve_order(items: list[str]) -> list[str]:
    """
    Hapus duplikat sambil tetap menjaga urutan asli.

    >>> dedupe_preserve_order(["bakso", "mie", "bakso", "soto"])
    ['bakso', 'mie', 'soto']
    """
    seen: set[str] = set()
    result: list[str] = []
    for item in items:
        key = normalize_text(item)
        if key not in seen:
            seen.add(key)
            result.append(item)
    return result


# ─── LABEL BUILDING ────────────────────────────────────────────────────────

def build_label_candidates(
    firestore_names: list[str],
    taxonomy_labels: list[str],
    max_labels: int = 180,
) -> list[str]:
    """
    Gabungkan label taxonomy + Firestore dengan aman.

    Catatan penting:
    - Taxonomy harus diprioritaskan agar label umum seperti pizza, bakso,
      burger, soto, mie ayam, dan kopi tidak hilang.
    - Firestore tetap dipakai agar model mengenali menu yang benar-benar
      ada di Foodly.
    - Jumlah label dibatasi agar inference tidak terlalu lambat.
    """

    taxonomy_clean = [
        normalize_text(label)
        for label in taxonomy_labels
        if label and len(normalize_text(label)) >= 3
    ]

    firestore_clean = [
        normalize_text(label)
        for label in firestore_names
        if label and len(normalize_text(label)) >= 3
    ]

    # Prioritas:
    # 1. taxonomy dulu supaya label makanan umum tidak terpotong
    # 2. Firestore setelah itu supaya tetap domain-specific
    combined = taxonomy_clean + firestore_clean

    deduped = dedupe_preserve_order(combined)

    return deduped[:max_labels]


# ─── MENU PROMPT BUILDER ───────────────────────────────────────────────────

def build_menu_prompt(food_name: str, category: str = "", description: str = "") -> str:
    """
    Bangun teks representasi menu untuk embedding/retrieval.
    Makin detail prompt-nya, makin akurat matchingnya.

    >>> build_menu_prompt("Bakso Sapi", "Makanan", "Bakso dengan kuah kaldu")
    'bakso sapi makanan bakso dengan kuah kaldu'
    """
    parts = [food_name, category, description]
    return normalize_text(" ".join(p for p in parts if p))


# ─── CONFIDENCE SCORING ────────────────────────────────────────────────────

def score_confidence_label(score: float) -> str:
    """
    Konversi skor float CLIP ke label confidence.

    CLIP zero-shot score range berbeda dari ImageNet classifier:
    - 0.15+  → tinggi (confident)
    - 0.08+  → sedang (reasonable)
    - <0.08  → rendah (kurang yakin, tapi tetap return)

    >>> score_confidence_label(0.20)
    'tinggi'
    >>> score_confidence_label(0.10)
    'sedang'
    >>> score_confidence_label(0.05)
    'rendah'
    """
    if score >= 0.15:
        return "tinggi"
    elif score >= 0.08:
        return "sedang"
    return "rendah"


# ─── FUSION SCORING ────────────────────────────────────────────────────────

def merge_scores(
    clip_score: float,
    text_match_score: float,
    clip_weight: float = 0.6,
    text_weight: float = 0.4,
) -> float:
    """
    Gabungkan skor CLIP (visual) + skor text match (nama menu).
    Weighted average — bisa diutak-atik untuk tuning akurasi.

    Args:
        clip_score: confidence dari CLIP (0.0 – 1.0)
        text_match_score: seberapa cocok nama label dengan foodName (0.0 – 1.0)
        clip_weight: bobot visual
        text_weight: bobot text

    Returns:
        Skor fusion (0.0 – 1.0)

    >>> round(merge_scores(0.2, 0.8), 2)
    0.44
    """
    return clip_score * clip_weight + text_match_score * text_weight


def text_match_score(query: str, target: str) -> float:
    """
    Hitung seberapa mirip dua string (0.0 – 1.0).
    Pakai simple token overlap — cukup untuk retrieval awal.

    >>> text_match_score("bakso sapi", "bakso")
    1.0
    >>> text_match_score("mie goreng", "nasi goreng")
    0.5
    """
    q_tokens = set(normalize_text(query).split())
    t_tokens = set(normalize_text(target).split())
    if not q_tokens or not t_tokens:
        return 0.0
    intersection = q_tokens & t_tokens
    return len(intersection) / max(len(q_tokens), len(t_tokens))


# ─── RESULT RANKING ────────────────────────────────────────────────────────

def rank_results(
    candidates: list[dict[str, Any]],
    score_key: str = "final_score",
    top_n: int = 5,
) -> list[dict[str, Any]]:
    """
    Urutkan kandidat berdasarkan skor, ambil top N.

    Args:
        candidates: list dict dengan field score_key
        score_key: nama field skor di tiap dict
        top_n: jumlah hasil yang dikembalikan

    Returns:
        Top N kandidat terurut dari skor tertinggi
    """
    sorted_candidates = sorted(
        candidates,
        key=lambda x: x.get(score_key, 0.0),
        reverse=True,
    )
    return sorted_candidates[:top_n]