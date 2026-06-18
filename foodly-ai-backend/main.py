"""
main.py
───────
FastAPI entry point untuk Foodly AI Backend — Big Data Architecture.

Endpoints:
  GET  /              → health check
  GET  /index-stats   → statistik embedding index (untuk presentasi)
  POST /predict       → food image recognition + retrieval
  POST /add-menu      → tambah menu baru secara live (berguna saat demo!)
  POST /update-labels → sync labels dari Firestore ke embedding index

Run:
  uvicorn main:app --reload
"""

from __future__ import annotations
from contextlib import asynccontextmanager
from fastapi import FastAPI, UploadFile, File, Body
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from PIL import Image
import io

from core.food_search_engine import FoodSearchEngine


# ─── LIFESPAN ──────────────────────────────────────────────────────────────
engine: FoodSearchEngine | None = None

@asynccontextmanager
async def lifespan(app: FastAPI):
    global engine
    print("[Foodly] Loading FoodSearchEngine (Big Data Architecture)...")
    engine = FoodSearchEngine()
    print("[Foodly] Engine ready.")
    yield
    print("[Foodly] Shutting down.")


# ─── APP ───────────────────────────────────────────────────────────────────
app = FastAPI(
    title="Foodly AI Backend",
    version="3.0.0",
    description="Big Data Food Recognition — CLIP Embedding Index",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ─── MODELS ────────────────────────────────────────────────────────────────
class AddMenuRequest(BaseModel):
    """Body untuk tambah menu baru secara live saat presentasi."""
    food_name: str
    synonyms: list[str] = []


# ─── ROUTES ────────────────────────────────────────────────────────────────

@app.get("/")
def root():
    return {
        "message": "Foodly AI Backend v3.0 — Big Data Architecture",
        "model": FoodSearchEngine.MODEL_NAME,
        "architecture": "CLIP Embedding Index (scalable to 10,000+ labels)",
    }


@app.get("/index-stats")
def index_stats():
    """
    Statistik embedding index.
    Bagus ditunjukkan saat demo presentasi.
    Contoh response:
        {
            "total_synonyms": 847,
            "unique_food_categories": 72,
            "avg_synonyms_per_food": 11.8,
            "embedding_shape": [847, 512]
        }
    """
    if engine is None:
        return {"error": "Engine belum siap."}
    return engine.get_index_stats()


@app.post("/predict")
async def predict_food(
    file: UploadFile = File(...),
    firestore_labels: str = "",
    menu_candidates: str = "",
):
    """
    Endpoint utama: upload gambar -> food_name + retrieved menu/resto IDs.
    Sekarang menggunakan embedding index, tidak ada batasan jumlah label.
    """
    if engine is None:
        return {"error": "Engine belum siap. Coba lagi sebentar."}

    try:
        contents = await file.read()
        image = Image.open(io.BytesIO(contents)).convert("RGB")

        import json

        parsed_labels: list[str] = []
        if firestore_labels:
            try:
                parsed_labels = json.loads(firestore_labels)
            except json.JSONDecodeError:
                parsed_labels = []

        parsed_menus: list[dict] = []
        if menu_candidates:
            try:
                raw_menus = json.loads(menu_candidates)
                parsed_menus = [m if isinstance(m, dict) else m.dict() for m in raw_menus]
            except json.JSONDecodeError:
                parsed_menus = []

        result = engine.predict(
            image=image,
            firestore_labels=parsed_labels,
            menu_candidates=parsed_menus,
        )

        return result

    except Exception as e:
        return {"error": str(e)}


@app.post("/add-menu")
async def add_menu(request: AddMenuRequest):
    """
    Tambah menu baru ke embedding index secara live.
    Tidak perlu restart server.

    Berguna saat presentasi: ada yang request menu belum ada,
    tinggal POST ke endpoint ini -> langsung bisa di-scan detik itu juga.

    Body:
        {
            "food_name": "mie lidi",
            "synonyms": ["mie lidi pedas", "thin crispy stick noodle with chili"]
        }
    """
    if engine is None:
        return {"error": "Engine belum siap."}
    if not request.food_name.strip():
        return {"error": "food_name tidak boleh kosong."}
    return engine.add_menu_on_the_fly(
        food_name=request.food_name.strip(),
        synonyms=request.synonyms,
    )


@app.post("/update-labels")
async def update_labels(labels: list[str] = Body(...)):
    """
    Sync label dari Firestore ke embedding index.
    Label baru langsung di-encode dan ditambahkan tanpa rebuild.

    Body: ["bakso", "mie ayam", "kopi susu", ...]
    """
    if engine is None:
        return {"error": "Engine belum siap."}
    if not labels:
        return {"message": "Tidak ada label yang dikirim.", "total": 0}

    engine._sync_firestore_labels(labels)
    stats = engine.get_index_stats()

    return {
        "message": "Labels berhasil diperbarui ke embedding index.",
        "total_index_size": stats["total_synonyms"],
        "sample": labels[:5],
    }