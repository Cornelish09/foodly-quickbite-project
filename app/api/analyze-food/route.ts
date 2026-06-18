/**
 * app/api/analyze-food/route.ts
 * ─────────────────────────────
 * Next.js API route yang menjadi jembatan antara:
 *   - Frontend (SearchResults.jsx) yang punya gambar + data Firestore
 *   - Python backend (FoodSearchEngine) yang jalankan CLIP + retrieval
 *
 * Flow:
 *   1. Terima base64 image + menu Firestore dari SearchResults.jsx
 *   2. Convert ke FormData (multipart) untuk Python backend
 *   3. Kirim ke /predict Python
 *   4. Return { food_name, retrieved_menu_ids, retrieved_restaurant_ids, ... }
 */

import { NextRequest, NextResponse } from "next/server";

const PYTHON_BACKEND = process.env.PYTHON_BACKEND_URL || "http://localhost:8000";

export interface MenuCandidate {
  id: string;
  foodName: string;
  category?: string;
  description?: string;
  restaurantId?: string;
}

export interface AnalyzeFoodRequest {
  base64: string;
  mimeType: string;
  firestoreLabels?: string[];      // foodName + category dari Firestore
  menuCandidates?: MenuCandidate[]; // full menu objects untuk retrieval
}

export interface AnalyzeFoodResponse {
  food_name: string;
  confidence: "tinggi" | "sedang" | "rendah";
  score: number;
  top_labels: string[];
  retrieved_menu_ids: string[];
  retrieved_restaurant_ids: string[];
  description: string;
  error?: string;
}

export async function POST(req: NextRequest): Promise<NextResponse<AnalyzeFoodResponse | { error: string }>> {
  try {
    const body: AnalyzeFoodRequest = await req.json();
    const { base64, mimeType, firestoreLabels = [], menuCandidates = [] } = body;

    if (!base64 || !mimeType) {
      return NextResponse.json(
        { error: "base64 dan mimeType wajib diisi." },
        { status: 400 }
      );
    }

    // ── Convert base64 → Blob ──────────────────────────────────────────
    const byteString = atob(base64);
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i);
    }
    const blob = new Blob([ab], { type: mimeType });

    // ── Build FormData untuk Python backend ───────────────────────────
    // Python menerima: file (multipart) + firestore_labels (JSON str) + menu_candidates (JSON str)
    const formData = new FormData();
    formData.append("file", blob, "food_image.jpg");
    formData.append("firestore_labels", JSON.stringify(firestoreLabels));
    formData.append("menu_candidates", JSON.stringify(menuCandidates));

    // ── Kirim ke Python backend ────────────────────────────────────────
    const res = await fetch(`${PYTHON_BACKEND}/predict`, {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("[analyze-food] Python backend error:", errText);
      return NextResponse.json(
        { error: `Backend error: ${res.status}` },
        { status: 502 }
      );
    }

    const data: AnalyzeFoodResponse = await res.json();

    if (data.error) {
      return NextResponse.json({ error: data.error }, { status: 500 });
    }

    return NextResponse.json(data);

  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[analyze-food] Error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}