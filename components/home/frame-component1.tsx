"use client";
import type { NextPage } from "next";
import { useState, useCallback, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../lib/firebase";

import TitleLink from "./title-link";
import FeaturedHotel from "./featured-hotel";

type SortOption = "Relevan" | "Rating" | "Tercepat" | "Ongkir Murah";
type FilterTag  = "Top Rated" | "Fastest" | "Free Delivery" | "Promo" | "New";

const SORT_OPTIONS: SortOption[] = ["Relevan", "Rating", "Tercepat", "Ongkir Murah"];
const FILTER_TAGS: FilterTag[]   = ["Top Rated", "Fastest", "Free Delivery", "Promo", "New"];
const QUICK_CHIPS                = ["All", "Top Rated", "Fastest", "Free Delivery", "Promo", "New"];

const FrameComponent1: NextPage = () => {
  const router        = useRouter();
  const cameraRef     = useRef<HTMLInputElement | null>(null);

  const [searchQuery,        setSearchQuery]        = useState("");
  const [activeChip,         setActiveChip]         = useState("All");
  const [showFilterSheet,    setShowFilterSheet]    = useState(false);
  const [activeSort,         setActiveSort]         = useState<SortOption>("Relevan");
  const [activeTags,         setActiveTags]         = useState<Set<FilterTag>>(new Set());
  const [featuredHotelItems, setFeaturedHotelItems] = useState<any[]>([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "restaurants"), (snap) => {
      setFeaturedHotelItems(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  const toggleTag = (tag: FilterTag) =>
    setActiveTags((prev) => {
      const next = new Set(prev);
      next.has(tag) ? next.delete(tag) : next.add(tag);
      return next;
    });

  const resetFilters = () => { setActiveSort("Relevan"); setActiveTags(new Set()); };

  const applyCount = activeTags.size + (activeSort !== "Relevan" ? 1 : 0);

  const onHotelClick = useCallback((item: any) => {
    const params = new URLSearchParams({
      id:           item.restaurantId || item.id || "",
      name:         item.name || item.hotelName || "",
      location:     item.district || item.hotelLocation || "",
      rating:       item.rating || "",
      deliveryFee:  item.deliveryFee || "",
      deliveryTime: item.deliveryTimeMin ? `${item.deliveryTimeMin} min` : item.deliveryTime || "",
    });
    router.push(`/home-screens/single-restaurant?${params.toString()}`);
  }, [router]);

  const onSearchSubmit = useCallback(() => {
    const q = searchQuery.trim();
    if (!q) return;
    router.push(`/search-screens?q=${encodeURIComponent(q)}`);
  }, [router, searchQuery]);

  // ─── Filtering + Sorting ────────────────────────────────────
  const filteredItems = featuredHotelItems
    .filter((item) => {
      const name = (item.name || item.hotelName || "").toLowerCase();
      const loc  = (item.district || item.hotelLocation || "").toLowerCase();
      const q    = searchQuery.toLowerCase();
      if (q && !name.includes(q) && !loc.includes(q)) return false;

      // quick chip
      if (activeChip === "Top Rated"     && parseFloat(item.rating || "0") < 4.2)                            return false;
      if (activeChip === "Fastest"       && parseInt(item.deliveryTimeMin || "99") > 25)                      return false;
      if (activeChip === "Free Delivery" && !String(item.deliveryFee).toLowerCase().includes("free") && item.deliveryFee !== 0) return false;
      if (activeChip === "Promo"         && !item.hasPromo)                                                   return false;
      if (activeChip === "New"           && !item.isNew)                                                      return false;

      // sheet tags (AND logic)
      if (activeTags.has("Top Rated")     && parseFloat(item.rating || "0") < 4.2)                            return false;
      if (activeTags.has("Fastest")       && parseInt(item.deliveryTimeMin || "99") > 25)                      return false;
      if (activeTags.has("Free Delivery") && !String(item.deliveryFee).toLowerCase().includes("free") && item.deliveryFee !== 0) return false;
      if (activeTags.has("Promo")         && !item.hasPromo)                                                   return false;
      if (activeTags.has("New")           && !item.isNew)                                                      return false;

      return true;
    })
    .sort((a, b) => {
      if (activeSort === "Rating")       return parseFloat(b.rating || "0") - parseFloat(a.rating || "0");
      if (activeSort === "Tercepat")     return parseInt(a.deliveryTimeMin || "99") - parseInt(b.deliveryTimeMin || "99");
      if (activeSort === "Ongkir Murah") return (a.deliveryFee || 0) - (b.deliveryFee || 0);
      return 0;
    });

  return (
    <>
      <section className="flex flex-col items-start pt-0 px-0 pb-5 box-border gap-0 max-w-full text-left font-['Red_Hat_Text']">

        {/* ─── STICKY SEARCH AREA ─── */}
        <div className="w-full px-4 flex flex-col gap-2.5 sticky top-0 z-10 bg-white pt-3 pb-3 border-b border-gray-100/80">

          {/* Row: search + filter */}
          <div className="flex items-center gap-2.5">
            <div className="flex-1 flex items-center bg-gray-50 border border-gray-200 rounded-2xl px-3.5 py-2.5 gap-2 focus-within:border-red-400 focus-within:bg-white focus-within:shadow-sm transition-all duration-200">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#b0b0b0" strokeWidth="2.5" strokeLinecap="round">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input
                type="text"
                placeholder="Cari restoran, makanan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && onSearchSubmit()}
                className="flex-1 bg-transparent border-none outline-none text-[12.5px] text-gray-700 font-medium placeholder:text-gray-400"
              />
              <button type="button" onClick={() => cameraRef.current?.click()} className="text-red-500 shrink-0 active:scale-90 transition-transform">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                  <circle cx="12" cy="13" r="4"/>
                </svg>
              </button>
              <input ref={cameraRef} type="file" accept="image/*" capture="environment" className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0]; if (!file) return;
                  const reader = new FileReader();
                  reader.onload = () => {
                    const img = new Image();
                    img.onload = () => {
                      const MAX = 512, scale = Math.min(MAX / img.width, MAX / img.height, 1);
                      const canvas = document.createElement("canvas");
                      canvas.width = Math.round(img.width * scale); canvas.height = Math.round(img.height * scale);
                      canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
                      sessionStorage.setItem("foodly_ai_image", canvas.toDataURL("image/jpeg", 0.85));
                      router.push("/search-screens");
                    };
                    img.src = reader.result as string;
                  };
                  reader.readAsDataURL(file);
                }}
              />
            </div>

            {/* Filter button with active badge */}
            <button
              type="button"
              onClick={() => setShowFilterSheet(true)}
              className="relative w-[42px] h-[42px] flex items-center justify-center bg-red-600 text-white rounded-2xl shadow-md active:scale-95 transition-transform shrink-0"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
                <line x1="4" y1="6" x2="20" y2="6"/>
                <line x1="7" y1="12" x2="17" y2="12"/>
                <line x1="10" y1="18" x2="14" y2="18"/>
              </svg>
              {applyCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-white text-red-600 text-[9px] font-black rounded-full flex items-center justify-center shadow-sm border border-red-100">
                  {applyCount}
                </span>
              )}
            </button>
          </div>

          {/* Quick chips */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {QUICK_CHIPS.map((chip) => (
              <button key={chip} type="button" onClick={() => setActiveChip(chip)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-[11.5px] font-semibold border transition-all duration-150 active:scale-95 ${
                  activeChip === chip ? "bg-red-600 border-red-600 text-white shadow-sm" : "bg-white border-gray-200 text-gray-500"
                }`}>
                {chip}
              </button>
            ))}
          </div>
        </div>

        {/* ─── FEATURED RESTAURANTS ─── */}
        <div className="pt-3 w-full">
          <TitleLink title="Featured restaurants" showLink link="See all"
            onYouveToOrderClick={() => router.push("/home-screens/all-restaurants")} />
          <div className="flex items-start py-0 px-4 w-full overflow-x-auto no-scrollbar gap-3.5 mt-0.5">
            {filteredItems.length > 0 ? (
              filteredItems.map((item, i) => (
                <div key={i} onClick={() => onHotelClick(item)} className="cursor-pointer shrink-0 active:scale-[0.98] transition-transform duration-150">
                  <FeaturedHotel
                    pic={item.imageUrl?.trim() || item.pic1?.trim() || "/pic@2x.png"}
                    rating={item.rating || "0.0"}
                    deliveryFee={item.deliveryFee ? `Rp ${Number(item.deliveryFee).toLocaleString("id-ID")}` : "Free"}
                    hotelLocation={item.district || item.hotelLocation || "Surabaya"}
                    deliveryTime={item.deliveryTimeMin ? `${item.deliveryTimeMin} min` : "N/A"}
                    hotelName={item.name || item.hotelName || "Unknown"}
                  />
                </div>
              ))
            ) : (
              [1, 2, 3].map((i) => (
                <div key={i} className="shrink-0 flex flex-col gap-3">
                  <div className="w-[200px] h-[130px] bg-gray-100 rounded-xl animate-pulse"/>
                  <div className="w-28 h-3.5 bg-gray-100 rounded animate-pulse"/>
                  <div className="w-20 h-3 bg-gray-100 rounded animate-pulse"/>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ─── FILTER BOTTOM SHEET ─── */}
      {showFilterSheet && (
        <>
          <div className="fixed inset-0 bg-black/40 z-40 backdrop-blur-[2px]" onClick={() => setShowFilterSheet(false)}/>
          <div className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl shadow-2xl font-['Red_Hat_Text'] max-h-[80vh] overflow-y-auto">
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 bg-gray-200 rounded-full"/>
            </div>
            <div className="px-5 pt-2 pb-8 flex flex-col gap-6">

              {/* Header */}
              <div className="flex items-center justify-between">
                <h3 className="text-[16px] font-black text-gray-900">Filter & Urutkan</h3>
                <button onClick={resetFilters} className="text-[12px] font-bold text-red-600 py-1 px-3 border border-red-200 rounded-full active:scale-95 transition-transform">
                  Reset
                </button>
              </div>

              {/* Sort */}
              <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">Urutkan berdasarkan</p>
                <div className="flex flex-wrap gap-2">
                  {SORT_OPTIONS.map((s) => (
                    <button key={s} type="button" onClick={() => setActiveSort(s)}
                      className={`px-4 py-2 rounded-xl text-[12.5px] font-semibold border transition-all active:scale-95 ${
                        activeSort === s ? "bg-red-600 border-red-600 text-white shadow-sm" : "bg-gray-50 border-gray-200 text-gray-600"
                      }`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Filter tags */}
              <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">Pilih filter</p>
                <div className="flex flex-wrap gap-2">
                  {FILTER_TAGS.map((tag) => (
                    <button key={tag} type="button" onClick={() => toggleTag(tag)}
                      className={`px-4 py-2 rounded-xl text-[12.5px] font-semibold border transition-all active:scale-95 ${
                        activeTags.has(tag) ? "bg-red-600 border-red-600 text-white shadow-sm" : "bg-gray-50 border-gray-200 text-gray-600"
                      }`}>
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Apply */}
              <button type="button" onClick={() => setShowFilterSheet(false)}
                className="w-full py-3.5 bg-red-600 text-white font-black text-[14px] rounded-2xl shadow-md active:scale-[0.98] transition-transform">
                Terapkan{applyCount > 0 ? ` (${applyCount})` : ""}
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default FrameComponent1;