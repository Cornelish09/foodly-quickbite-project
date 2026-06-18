/**
 * lib/syncFoodLabels.ts
 * ──────────────────────
 * Sync daftar label makanan dari Firestore ke Python backend.
 * Dipanggil sekali saat app load supaya CLIP tahu menu apa yang ada di Foodly.
 *
 * Panggil di: app/layout.tsx atau pages/_app.tsx
 *
 * useEffect(() => { syncLabelsToBackend(); }, []);
 */

import { collectionGroup, getDocs } from "firebase/firestore";
import { db } from "./firebase";

const BACKEND_URL = process.env.NEXT_PUBLIC_PYTHON_BACKEND_URL || "http://localhost:8000";

export async function syncLabelsToBackend(): Promise<void> {
  try {
    // Ambil semua menu dari seluruh subcollection "menus" di Firestore
    const snapshot = await getDocs(collectionGroup(db, "menus"));

    const labels = new Set<string>();

    snapshot.forEach((doc) => {
      const data = doc.data();
      // Ambil foodName dan category — ini yang dipakai sebagai kandidat CLIP
      if (data.foodName && typeof data.foodName === "string") {
        labels.add(data.foodName.toLowerCase().trim());
      }
      if (data.category && typeof data.category === "string") {
        labels.add(data.category.toLowerCase().trim());
      }
    });

    if (labels.size === 0) {
      console.warn("[syncLabels] Tidak ada label ditemukan di Firestore.");
      return;
    }

    const labelArray = Array.from(labels);

    const res = await fetch(`${BACKEND_URL}/update-labels`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(labelArray),
    });

    if (res.ok) {
      const data = await res.json();
      console.log(`[syncLabels] Synced ${data.total} labels ke backend.`);
    } else {
      console.warn("[syncLabels] Backend tidak merespons dengan benar.");
    }

  } catch (err) {
    // Silent fail — jangan sampai crash app kalau backend belum jalan
    console.warn("[syncLabels] Gagal sync:", err);
  }
}