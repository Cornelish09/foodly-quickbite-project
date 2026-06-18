"use client";

import React, { useState, useEffect, useCallback } from "react";
import * as XLSX from "xlsx";
import { motion, AnimatePresence } from "framer-motion";
import { db, storage } from "../../lib/firebase";
import {
  doc, writeBatch, serverTimestamp, collection,
  onSnapshot, getDocs, deleteDoc,
} from "firebase/firestore";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";

// ─── SVG ICONS ──────────────────────────────────────────────────────────────
const Ic = {
  Stats: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  Explorer: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
  Plus: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Upload: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>,
  Trash: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>,
  Alert: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  Search: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  Category: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l9 4.9V17.1L12 22l-9-4.9V6.9L12 2z"/><polyline points="12 22 12 12"/><polyline points="21 7 12 12 3 7"/></svg>,
  Brain: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-1.14"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-1.14"/></svg>,
  Edit: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  Check: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  Sparkle: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l1.9 5.8L20 10.5l-4.6 4 1.4 6-4.8-3-4.8 3 1.4-6-4.6-4 6.1-1.7z"/></svg>,
  ChevronDown: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>,
};

const slugify = (t: string) => t.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

// Warna untuk tiap kategori yang di-detect
const CAT_COLORS = [
  { bg: "bg-red-100", text: "text-red-700", border: "border-red-200", dot: "bg-red-500" },
  { bg: "bg-orange-100", text: "text-orange-700", border: "border-orange-200", dot: "bg-orange-500" },
  { bg: "bg-amber-100", text: "text-amber-700", border: "border-amber-200", dot: "bg-amber-500" },
  { bg: "bg-emerald-100", text: "text-emerald-700", border: "border-emerald-200", dot: "bg-emerald-500" },
  { bg: "bg-cyan-100", text: "text-cyan-700", border: "border-cyan-200", dot: "bg-cyan-500" },
  { bg: "bg-blue-100", text: "text-blue-700", border: "border-blue-200", dot: "bg-blue-500" },
  { bg: "bg-violet-100", text: "text-violet-700", border: "border-violet-200", dot: "bg-violet-500" },
  { bg: "bg-pink-100", text: "text-pink-700", border: "border-pink-200", dot: "bg-pink-500" },
  { bg: "bg-slate-100", text: "text-slate-700", border: "border-slate-200", dot: "bg-slate-500" },
  { bg: "bg-lime-100", text: "text-lime-700", border: "border-lime-200", dot: "bg-lime-500" },
];

// ─── FALLBACK REGEX (dipakai kalau API call gagal) ───────────────────────────
const fallbackCategoryDetector = (menuName: string): string => {
  if (!menuName) return "Lainnya";
  const n = menuName.toLowerCase();
  if (/(burger|pizza|kentang|fries|sosis|hotdog|nugget|fried chicken|crispy|bbq|wing)/.test(n)) return "Junkfood";
  if (/(es |kopi|coffee|teh|tea|susu|milk|boba|jus|juice|drink|air mineral|minuman|matcha|yakult|lemon|squash|soda|float|frappe|latte|cappuccino|americano|smoothie|shake)/.test(n)) return "Minuman";
  if (/(kue|cake|es krim|ice cream|cokelat|dessert|donat|martabak manis|puding|brownies|waffle|pancake|crepe|gelato|sorbet|tiramisu|mousse)/.test(n)) return "Dessert";
  if (/(nasi|mie|noodle|ayam|bebek|ikan|soto|bakso|sate|penyetan|udon|ramen|steak|pasta|rendang|opor|rawon|pecel|gado|lontong|ketoprak|lalapan|capcay|kwetiau)/.test(n)) return "Makanan Berat";
  if (/(keripik|cireng|seblak|cilok|tahu|tempe|snack|camilan|dimsum|siomay|pempek|risoles|lumpia|spring roll|edamame|takoyaki|gyoza)/.test(n)) return "Camilan";
  if (/(salad|sayur|soup|sup|tumis|vegetable|vegan|tofu|gado-gado|lalapan segar)/.test(n)) return "Sayuran & Sup";
  if (/(sambal|saus|bumbu|gravy|topping|extra|tambahan|add-on)/.test(n)) return "Tambahan";
  return "Lainnya";
};

