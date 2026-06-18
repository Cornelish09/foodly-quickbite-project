// FILE: components/shared/navbar.tsx
"use client";
import React from "react";
import { useRouter } from "next/navigation";

export type NavbarProps = {
  activeTab: "home" | "search" | "orders" | "account";
};

// Ikon-ikon persis kayak screenshot lo
const Ic = {
  Home: ({ active }: { active: boolean }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? "#DC2626" : "#6B7280"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </svg>
  ),
  Search: ({ active }: { active: boolean }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? "#DC2626" : "#6B7280"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  Orders: ({ active }: { active: boolean }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? "#DC2626" : "#6B7280"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="8" y1="6" x2="21" y2="6" />
      <line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" />
      <line x1="3" y1="6" x2="3.01" y2="6" />
      <line x1="3" y1="12" x2="3.01" y2="12" />
      <line x1="3" y1="18" x2="3.01" y2="18" />
    </svg>
  ),
  Account: ({ active }: { active: boolean }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? "#DC2626" : "#6B7280"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
};

export default function Navbar({ activeTab }: NavbarProps) {
  const router = useRouter();

  const tabs = [
    { id: "home", label: "Home", icon: Ic.Home, route: "/home-screens/home" },
    { id: "search", label: "Search", icon: Ic.Search, route: "/search-screens" },
    { id: "orders", label: "Orders", icon: Ic.Orders, route: "/order-screens" },
    { id: "account", label: "Account", icon: Ic.Account, route: "/settings-screen" },
  ] as const;

  return (
    <div className="w-full bg-white border-t border-gray-200 flex items-center justify-around py-2 px-4 shadow-[0_-2px_10px_rgba(0,0,0,0.03)] z-[9999]">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const Icon = tab.icon;
        return (
          <button
            key={tab.id}
            onClick={() => router.push(tab.route)}
            className="flex flex-col items-center justify-center gap-1.5 w-[60px] bg-transparent outline-none cursor-pointer"
          >
            <Icon active={isActive} />
            <span className={`text-[12px] font-medium font-['Red_Hat_Text'] ${isActive ? "text-[#DC2626]" : "text-[#6B7280]"}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}