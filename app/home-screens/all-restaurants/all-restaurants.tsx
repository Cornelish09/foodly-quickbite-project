"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { collection, onSnapshot } from "firebase/firestore";
// ALAMAT FIREBASE SESUAI PROJECT LO
import { db } from "../../../lib/firebase"; 
// IMPORT NAVBAR GLOBAL LO
import Navbar from "../../../components/shared/navbar";

// ─── ICONS (100% SVG, NO EMOJIS, CLEAN DESIGN) ────────────────────────────
const Ic = {
  ChevronLeft: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  ),
  MoreVertical: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="12" cy="5" r="1.5" />
      <circle cx="12" cy="19" r="1.5" />
    </svg>
  ),
  Heart: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
    </svg>
  ),
  ImagePlaceholder: () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <polyline points="21 15 16 10 5 21" />
    </svg>
  ),
  Clock: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  Bike: () => (
    <svg width="14" height="14" viewBox="0 0 32 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7" cy="17" r="4.5" />
      <circle cx="25" cy="17" r="4.5" />
      <path d="M7 17 L11 8 L18 8 M11 8 L15 17 M18 8 L25 17 M18 8 L20 5 L26 7 M11 8 L14 6 L18 8" />
    </svg>
  ),
  Star: () => (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
};

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────
export default function AllRestaurants() {
  const router = useRouter();

  // STATE DATA ASLI DARI FIREBASE
  const [restaurants, setRestaurants] = useState<any[]>([]);

  // FIREBASE REALTIME LISTENER (KONEKSI BACKEND)
  useEffect(() => {
    const restaurantsRef = collection(db, "restaurants");
    
    const unsubscribe = onSnapshot(restaurantsRef, (snapshot) => {
      const liveData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setRestaurants(liveData);
    });

    return () => unsubscribe();
  }, []);

  // LOGIKA PINDAH KE HALAMAN DETAIL (SINGLE RESTAURANT)
  const handleCardClick = useCallback((res: any) => {
    const params = new URLSearchParams({
      id:           res.restaurantId || res.id || "",
      name:         res.hotelName || res.name || "",
      location:     res.hotelLocation || res.district || res.city || "",
      rating:       res.rating || "0.0",
      deliveryFee:  res.deliveryFee ? `Rp ${res.deliveryFee}` : "Free",
      deliveryTime: res.deliveryTime || (res.deliveryTimeMin ? `${res.deliveryTimeMin} min` : ""),
    });
    router.push(`/home-screens/single-restaurant?${params.toString()}`);
  }, [router]);

  // Array untuk simulasi efek Masonry (tinggi gambar selang-seling)
  const masonryHeights = ["h-[240px]", "h-[180px]", "h-[220px]", "h-[190px]", "h-[260px]"];

  return (
    <div className="bg-white min-h-screen flex justify-center font-['DM_Sans',sans-serif]">
      {/* Mobile Frame Container */}
      <div className="relative w-full max-w-[390px] bg-white flex flex-col h-screen overflow-hidden shadow-sm">
        
        {/* SCROLLABLE AREA */}
        {/* pb-24 agar konten paling bawah tidak tertutup Navbar Fixed */}
        <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
          
          {/* Header (Sticky di dalam scroll area) */}
          <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm flex items-center justify-between px-4 py-4 border-b border-gray-100">
            <button
              onClick={() => router.back()}
              className="w-10 h-10 -ml-2 flex items-center justify-center rounded-full hover:bg-gray-100 active:bg-gray-200 transition-colors"
            >
              <Ic.ChevronLeft />
            </button>
            <h1 className="text-[18px] font-black text-gray-900 tracking-tight">
              Restaurants
            </h1>
            <button className="w-10 h-10 -mr-2 flex items-center justify-center rounded-full hover:bg-gray-100 active:bg-gray-200 transition-colors">
              <Ic.MoreVertical />
            </button>
          </header>

          {/* CONTENT (MASONRY GRID PAKAI DATA FIREBASE) */}
          <main className="px-4 pt-4 pb-6 columns-2 gap-4">
            {restaurants.length > 0 ? (
              restaurants.map((res, index) => {
                // Pilih tinggi secara dinamis untuk efek masonry
                const imgHeight = masonryHeights[index % masonryHeights.length];
                
                // Mapping field data asli dari Firebase/Excel/Admin
                const rName = res.hotelName || res.name || "Untitled";
                const rLoc = res.hotelLocation || res.district || res.city || "Surabaya";
                const rImg = res.pic1 || res.imageUrl || null;
                const rTime = res.deliveryTime || (res.deliveryTimeMin ? `${res.deliveryTimeMin} min` : "N/A");
                const rFee = res.deliveryFee ? `Rp ${res.deliveryFee}` : "Free";

                return (
                  <div
                    key={res.id}
                    onClick={() => handleCardClick(res)}
                    className="break-inside-avoid mb-5 cursor-pointer group"
                  >
                    {/* Image Card Container */}
                    <div className={`relative w-full rounded-[20px] overflow-hidden bg-gray-100 ${imgHeight} mb-2.5 shadow-sm`}>
                      {rImg ? (
                        <img
                          src={rImg}
                          alt={rName}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          onError={(e) => { e.currentTarget.style.display = 'none'; }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gray-50 border border-gray-200">
                          <Ic.ImagePlaceholder />
                        </div>
                      )}

                      {/* Favorite Icon */}
                      <button className="absolute top-3 right-3 text-white drop-shadow-md z-10 active:scale-90 transition-transform">
                        <Ic.Heart />
                      </button>

                      {/* Info Overlay */}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 pt-8 flex items-end justify-between">
                        <div className="flex flex-col gap-1.5">
                          <div className="flex items-center gap-1.5 text-white/90 text-[11px] font-bold">
                            <Ic.Clock />
                            {rTime}
                          </div>
                          <div className="flex items-center gap-1.5 text-white/90 text-[11px] font-bold">
                            <Ic.Bike />
                            {rFee}
                          </div>
                        </div>
                        
                        <div className="bg-red-600/90 backdrop-blur-sm flex items-center gap-1 px-1.5 py-0.5 rounded text-white font-black text-[11px] shadow-sm">
                          <Ic.Star />
                          {res.rating || "0.0"}
                        </div>
                      </div>
                    </div>

                    {/* Text Details */}
                    <div className="px-1">
                      <h3 className="text-[15px] font-extrabold text-gray-900 leading-tight mb-1 truncate">
                        {rName}
                      </h3>
                      <p className="text-[12px] font-bold text-gray-400 truncate">
                        {rLoc}
                      </p>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-2 text-center py-20 flex flex-col items-center">
                <p className="text-[14px] font-bold text-gray-400">Sedang memuat data...</p>
                <p className="text-[11px] text-gray-400">Pastikan data restoran sudah di-upload via Admin.</p>
              </div>
            )}
          </main>
        </div>

        {/* ══ STICKY BOTTOM NAV GLOBAL (DIKUNCI MATI) ══ */}
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] z-[9999] bg-white">
          <Navbar activeTab="home" />
        </div>

      </div>
    </div>
  );
}