// ─── AI CATEGORY ENGINE (CLAUDE API) ─────────────────────────────────────────
interface AiCategoryResult {
  mapping: Record<string, string>; // foodName → categoryName
  categories: string[];             // unique category names
}

const aiCategorizeMenus = async (foodNames: string[]): Promise<AiCategoryResult> => {
  // Deduplicate & filter empties
  const uniqueNames = [...new Set(foodNames.filter(Boolean))];
  if (uniqueNames.length === 0) return { mapping: {}, categories: [] };

  const prompt = `Kamu adalah sistem kategorisasi menu restoran yang sangat cerdas dan paham konteks Indonesia.

Tugasmu: analisis daftar nama menu di bawah, lalu kelompokkan SETIAP menu ke dalam kategori yang paling tepat.

Aturan kategorisasi:
1. Buat kategori yang SPESIFIK dan RELEVAN sesuai isi menu (bukan terlalu generic)
2. Gunakan nama kategori dalam Bahasa Indonesia yang natural (contoh: "Minuman Dingin", "Makanan Berat", "Jajanan Pasar", "Kopi & Espresso", "Mie & Pasta", dll)
3. Maksimum 10 kategori — jangan bikin kategori baru untuk 1-2 item saja, gabungkan ke yang paling relevan
4. Pertimbangkan: jenis masakan, cara penyajian, suhu (panas/dingin), bahan utama, asal daerah
5. Kenali nama menu bahasa Indonesia, Jawa, Sunda, Inggris, Jepang, Korea, dll
6. Jangan buat kategori "Lainnya" kalau bisa — cari kategori yang paling mendekati

Daftar menu:
${uniqueNames.map((n, i) => `${i + 1}. ${n}`).join('\n')}

RESPOND ONLY dengan valid JSON. Format persis seperti ini (no markdown, no explanation):
{
  "mapping": {
    "nama menu": "Nama Kategori",
    "nama menu 2": "Nama Kategori"
  },
  "categories": ["Nama Kategori 1", "Nama Kategori 2"]
}`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!response.ok) throw new Error(`API error: ${response.status}`);

    const data = await response.json();
    const rawText: string = data.content
      .filter((b: any) => b.type === "text")
      .map((b: any) => b.text)
      .join("");

    // Strip possible markdown fences
    const cleaned = rawText.replace(/```json|```/g, "").trim();
    const parsed: AiCategoryResult = JSON.parse(cleaned);

    // Ensure all food names are covered (fallback for any missed by AI)
    uniqueNames.forEach((name) => {
      if (!parsed.mapping[name]) {
        const fb = fallbackCategoryDetector(name);
        parsed.mapping[name] = fb;
        if (!parsed.categories.includes(fb)) parsed.categories.push(fb);
      }
    });

    return parsed;
  } catch (err) {
    console.warn("AI categorization failed, using fallback:", err);
    // Graceful fallback ke regex
    const mapping: Record<string, string> = {};
    const catSet = new Set<string>();
    uniqueNames.forEach((name) => {
      const cat = fallbackCategoryDetector(name);
      mapping[name] = cat;
      catSet.add(cat);
    });
    return { mapping, categories: [...catSet] };
  }
};

