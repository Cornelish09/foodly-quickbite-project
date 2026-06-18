"use client";

import React from "react";
import { useRouter } from "next/navigation";

// ICONS (100% SVG, CLEAN DESIGN)
const Ic = {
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

export type TabType = "home" | "search" | "orders" | "account";

interface BottomNavbarProps {
  activeTab: TabType;
}

export default function BottomNavbar({ activeTab }: BottomNavbarProps) {
  const router = useRouter();

  const tabs = [
    { id: "home", icon: <Ic.Home active={activeTab === "home"} />, label: "Home", route: "/home-screens/home" },
    { id: "search", icon: <Ic.Search active={activeTab === "search"} />, label: "Search", route: "/search-screens" },
    { id: "orders", icon: <Ic.List active={activeTab === "orders"} />, label: "Orders", route: "/order-screens" },
    { id: "account", icon: <Ic.User active={activeTab === "account"} />, label: "Account", route: "/settings-screen" },
  ];

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] z-50">
      <div className="absolute inset-0 bg-white/90 backdrop-blur-xl border-t border-gray-100 shadow-[0_-8px_30px_rgba(0,0,0,0.04)]" />
      <div className="relative flex items-center justify-around px-2 py-3">
        {tabs.map((nav) => {
          const isActive = activeTab === nav.id;
          return (
            <button
              key={nav.id}
              onClick={() => router.push(nav.route)}
              className={`flex flex-col items-center justify-center gap-1 min-w-[70px] py-1.5 rounded-2xl transition-all active:scale-95 ${
                isActive ? "bg-red-50/50" : "bg-transparent"
              }`}
            >
              <div className={isActive ? "text-red-600" : "text-gray-400"}>
                {nav.icon}
              </div>
              <span className={`text-[11px] font-extrabold tracking-wide ${isActive ? "text-red-600" : "text-gray-400"}`}>
                {nav.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}