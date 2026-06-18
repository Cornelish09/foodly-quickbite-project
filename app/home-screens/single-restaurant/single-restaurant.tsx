"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { collection, onSnapshot } from "firebase/firestore";
// ALAMAT FIREBASE SESUAI DENGAN KODINGAN ASLI LO
import { db } from "../../../lib/firebase";
import BottomNavbar from "../../../components/shared/bottom-navbar";

// ─── ICONS (100% SVG, NO EMOJIS, CLEAN DESIGN) ────────────────────────────
const Ic = {
  ChevronLeft: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  ),
  ImagePlaceholder: () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <polyline points="21 15 16 10 5 21" />
    </svg>
  ),
  Star: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  Home: ({ active }: { active?: boolean }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? "#DC2626" : "none"} stroke={active ? "#DC2626" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  Search: ({ active }: { active?: boolean }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? "#DC2626" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  List: ({ active }: { active?: boolean }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? "#DC2626" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="8" y1="6" x2="21" y2="6" />
      <line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" />
      <line x1="3" y1="6" x2="3.01" y2="6" />
      <line x1="3" y1="12" x2="3.01" y2="12" />
      <line x1="3" y1="18" x2="3.01" y2="18" />
    </svg>
  ),
  User: ({ active }: { active?: boolean }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? "#DC2626" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
};

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────
export default function SingleRestaurant() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // AMBIL PARAMETER URL DARI HALAMAN SEBELUMNYA
  const restaurantId = searchParams.get("id") ?? "";
  const restaurantName = searchParams.get("name") ?? "Restaurant Name";
  const restaurantRating = searchParams.get("rating") ?? "4.2";
  const deliveryTime = searchParams.get("deliveryTime") ?? "30 min";
  const deliveryFee = searchParams.get("deliveryFee") ?? "Free delivery";

  // STATE DATA MENU
  const [menus, setMenus] = useState<any[]>([]);

  // FIREBASE REALTIME LISTENER UNTUK MENU
  useEffect(() => {
    if (!restaurantId) return;

    const menusRef = collection(db, "restaurants", restaurantId, "menus");
    const unsubscribe = onSnapshot(menusRef, (snapshot) => {
      const menuData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setMenus(menuData);
    });

    return () => unsubscribe();
  }, [restaurantId]);

  return (
    <div className="bg-white min-h-screen flex justify-center font-['DM_Sans',sans-serif]">
      {/* Mobile Frame Container */}
      <div className="relative w-full max-w-[390px] bg-white flex flex-col pb-24 shadow-2xl overflow-x-hidden">
        
        {/* Hero Image Section */}
        <div className="relative w-full h-[260px] bg-gray-200 flex items-center justify-center">
          <Ic.ImagePlaceholder />
          {/* Top Navbar / Back Button over Image */}
          <div className="absolute top-0 left-0 w-full p-4 flex items-center justify-between">
            <button 
              onClick={() => router.back()}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/90 backdrop-blur shadow-sm active:scale-95 transition-transform"
            >
              <Ic.ChevronLeft />
            </button>
          </div>
        </div>

        {/* Restaurant Info Header */}
        <div className="px-5 pt-5 pb-4">
          <h1 className="text-[22px] font-black text-gray-900 tracking-tight leading-tight mb-2">
            {restaurantName}
          </h1>
          <div className="flex items-center gap-2 text-[13px] font-medium text-gray-500">
            <div className="bg-red-600 flex items-center gap-1 px-1.5 py-0.5 rounded text-white font-bold text-[11px]">
              <Ic.Star />
              {restaurantRating}
            </div>
            <span className="text-gray-300">•</span>
            <span>{deliveryTime}</span>
            <span className="text-gray-300">•</span>
            <span>{deliveryFee}</span>
          </div>
        </div>

        {/* Categories Scroller */}
        <div className="mt-2 mb-6">
          <div className="flex items-center justify-between px-5 mb-3">
            <h2 className="text-[17px] font-black text-gray-900">Categories</h2>
            <button className="text-[13px] font-bold text-red-600">See all</button>
          </div>
          <div className="flex gap-3 overflow-x-auto px-5 no-scrollbar pb-2">
            {["Appetizer", "Drinks", "Dessert"].map((cat, idx) => (
              <button key={idx} className="shrink-0 flex items-center gap-2 border border-gray-200 rounded-full px-4 py-2 hover:bg-gray-50 transition-colors">
                <div className="w-4 h-4 bg-gray-200 rounded-full" /> {/* Placeholder for category icon */}
                <span className="text-[13px] font-bold text-gray-700">{cat}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Most Popular (Menampilkan Menu dari Firebase) */}
        <div className="mb-6 px-5">
          <h2 className="text-[17px] font-black text-gray-900 mb-4">Most popular</h2>
          
          <div className="flex flex-col gap-4">
            {menus.length > 0 ? (
              menus.map((menu) => (
                <div 
                  key={menu.id} 
                  onClick={() => router.push(`/menu-topping?id=${menu.id}`)}
                  className="flex gap-4 p-3 border border-gray-100 rounded-[20px] shadow-sm cursor-pointer hover:shadow-md transition-shadow active:scale-[0.98]"
                >
                  <div className="w-[100px] h-[100px] shrink-0 bg-gray-100 rounded-2xl flex items-center justify-center overflow-hidden">
                    {menu.imageUrl || menu.pic1 ? (
                      <img src={menu.imageUrl || menu.pic1} alt={menu.foodName} className="w-full h-full object-cover" />
                    ) : (
                      <Ic.ImagePlaceholder />
                    )}
                  </div>
                  <div className="flex flex-col flex-1 py-1">
                    <h3 className="text-[15px] font-extrabold text-gray-900 leading-tight mb-1">
                      {menu.foodName || "Untitled Menu"}
                    </h3>
                    <p className="text-[12px] text-gray-400 font-medium line-clamp-2 mb-2 leading-relaxed">
                      {menu.toppings || menu.category || "No description available for this item."}
                    </p>
                    <div className="mt-auto text-[14px] font-black text-red-600">
                      {menu.price ? `Rp ${menu.price}` : "$ 0.00"}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-8 text-center bg-gray-50 rounded-2xl border border-gray-100">
                <p className="text-[13px] font-bold text-gray-400">Belum ada menu, bro.</p>
                <p className="text-[11px] text-gray-400">Tunggu loading atau tambah via Admin.</p>
              </div>
            )}
          </div>
        </div>

        {/* Menu Options (Static/Mock to match Figma) */}
        <div className="mb-6">
          <div className="flex items-center justify-between px-5 mb-4">
            <h2 className="text-[17px] font-black text-gray-900">Menu options</h2>
            <button className="text-[13px] font-bold text-red-600">See all</button>
          </div>
          <div className="flex gap-4 overflow-x-auto px-5 no-scrollbar pb-2">
            {["Pastries", "Breakfast"].map((option, idx) => (
              <div key={idx} className="shrink-0 w-[140px] flex flex-col gap-3">
                <div className="w-full h-[100px] bg-gray-200 rounded-2xl flex items-center justify-center">
                  <Ic.ImagePlaceholder />
                </div>
                <div className="border border-gray-200 rounded-xl px-3 py-2 text-center text-[13px] font-bold text-gray-700">
                  {option}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] z-50">
          <div className="absolute inset-0 bg-white/90 backdrop-blur-xl border-t border-gray-100 shadow-[0_-8px_30px_rgba(0,0,0,0.04)]" />
          <div className="relative flex items-center justify-around px-2 py-3">
            {[
              { id: "home", icon: <Ic.Home active={true} />, label: "Home", active: true, route: "/home-screens/home" },
              { id: "search", icon: <Ic.Search />, label: "Search", active: false, route: "/search-screens" },
              { id: "orders", icon: <Ic.List />, label: "Orders", active: false, route: "/order-screens" },
              { id: "account", icon: <Ic.User />, label: "Account", active: false, route: "/settings-screen" },
            ].map((nav) => (
              <button
                key={nav.id}
                onClick={() => router.push(nav.route)}
                className={`flex flex-col items-center justify-center gap-1 min-w-[70px] py-1.5 rounded-2xl transition-all active:scale-95 ${
                  nav.active ? "bg-red-50/50" : "bg-transparent"
                }`}
              >
                <div className={nav.active ? "text-red-600" : "text-gray-400"}>
                  {nav.icon}
                </div>
                <span className={`text-[11px] font-extrabold tracking-wide ${nav.active ? "text-red-600" : "text-gray-400"}`}>
                  {nav.label}
                </span>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}