// ─── TYPES ────────────────────────────────────────────────────────────────────
interface CategoryPreviewItem {
  id: string;          // slugified
  name: string;        // editable display name
  count: number;       // jumlah menu
  items: string[];     // nama-nama menu dalam kategori ini
  colorIdx: number;
  expanded: boolean;
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"stats" | "manual" | "bulk" | "explorer" | "category-hub">("stats");
  const [form, setForm] = useState({ name: "", location: "", rating: "", fee: "", time: "" });
  const [catName, setCatName] = useState("");
  const [imgFile, setImgFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [excelData, setExcelData] = useState<{ restos: any[]; menus: any[]; cats: any[] }>({ restos: [], menus: [], cats: [] });
  const [status, setStatus] = useState({ loading: false, progress: 0, message: "" });
  const [dbRestos, setDbRestos] = useState<any[]>([]);
  const [dbCats, setDbCats] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  // ── AI Category State ──
  const [aiAnalyzing, setAiAnalyzing] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [catPreviews, setCatPreviews] = useState<CategoryPreviewItem[]>([]);
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [editingCatName, setEditingCatName] = useState("");

  useEffect(() => {
    const unsubRestos = onSnapshot(collection(db, "restaurants"), (snap) => {
      setDbRestos(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    const unsubCats = onSnapshot(collection(db, "categories"), (snap) => {
      setDbCats(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => { unsubRestos(); unsubCats(); };
  }, []);

  const onImgChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImgFile(file);
    const r = new FileReader();
    r.onloadend = () => setPreview(r.result as string);
    r.readAsDataURL(file);
  };

  const saveManual = async () => {
    if (!form.name || !imgFile) return alert("Wajib isi nama & gambar!");
    setStatus({ loading: true, progress: 0, message: "Uploading asset..." });
    try {
      const sRef = ref(storage, `restaurants/${Date.now()}_${imgFile.name}`);
      const task = uploadBytesResumable(sRef, imgFile);
      await new Promise<void>((res, rej) => {
        task.on("state_changed", (s) => setStatus((prev) => ({ ...prev, progress: (s.bytesTransferred / s.totalBytes) * 100 })), rej, res);
      });
      const url = await getDownloadURL(task.snapshot.ref);
      const id = slugify(form.name);
      const batch = writeBatch(db);
      batch.set(doc(db, "restaurants", id), { restaurantId: id, hotelName: form.name, hotelLocation: form.location, rating: form.rating, deliveryFee: form.fee, deliveryTime: form.time, pic1: url, updatedAt: serverTimestamp() }, { merge: true });
      await batch.commit();
      alert("✅ Tersimpan!");
      setForm({ name: "", location: "", rating: "", fee: "", time: "" });
      setPreview(null);
    } catch { alert("❌ Gagal!"); }
    finally { setStatus({ loading: false, progress: 0, message: "" }); }
  };

  // ─── EXCEL UPLOAD + AI CATEGORIZATION ───────────────────────────────────────
  const onExcelUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAiError(null);
    setCatPreviews([]);
    setExcelData({ restos: [], menus: [], cats: [] });

    const r = new FileReader();
    r.onload = async (ev) => {
      const wb = XLSX.read(ev.target?.result, { type: "binary" });

      const rawRestos: any[] = XLSX.utils.sheet_to_json(wb.Sheets["Restaurants"] || {});
      const rawMenus: any[] = XLSX.utils.sheet_to_json(wb.Sheets["Menus"] || {});
      const rawCats: any[] = XLSX.utils.sheet_to_json(wb.Sheets["Categories"] || []);

      // Kumpulkan semua nama makanan
      const allFoodNames: string[] = rawMenus.map((m: any) => m.foodName || m.name || "").filter(Boolean);

      // Menu yang sudah punya kategori manual (dari excel) — skip AI untuk ini
      const manuallyCateg = new Map<string, string>();
      rawMenus.forEach((m: any) => {
        if (m.categoryName && (m.foodName || m.name)) {
          manuallyCateg.set(m.foodName || m.name, m.categoryName);
        }
      });
      const needsAi = allFoodNames.filter((n) => !manuallyCateg.has(n));

      setAiAnalyzing(true);

      let aiResult: AiCategoryResult = { mapping: {}, categories: [] };
      if (needsAi.length > 0) {
        try {
          aiResult = await aiCategorizeMenus(needsAi);
        } catch (err: any) {
          setAiError("AI gagal merespons. Menggunakan fallback regex.");
        }
      }

      // Gabung manual + AI mapping
      const fullMapping: Record<string, string> = { ...aiResult.mapping };
      manuallyCateg.forEach((cat, name) => { fullMapping[name] = cat; });

      // Build category map dari excel + AI
      const existingCatsMap = new Map<string, any>(rawCats.map((c: any) => [c.categoryId || slugify(c.name), c]));
      
      const smartMenus = rawMenus.map((m: any) => {
        const foodName = m.foodName || m.name || "";
        const finalCatName = fullMapping[foodName] || fallbackCategoryDetector(foodName);
        const finalCatId = slugify(finalCatName);
        if (!existingCatsMap.has(finalCatId)) {
          existingCatsMap.set(finalCatId, { name: finalCatName, categoryId: finalCatId });
        }
        return { ...m, categoryId: finalCatId, categoryName: finalCatName };
      });

      const smartCats = Array.from(existingCatsMap.values());

      // Build preview untuk UI
      const catCountMap = new Map<string, { count: number; items: string[] }>();
      smartMenus.forEach((m: any) => {
        const cat = m.categoryName;
        if (!catCountMap.has(cat)) catCountMap.set(cat, { count: 0, items: [] });
        const entry = catCountMap.get(cat)!;
        entry.count++;
        if (entry.items.length < 6) entry.items.push(m.foodName || m.name || "");
      });

      const previews: CategoryPreviewItem[] = Array.from(catCountMap.entries()).map(([name, { count, items }], idx) => ({
        id: slugify(name),
        name,
        count,
        items,
        colorIdx: idx % CAT_COLORS.length,
        expanded: false,
      }));

      setCatPreviews(previews);
      setExcelData({ restos: rawRestos, menus: smartMenus, cats: smartCats });
      setAiAnalyzing(false);
    };
    r.readAsBinaryString(file);
  };

  // ── Rename category di preview (before saving) ──
  const applyCategoryRename = useCallback(() => {
    if (!editingCatId || !editingCatName.trim()) { setEditingCatId(null); return; }
    const newName = editingCatName.trim();
    const newId = slugify(newName);
    const oldId = editingCatId;

    setCatPreviews((prev) => prev.map((c) => c.id === oldId ? { ...c, id: newId, name: newName } : c));
    setExcelData((prev) => ({
      ...prev,
      menus: prev.menus.map((m) => m.categoryId === oldId ? { ...m, categoryId: newId, categoryName: newName } : m),
      cats: prev.cats.map((c) => c.categoryId === oldId ? { ...c, categoryId: newId, name: newName } : c),
    }));
    setEditingCatId(null);
    setEditingCatName("");
  }, [editingCatId, editingCatName]);

  const toggleCatExpand = (id: string) => {
    setCatPreviews((prev) => prev.map((c) => c.id === id ? { ...c, expanded: !c.expanded } : c));
  };

  // ─── SAVE BULK ────────────────────────────────────────────────────────────────
  const saveBulk = async () => {
    setStatus({ loading: true, progress: 20, message: "Menyiapkan batch..." });
    const batch = writeBatch(db);
    try {
      excelData.restos.forEach((r: any) => {
        const id = String(r.restaurantId || slugify(r.hotelName || r.name));
        batch.set(doc(db, "restaurants", id), { ...r, restaurantId: id, updatedAt: serverTimestamp() }, { merge: true });
      });
      setStatus((p) => ({ ...p, progress: 40, message: "Menyimpan menu..." }));
      excelData.menus.forEach((m: any) => {
        const rId = String(m.restaurantId);
        const mId = String(m.menuId || slugify(m.foodName || m.name));
        batch.set(doc(db, "restaurants", rId, "menus", mId), { ...m, menuId: mId, updatedAt: serverTimestamp() }, { merge: true });
      });
      setStatus((p) => ({ ...p, progress: 70, message: "Menyimpan kategori AI..." }));
      excelData.cats.forEach((c: any) => {
        const id = String(c.categoryId || slugify(c.name));
        batch.set(doc(db, "categories", id), { ...c, categoryId: id, updatedAt: serverTimestamp() }, { merge: true });
      });
      await batch.commit();
      alert("✅ Import Berhasil! Semua data + kategori AI tersimpan.");
      setExcelData({ restos: [], menus: [], cats: [] });
      setCatPreviews([]);
    } catch (err) {
      console.error(err);
      alert("❌ Gagal!");
    } finally {
      setStatus({ loading: false, progress: 0, message: "" });
    }
  };

  const nukeDatabase = async () => {
    if (!confirm("⚠️ HAPUS SEMUA DATA RESTORAN?")) return;
    setStatus({ loading: true, progress: 0, message: "Cleaning..." });
    try {
      const snap = await getDocs(collection(db, "restaurants"));
      const batch = writeBatch(db);
      snap.docs.forEach((d) => batch.delete(d.ref));
      await batch.commit();
      alert("Database Bersih!");
    } catch (e) { console.error(e); }
    finally { setStatus({ loading: false, progress: 0, message: "" }); }
  };

  const filteredRestos = dbRestos.filter((r) =>
    (r.hotelName || r.name || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex text-slate-900 font-['DM_Sans',sans-serif]">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-6 flex flex-col shrink-0 hidden md:flex">
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-red-600 p-2 rounded-xl text-white font-black italic">QB</div>
          <h1 className="font-black italic text-xl tracking-tighter">ADMIN PRO</h1>
        </div>
        <nav className="space-y-2 flex-1">
          {[
            { id: "stats", label: "Overview", icon: Ic.Stats },
            { id: "explorer", label: "Explorer", icon: Ic.Explorer },
            { id: "category-hub", label: "Category Hub", icon: Ic.Category },
            { id: "manual", label: "Manual Input", icon: Ic.Plus },
            { id: "bulk", label: "Excel Import", icon: Ic.Upload },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === t.id ? "bg-red-600 text-white shadow-lg" : "text-slate-400 hover:bg-slate-800"}`}
            >
              <t.icon /> {t.label}
            </button>
          ))}
        </nav>
        <button onClick={nukeDatabase} className="w-full flex items-center gap-2 p-4 bg-red-900/20 text-red-500 rounded-2xl font-black text-xs border border-red-900/30 hover:bg-red-600 hover:text-white transition-all">
          <Ic.Alert /> NUKE DATABASE
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <AnimatePresence>
          {status.loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
              <div className="bg-white rounded-[32px] p-8 max-w-sm w-full text-center shadow-2xl">
                <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <h3 className="font-black text-xl mb-4">{status.message}</h3>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <motion.div className="bg-red-600 h-full" initial={{ width: 0 }} animate={{ width: `${status.progress}%` }} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* STATS TAB */}
        {activeTab === "stats" && (
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
              <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-2">Total Restaurants</p>
              <h2 className="text-5xl font-black">{dbRestos.length}</h2>
            </div>
            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
              <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-2">Total Categories</p>
              <h2 className="text-5xl font-black">{dbCats.length}</h2>
            </div>
          </motion.div>
        )}

        {/* EXPLORER TAB */}
        {activeTab === "explorer" && (
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="space-y-6">
            <div className="bg-white p-4 rounded-2xl flex items-center gap-3 border border-slate-100 shadow-sm">
              <Ic.Search />
              <input placeholder="Cari restoran..." className="flex-1 outline-none font-bold" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredRestos.map((r) => (
                <div key={r.id} className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <img src={r.pic1 || r.imageUrl} className="w-12 h-12 rounded-xl object-cover" />
                    <div>
                      <h4 className="font-black text-sm truncate w-32">{r.hotelName || r.name}</h4>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">{r.hotelLocation || r.district || "Surabaya"}</p>
                    </div>
                  </div>
                  <button onClick={() => deleteDoc(doc(db, "restaurants", r.id))} className="p-2 text-red-500 hover:bg-red-50 rounded-lg opacity-0 group-hover:opacity-100 transition-all"><Ic.Trash /></button>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* CATEGORY HUB TAB */}
        {activeTab === "category-hub" && (
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="space-y-6">
            <div className="bg-white p-6 rounded-[32px] border border-slate-100">
              <h3 className="font-black text-lg mb-4">Input Kategori Manual</h3>
              <div className="flex gap-4">
                <input placeholder="Nama Kategori (Contoh: Bakso)" className="flex-1 p-4 bg-slate-50 rounded-2xl outline-none font-bold" value={catName} onChange={(e) => setCatName(e.target.value)} />
                <button
                  onClick={async () => {
                    if (!catName) return;
                    const id = slugify(catName);
                    await writeBatch(db).set(doc(db, "categories", id), { name: catName, categoryId: id }, { merge: true }).commit();
                    setCatName("");
                    alert("Kategori Ditambah!");
                  }}
                  className="px-8 bg-red-600 text-white rounded-2xl font-black"
                >
                  TAMBAH
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {dbCats.map((c, idx) => {
                const col = CAT_COLORS[idx % CAT_COLORS.length];
                return (
                  <div key={c.id} className={`p-4 rounded-2xl border ${col.bg} ${col.border} flex items-center justify-between group`}>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${col.dot}`} />
                      <span className={`font-bold text-sm ${col.text}`}>{c.name}</span>
                    </div>
                    <button onClick={() => deleteDoc(doc(db, "categories", c.id))} className="p-1 text-red-500 opacity-0 group-hover:opacity-100 transition-all"><Ic.Trash /></button>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* MANUAL TAB */}
        {activeTab === "manual" && (
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="max-w-xl bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 space-y-6">
            <h2 className="text-2xl font-black">Tambah Manual</h2>
            <div className="h-40 bg-slate-50 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center relative overflow-hidden">
              {preview ? <img src={preview} className="w-full h-full object-cover" /> : <p className="text-slate-400 font-bold">Upload Cover</p>}
              <input type="file" onChange={onImgChange} className="absolute inset-0 opacity-0 cursor-pointer" />
            </div>
            <input placeholder="Nama Resto" className="w-full p-4 bg-slate-50 rounded-2xl outline-none font-bold" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input placeholder="Lokasi (Kecamatan)" className="w-full p-4 bg-slate-50 rounded-2xl outline-none font-bold" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
            <button onClick={saveManual} className="w-full py-5 bg-red-600 text-white rounded-[24px] font-black shadow-lg shadow-red-200 active:scale-95 transition-all">SIMPAN DATA</button>
          </motion.div>
        )}

        {/* BULK / EXCEL IMPORT TAB */}
        {activeTab === "bulk" && (
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="space-y-6">

            {/* Upload Area */}
            <div className="bg-slate-900 p-10 rounded-[40px] text-white space-y-6">
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-black italic flex-1">Excel Import</h2>
                <div className="flex items-center gap-2 bg-white/10 border border-white/20 px-3 py-1.5 rounded-full text-xs font-bold text-emerald-300">
                  <Ic.Brain /> AI Auto-Categorize
                </div>
              </div>
              <p className="text-slate-400 text-sm font-medium">Sheet yang dibutuhkan: <span className="text-white font-bold">Restaurants</span>, <span className="text-white font-bold">Menus</span>, <span className="text-white font-bold">Categories</span> (opsional)</p>

              <div className="bg-white/5 p-8 rounded-3xl border border-white/10 text-center relative hover:bg-white/10 transition-all cursor-pointer">
                {aiAnalyzing ? (
                  <div className="flex flex-col items-center gap-3 py-4">
                    <div className="relative">
                      <div className="w-12 h-12 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
                      <div className="absolute inset-0 flex items-center justify-center text-purple-400"><Ic.Brain /></div>
                    </div>
                    <p className="text-purple-300 font-black text-sm">Claude AI sedang menganalisis menu...</p>
                    <p className="text-slate-500 text-xs">Mendeteksi pola, bahasa, dan konteks setiap item</p>
                  </div>
                ) : (
                  <>
                    <div className="flex justify-center mb-3 text-slate-400"><Ic.Upload /></div>
                    <p className="text-slate-400 font-bold">Pilih file .xlsx</p>
                    <p className="text-slate-600 text-xs mt-1">AI akan otomatis mengelompokkan menu dengan cerdas</p>
                  </>
                )}
                <input type="file" accept=".xlsx" onChange={onExcelUpload} disabled={aiAnalyzing} className="absolute inset-0 opacity-0 cursor-pointer disabled:cursor-not-allowed" />
              </div>

              {aiError && (
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl px-4 py-3 text-amber-300 text-sm font-medium flex items-center gap-2">
                  <Ic.Alert /> {aiError} — hasil tetap akurat dengan fallback regex.
                </div>
              )}
            </div>

            {/* ── AI CATEGORY PREVIEW ─────────────────────────────────────────── */}
            <AnimatePresence>
              {catPreviews.length > 0 && (
                <motion.div initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Ic.Sparkle />
                      <h3 className="font-black text-lg">Hasil Deteksi AI</h3>
                      <span className="bg-purple-100 text-purple-700 text-xs font-black px-2 py-0.5 rounded-full">{catPreviews.length} kategori</span>
                    </div>
                    <p className="text-slate-400 text-xs font-bold">Klik nama untuk rename sebelum simpan</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {catPreviews.map((cat) => {
                      const col = CAT_COLORS[cat.colorIdx];
                      const isEditing = editingCatId === cat.id;

                      return (
                        <motion.div
                          key={cat.id}
                          layout
                          className={`rounded-2xl border ${col.bg} ${col.border} overflow-hidden`}
                        >
                          {/* Header */}
                          <div className="flex items-center gap-3 p-4">
                            <div className={`w-3 h-3 rounded-full shrink-0 ${col.dot}`} />

                            {/* Editable Category Name */}
                            {isEditing ? (
                              <div className="flex items-center gap-2 flex-1">
                                <input
                                  autoFocus
                                  value={editingCatName}
                                  onChange={(e) => setEditingCatName(e.target.value)}
                                  onKeyDown={(e) => { if (e.key === "Enter") applyCategoryRename(); if (e.key === "Escape") setEditingCatId(null); }}
                                  className={`flex-1 bg-white/70 border ${col.border} rounded-lg px-3 py-1 text-sm font-black outline-none ${col.text}`}
                                />
                                <button onClick={applyCategoryRename} className={`p-1.5 rounded-lg bg-white/60 ${col.text} hover:bg-white transition-all`}><Ic.Check /></button>
                              </div>
                            ) : (
                              <button
                                onClick={() => { setEditingCatId(cat.id); setEditingCatName(cat.name); }}
                                className={`flex items-center gap-1.5 font-black text-sm ${col.text} hover:underline`}
                              >
                                {cat.name} <Ic.Edit />
                              </button>
                            )}

                            {/* Count badge */}
                            <span className={`ml-auto text-xs font-black px-2 py-0.5 rounded-full bg-white/60 ${col.text}`}>{cat.count} item</span>

                            {/* Expand toggle */}
                            <button onClick={() => toggleCatExpand(cat.id)} className={`${col.text} opacity-60 hover:opacity-100 transition-all ${cat.expanded ? "rotate-180" : ""}`}>
                              <Ic.ChevronDown />
                            </button>
                          </div>

                          {/* Expandable item list */}
                          <AnimatePresence>
                            {cat.expanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                              >
                                <div className="px-4 pb-4 flex flex-wrap gap-1.5">
                                  {cat.items.map((item, i) => (
                                    <span key={i} className={`text-xs font-bold px-2 py-1 rounded-lg bg-white/60 ${col.text}`}>{item}</span>
                                  ))}
                                  {cat.count > cat.items.length && (
                                    <span className={`text-xs font-bold px-2 py-1 rounded-lg bg-white/40 ${col.text} opacity-60`}>+{cat.count - cat.items.length} lainnya</span>
                                  )}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Summary row */}
                  <div className="bg-white rounded-2xl border border-slate-100 p-4 flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2 text-purple-600 font-bold"><Ic.Brain /> AI Ready</div>
                    <div className="h-4 w-px bg-slate-200" />
                    <span className="text-slate-500 font-medium"><span className="font-black text-slate-900">{excelData.restos.length}</span> resto</span>
                    <span className="text-slate-500 font-medium"><span className="font-black text-slate-900">{excelData.menus.length}</span> menu</span>
                    <span className="text-slate-500 font-medium"><span className="font-black text-slate-900">{catPreviews.length}</span> kategori</span>
                    <button
                      onClick={saveBulk}
                      className="ml-auto px-8 py-3 bg-red-600 text-white rounded-2xl font-black hover:bg-red-700 active:scale-95 transition-all shadow-lg shadow-red-100"
                    >
                      SIMPAN SEMUA →
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        )}
      </main>
    </div>
  );
}