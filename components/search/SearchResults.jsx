import { useState, useEffect, useRef, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { collection, collectionGroup, onSnapshot, query, where } from "firebase/firestore";
import { db } from "../../lib/firebase";

// ─── ICONS (100% SVG, NO EMOJIS) ──────────────────────────────────────────
const Ic = {
  Star: () => (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="#F5A623">
      <path d="M6 1l1.39 2.82L10.5 4.27l-2.25 2.19.53 3.09L6 8.02 3.22 9.55l.53-3.09L1.5 4.27l3.11-.45L6 1z" />
    </svg>
  ),
  StarSm: ({ fill = "#F5A623" }) => (
    <svg width="10" height="10" viewBox="0 0 12 12" fill={fill}>
      <path d="M6 1l1.39 2.82L10.5 4.27l-2.25 2.19.53 3.09L6 8.02 3.22 9.55l.53-3.09L1.5 4.27l3.11-.45L6 1z" />
    </svg>
  ),
  Back: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  ),
  Search: ({ c = "#9CA3AF" }) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  ScanAI: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><line x1="8" y1="12" x2="16" y2="12" /><line x1="12" y1="8" x2="12" y2="16" />
    </svg>
  ),
  X: () => (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
  Filter: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" y1="6" x2="20" y2="6" /><line x1="8" y1="12" x2="16" y2="12" /><line x1="11" y1="18" x2="13" y2="18" />
    </svg>
  ),
  Sort: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="15" y2="12" /><line x1="3" y1="18" x2="9" y2="18" />
    </svg>
  ),
  Bike: ({ c = "#DC2626" }) => (
    <svg width="14" height="12" viewBox="0 0 32 22" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7" cy="17" r="4.5" />
      <circle cx="25" cy="17" r="4.5" />
      <path d="M7 17 L11 8 L18 8" />
      <path d="M11 8 L15 17" />
      <path d="M18 8 L25 17" />
      <path d="M18 8 L20 5 L26 7" />
      <path d="M11 8 L14 6 L18 8" />
    </svg>
  ),
  Clock: ({ c = "#9CA3AF" }) => (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round">
      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  Flash: ({ c = "#EF4444" }) => (
    <svg width="10" height="10" viewBox="0 0 24 24" fill={c}><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>
  ),
  Tag: () => (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  ),
  CheckOk: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round">
      <path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  XRed: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round">
      <circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" />
    </svg>
  ),
  Warn: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  ),
  Info: ({ c = "#3B82F6" }) => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round">
      <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  ),
  Sparkle: ({ c = "#F59E0B" }) => (
    <svg width="10" height="10" viewBox="0 0 24 24" fill={c}>
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z" />
    </svg>
  ),
  Wallet: ({ c = "#DC2626" }) => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round">
      <rect x="2" y="5" width="20" height="14" rx="2" /><circle cx="16" cy="12" r="1" fill={c} />
    </svg>
  ),
  Cart: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  ),
  Scale: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="3" x2="12" y2="21" /><path d="M3 9l9-6 9 6" /><path d="M5 16a4 4 0 008 0" /><path d="M11 16a4 4 0 008 0" />
    </svg>
  ),
  Check: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="3" strokeLinecap="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  CheckWhite: () => (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  Arrow: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
    </svg>
  ),
  ArrowRight: ({ c = "white" }) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  ),
  Fire: () => (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="#F97316">
      <path d="M12 2c0 0-5 5-5 10a5 5 0 0010 0c0-5-5-10-5-10zm0 13a2 2 0 010-4 2 2 0 010 4z" />
    </svg>
  ),
  Heart: ({ filled = false }) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill={filled ? "#EF4444" : "none"} stroke={filled ? "#EF4444" : "#9CA3AF"} strokeWidth="2.2" strokeLinecap="round">
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
    </svg>
  ),
  People: () => (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" />
    </svg>
  ),
  Toggle: ({ on }) => (
    <div className={`w-10 h-6 rounded-full flex items-center px-0.5 transition-colors duration-300 ${on ? "bg-red-600 justify-end" : "bg-gray-300 justify-start"}`}>
      <div className="w-5 h-5 rounded-full bg-white shadow-md transform transition-transform" />
    </div>
  ),
  Plus: () => (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
  Minus: () => (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
  Savings: ({ c = "white" }) => (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 12c0 1.3-.84 2.4-2 2.82V17a2 2 0 01-2 2H9a2 2 0 01-2-2v-2.18C5.84 14.4 5 13.3 5 12a7 7 0 0114 0z" />
      <path d="M9 17v1a3 3 0 006 0v-1" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="10" y1="10" x2="14" y2="10" />
    </svg>
  ),
  Trophy: ({ c = "#F59E0B" }) => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4a2 2 0 01-2-2V5h4" />
      <path d="M18 9h2a2 2 0 002-2V5h-4" />
      <path d="M8 21h8" /><path d="M12 17v4" />
      <path d="M12 17a5 5 0 005-5V5H7v7a5 5 0 005 5z" />
    </svg>
  ),
  CoffeeCup: ({ c = "#6B7280" }) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8h1a4 4 0 010 8h-1" />
      <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4z" />
      <line x1="6" y1="1" x2="6" y2="4" />
      <line x1="10" y1="1" x2="10" y2="4" />
      <line x1="14" y1="1" x2="14" y2="4" />
    </svg>
  ),
  Receipt: ({ c = "#6B7280" }) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z" />
      <line x1="9" y1="9" x2="15" y2="9" />
      <line x1="9" y1="13" x2="15" y2="13" />
      <line x1="9" y1="17" x2="13" y2="17" />
    </svg>
  ),
  Coins: ({ c = "#6B7280" }) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="15" r="5" />
      <circle cx="16" cy="9" r="5" />
    </svg>
  ),
  Delivery: ({ c = "#6B7280" }) => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="3" width="15" height="13" />
      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  ),
  Store: ({ c = "#9CA3AF" }) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline>
    </svg>
  ),
  MenuBook: ({ c = "#9CA3AF" }) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
    </svg>
  ),
};

// ─── DATA ─────────────────────────────────────────────────────────────────
const restaurants = [
  {
    id: 1, name: "Belikopi, Ngagel Rejo",
    rating: 4.9, ratingCount: "500+", category: "Kopi, Minuman",
    ongkir: "100", ongkirNum: 100, ongkirOriginal: "13.5rb",
    etaLabel: "15-25", etaMin: 15,
    promo: { type: "flash", label: "Flash sale 25%", sub: "Kelar jam 16:00", endTime: "16:00", flashDuration: 15, discountPct: 25 },
    promoDiscount: 4062, ongkirDiscount: 13400,
    smartScore: { nilai: 96, kecepatan: 82, popularitas: 95 },
    reasonBadge: { label: "Rating tertinggi", color: "red" },
    explanation: "Aman dipilih: rating sangat tinggi dan menu tersedia",
    explanationCepat: "Estimasi mulai 15 menit · menu tersedia",
    explanationHemat: "Ongkir sangat murah · menu mulai 16rb",
    menuMatch: { name: "Ice Kopi Susu Gula", priceNum: 16250, price: "16.250", status: "tersedia", alternatif: null },
    menus: [
      { name: "Ice Kopi Susu Gula", price: 16250, status: "tersedia", isPopular: true, sold: "3rb+", img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=120&h=120&fit=crop" },
      { name: "Kopi Hitam Manual Brew", price: 18000, status: "tersedia", isPopular: false, sold: "1.1rb", img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=120&h=120&fit=crop" },
      { name: "Es Teh Tarik", price: 10000, status: "hampir_habis", isPopular: true, sold: "2rb+", img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=120&h=120&fit=crop" },
      { name: "Matcha Latte", price: 22000, status: "tersedia", isPopular: false, sold: "890", img: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=120&h=120&fit=crop" },
    ],
    breakdown: { menu: "16.250", ongkir: "100", promo: "-4.062", total: "12.288" },
    thumbnail: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=200&h=200&fit=crop",
  },
  {
    id: 2, name: "TOMORO COFFEE, Sidosermo",
    rating: 4.9, ratingCount: "30+", category: "Kopi", badge: "Ad",
    ongkir: "100", ongkirNum: 100, ongkirOriginal: "13.5rb",
    etaLabel: "15-25", etaMin: 15,
    promo: { type: "flash", label: "Flash sale 20%", sub: "Kelar jam 16:00", endTime: "16:00", flashDuration: 10, discountPct: 20 },
    promoDiscount: 3600, ongkirDiscount: 13400,
    smartScore: { nilai: 88, kecepatan: 85, popularitas: 72 },
    reasonBadge: { label: "Promo terbaik", color: "red" },
    explanation: "Cocok untukmu: ongkir murah + diskon menu aktif",
    explanationCepat: "Estimasi 15 menit · promo flash aktif",
    explanationHemat: "Flash sale 20% · hemat hingga 3.6rb",
    menuMatch: { name: "Kopi Susu Gula", priceNum: 18000, price: "18.000", status: "tersedia", alternatif: null },
    menus: [
      { name: "Kopi Susu Gula Aren", price: 18000, status: "tersedia", isPopular: true, sold: "1.2rb", img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=120&h=120&fit=crop" },
      { name: "Americano", price: 15000, status: "tersedia", isPopular: false, sold: "670", img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=120&h=120&fit=crop" },
      { name: "Caramel Macchiato", price: 22000, status: "tersedia", isPopular: true, sold: "980", img: "https://images.unsplash.com/photo-1485808191679-5f86510bd9d7?w=120&h=120&fit=crop" },
    ],
    breakdown: { menu: "18.000", ongkir: "100", promo: "-3.600", total: "14.500" },
    thumbnail: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=200&h=200&fit=crop",
  },
  {
    id: 3, name: "Belikopi, Nginden",
    rating: 4.8, ratingCount: "3rb+", category: "Kopi, Minuman",
    ongkir: "100", ongkirNum: 100, ongkirOriginal: "13.5rb",
    etaLabel: "20-30", etaMin: 25,
    promo: { type: "flash", label: "Flash sale 25%", sub: "Kelar jam 16:00", endTime: "16:00", flashDuration: 30, discountPct: 25 },
    promoDiscount: 4062, ongkirDiscount: 13400,
    smartScore: { nilai: 82, kecepatan: 65, popularitas: 91 },
    reasonBadge: { label: "Cocok dengan filtermu", color: "red" },
    explanation: "Sesuai filtermu: ongkir < 5rb dan menu tersedia",
    explanationCepat: "Estimasi 20-30 menit · ada alternatif lebih cepat",
    explanationHemat: "Ongkir 100 + flash sale 25% · hemat ongkir maksimal",
    menuMatch: { name: "Es Kopi Susu Gula", priceNum: 16250, price: "16.250", status: "hampir_habis", alternatif: null },
    menus: [
      { name: "Es Kopi Susu Gula", price: 16250, status: "hampir_habis", isPopular: true, sold: "2.5rb", img: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=120&h=120&fit=crop" },
      { name: "Cold Brew Float", price: 24000, status: "tersedia", isPopular: false, sold: "450", img: "https://images.unsplash.com/photo-1596952955702-d97acb3ef5e5?w=120&h=120&fit=crop" },
      { name: "Kopi Aren Iced", price: 19000, status: "tersedia", isPopular: true, sold: "1.8rb", img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=120&h=120&fit=crop" },
    ],
    breakdown: { menu: "16.250", ongkir: "100", promo: "-4.062", total: "12.288" },
    thumbnail: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=200&h=200&fit=crop",
  },
  {
    id: 4, name: "Kopi Kenangan, SPBU Pertamina",
    rating: 4.2, ratingCount: "2rb+", category: "Minuman, Kopi",
    ongkir: "13.5rb", ongkirNum: 13500, ongkirOriginal: null,
    etaLabel: "10-15", etaMin: 12,
    promo: { type: "discount", label: "Diskon 50%", sub: "Min. 20rb", endTime: null },
    promoDiscount: 11000, ongkirDiscount: 0,
    smartScore: { nilai: 74, kecepatan: 98, popularitas: 78 },
    reasonBadge: { label: "Diantar tercepat", color: "blue" },
    explanation: "Pilihan cepat: estimasi paling rendah di hasil ini",
    explanationCepat: "Tercepat di hasil ini · estimasi 10-15 menit",
    explanationHemat: "Ongkir lebih tinggi · diskon 50% mengkompensasi",
    menuMatch: { name: "Kopi Kenangan Mantan", priceNum: 22000, price: "22.000", status: "tersedia", alternatif: null },
    menus: [
      { name: "Kopi Kenangan Mantan", price: 22000, status: "tersedia", isPopular: true, sold: "850", img: "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?w=120&h=120&fit=crop" },
      { name: "Kenangan Latte", price: 25000, status: "tersedia", isPopular: false, sold: "340", img: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=120&h=120&fit=crop" },
      { name: "Es Kopi Susu Kenangan", price: 20000, status: "tersedia", isPopular: true, sold: "1.1rb", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=120&h=120&fit=crop" },
      { name: "Kopi Hitam Kenangan", price: 15000, status: "habis", isPopular: false, sold: "290", img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=120&h=120&fit=crop" },
    ],
    breakdown: { menu: "22.000", ongkir: "13.500", promo: "-11.000", total: "24.500" },
    thumbnail: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=200&h=200&fit=crop",
  },
];

const filterChips = [
  { id: "ongkir", label: "Ongkir < 5rb" },
  { id: "menu", label: "Menu 30rb" },
  { id: "cepat", label: "Diantar cepat" },
];
const sortOptions = ["Paling relevan", "Paling hemat", "Diantar tercepat", "Rating tertinggi"];
const categoryOptions = ["Semua", "Kopi", "Minuman", "Makanan", "Snack"];
const ratingOptions = [{ val: 0, label: "Semua" }, { val: 3.5, label: "3.5+" }, { val: 4.0, label: "4.0+" }, { val: 4.5, label: "4.5+" }];

// ─── HELPERS ──────────────────────────────────────────────────────────────
const reasonStyles = {
  amber: { bg: "bg-amber-50/80 border-amber-200/50 text-amber-700", spark: "#F59E0B" },
  red:   { bg: "bg-red-50/80 border-red-200/50 text-red-700",       spark: "#DC2626" },
  green: { bg: "bg-green-50/80 border-green-200/50 text-green-700", spark: "#16a34a" },
  blue:  { bg: "bg-blue-50/80 border-blue-200/50 text-blue-700",    spark: "#3B82F6" },
};
function etaBadgeStyle(min) {
  if (min <= 15) return { bg: "bg-green-50/80 text-green-700", c: "#15803d" };
  if (min >= 25) return { bg: "bg-orange-50/80 text-orange-700", c: "#ea580c" };
  return { bg: "bg-yellow-50/80 text-yellow-700", c: "#a16207" };
}
const menuStatusMap = {
  tersedia:       { icon: "CheckOk", text: "Tersedia",       cls: "text-green-600" },
  hampir_habis:   { icon: "Warn",    text: "Hampir habis",   cls: "text-amber-600" },
  habis:          { icon: "XRed",    text: "Stok habis",     cls: "text-red-500" },
  ada_alternatif: { icon: "Info",    text: "Ada alternatif", cls: "text-blue-600" },
};
const menuStatusDot = {
  tersedia:       "bg-green-400",
  hampir_habis:   "bg-amber-400",
  habis:          "bg-red-400",
  ada_alternatif: "bg-blue-400",
};
const fmt = (n) => "Rp " + n.toLocaleString("id-ID");
const normalizeText = (v = "") => String(v).toLowerCase().trim();

const parseDeliveryFeeNum = (fee) => {
  if (!fee) return 0;
  const raw = String(fee).toLowerCase().replace(/\s/g, "");
  if (raw.includes("free")) return 0;
  if (raw.includes("rb")) {
    const num = parseFloat(raw.replace("rb", "").replace(",", "."));
    return isNaN(num) ? 0 : Math.round(num * 1000);
  }
  const num = parseInt(raw.replace(/[^\d]/g, ""), 10);
  return isNaN(num) ? 0 : num;
};

const parseDeliveryTimeLabel = (time) => {
  if (!time) return "0-0";
  const raw = String(time);
  const match = raw.match(/\d+\s*-\s*\d+/);
  if (match) return match[0].replace(/\s/g, "");
  const single = raw.match(/\d+/);
  return single ? `${single[0]}-${single[0]}` : "0-0";
};

const parseDeliveryTimeMin = (time) => {
  if (!time) return 0;
  const raw = String(time);
  const range = raw.match(/(\d+)\s*-\s*(\d+)/);
  if (range) return parseInt(range[1], 10);
  const single = raw.match(/\d+/);
  return single ? parseInt(single[0], 10) : 0;
};

// ─── FLASH SALE HOOK ──────────────────────────────────────────────────────
function useFlashSale(restoId, flashDuration) {
  const flashMs = flashDuration * 60 * 1000;
  const cooldownMs = 10 * 60 * 1000;
  const totalCycleMs = flashMs + cooldownMs;

  const [timeLeft, setTimeLeft] = useState("");
  const [urgent, setUrgent] = useState(false);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    const key = `flash_cycle_${restoId}`;
    let cycleStart;
    try {
      const stored = localStorage.getItem(key);
      if (stored) {
        cycleStart = JSON.parse(stored).cycleStart;
      } else {
        cycleStart = Date.now();
        localStorage.setItem(key, JSON.stringify({ cycleStart }));
      }
    } catch (e) {
      cycleStart = Date.now();
    }

    const tick = () => {
      const now = Date.now();
      const elapsed = now - cycleStart;
      const inCycle = elapsed % totalCycleMs;

      if (inCycle < flashMs) {
        const remaining = flashMs - inCycle;
        const mins = Math.floor(remaining / 60000);
        const secs = Math.floor((remaining % 60000) / 1000);
        setIsActive(true);
        setUrgent(mins < 5);
        setTimeLeft(`${mins}:${secs.toString().padStart(2, "0")}`);
      } else {
        const cooldownElapsed = inCycle - flashMs;
        const remaining = cooldownMs - cooldownElapsed;
        const mins = Math.floor(remaining / 60000);
        const secs = Math.floor((remaining % 60000) / 1000);
        setIsActive(false);
        setUrgent(false);
        setTimeLeft(`Berakhir · ${mins}:${secs.toString().padStart(2, "0")}`);
      }
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [restoId, flashMs, cooldownMs, totalCycleMs]);

  return { timeLeft, urgent, isActive };
}

// ─── FLASH COUNTDOWN ──────────────────────────────────────────────────────
function FlashCountdown({ promo, flashState }) {
  if (promo.type === "flash") {
    const { timeLeft, urgent, isActive } = flashState;
    return (
      <span className="inline-flex items-center gap-1.5 flex-wrap">
        <span className="flex items-center gap-1 bg-gradient-to-r from-red-600 to-rose-500 rounded px-1.5 py-0.5 text-white shadow-sm">
          <Ic.Flash c="white" />
          <span className="text-[10px] font-bold uppercase tracking-wider">{promo.label}</span>
        </span>
        {timeLeft && (
          <span className={`inline-flex items-center gap-0.5 text-[10px] font-bold rounded-md px-1.5 py-0.5 ${
            !isActive ? "bg-gray-100 text-gray-500"
            : urgent ? "bg-red-100 text-red-600 animate-pulse"
            : "bg-orange-50 text-orange-600"
          }`}>
             ⏱ {timeLeft}
          </span>
        )}
        {!timeLeft && <span className="text-[10px] text-gray-400 font-medium">· {promo.sub}</span>}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1">
      <Ic.Tag /><span className="text-[11px] font-bold text-red-600">{promo.label}</span>
      <span className="text-[11px] text-gray-400 font-medium">· {promo.sub}</span>
    </span>
  );
}

// ─── SAVINGS BADGE ────────────────────────────────────────────────────────
function SavingsBadge({ promoDiscount, ongkirDiscount }) {
  const total = (promoDiscount || 0) + (ongkirDiscount || 0);
  if (total <= 0) return null;
  return (
    <span className="inline-flex items-center gap-1 bg-gradient-to-r from-emerald-500 to-green-500 text-white text-[9px] font-bold rounded-full px-2 py-0.5 shadow-sm">
      <Ic.Savings />
      Hemat {fmt(total)}
    </span>
  );
}

// ─── MENU CARD ────────────────────────────────────────────────────────────
function MenuCard({ menu, onCartChange, currentCartRestoId, thisRestoId, thisRestoName, onConflict, flashActive, discountPct }) {
  const [qty, setQty] = useState(0);
  const unavail = menu.status === "habis";

  const displayPrice = (flashActive && discountPct)
    ? Math.round(menu.price * (1 - discountPct / 100))
    : menu.price;

  const handleAdd = () => {
    if (currentCartRestoId !== null && currentCartRestoId !== thisRestoId) {
      onConflict && onConflict(thisRestoId, thisRestoName, menu.name, qty + 1, displayPrice);
      return;
    }
    const next = qty + 1;
    setQty(next);
    onCartChange && onCartChange(menu.name, next, displayPrice);
  };
  const handleRemove = () => {
    const next = Math.max(0, qty - 1);
    setQty(next);
    onCartChange && onCartChange(menu.name, next, displayPrice);
  };

  return (
    <div className={`flex-shrink-0 flex flex-col rounded-2xl border overflow-hidden transition-all duration-200 relative group
      ${unavail ? "bg-gray-50/50 border-gray-100 opacity-60" : qty > 0 ? "bg-red-50/50 border-red-200 ring-1 ring-red-100" : "bg-white border-gray-100 hover:border-gray-200 hover:shadow-md"}`}
      style={{ width: 130 }}>

      <div className="relative w-full overflow-hidden bg-gray-100" style={{ height: 84 }}>
        <img
          src={menu.img}
          alt={menu.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => { e.target.style.background = "#e5e7eb"; e.target.style.display = "none"; }}
        />
        {/* Sleek gradient overlay at bottom of image for contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
        
        {unavail && (
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center">
            <span className="text-white text-[9px] font-extrabold tracking-widest bg-black/40 px-2 py-1 rounded-md">HABIS</span>
          </div>
        )}
        {menu.isPopular && !unavail && (
          <div className="absolute top-1.5 right-1.5 bg-gradient-to-r from-orange-500 to-red-500 rounded-md px-1.5 py-0.5 flex items-center gap-0.5 shadow-sm">
            <Ic.Fire /><span className="text-white text-[8px] font-bold uppercase tracking-wide">Hot</span>
          </div>
        )}
        <div className={`absolute bottom-1.5 left-1.5 w-2 h-2 rounded-full border-[1.5px] border-white shadow-sm ${menuStatusDot[menu.status] || "bg-gray-300"}`} />
      </div>

      <div className="flex flex-col flex-1 p-2.5">
        <p className="text-[11px] font-bold text-gray-800 leading-snug line-clamp-2 flex-1 mb-1.5">{menu.name}</p>
        <div className="mb-0.5 flex flex-col justify-end">
          {flashActive && discountPct && (
            <p className="text-[9px] text-gray-400 line-through leading-none mb-0.5">{fmt(menu.price)}</p>
          )}
          <p className="text-[12px] font-extrabold text-red-600 tracking-tight">{fmt(displayPrice)}</p>
        </div>
        {menu.sold && (
          <p className="text-[9.5px] text-gray-400 mb-2 mt-1 font-medium">{menu.sold} terjual</p>
        )}

        {!unavail ? (
          qty === 0 ? (
            <button onClick={handleAdd}
              className="w-full flex items-center justify-center gap-1 border border-gray-200 text-gray-700 rounded-xl py-1.5 text-[11px] font-bold active:bg-gray-50 active:scale-95 transition-all mt-auto hover:border-red-200 hover:text-red-600">
              <Ic.Plus />Tambah
            </button>
          ) : (
            <div className="flex items-center justify-between mt-auto bg-gray-50 rounded-xl p-1 border border-gray-100">
              <button onClick={handleRemove}
                className="w-7 h-7 rounded-lg bg-white shadow-sm flex items-center justify-center text-gray-600 active:scale-90 transition-all border border-gray-100">
                <Ic.Minus />
              </button>
              <span className="text-[12px] font-bold text-gray-900">{qty}</span>
              <button onClick={handleAdd}
                className="w-7 h-7 rounded-lg bg-red-600 shadow-md flex items-center justify-center text-white active:scale-90 transition-all">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                  <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
            </div>
          )
        ) : (
          <div className="mt-auto h-8" />
        )}
      </div>
    </div>
  );
}

// ─── SMALL COMPONENTS ─────────────────────────────────────────────────────
function EtaBadge({ etaMin, etaLabel }) {
  const { bg, c } = etaBadgeStyle(etaMin);
  return (
    <span className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 border border-white shadow-sm ${bg}`}>
      <Ic.Clock c={c} />
      <span className="text-[10px] font-bold">{etaLabel} min</span>
    </span>
  );
}

function ReasonBadge({ badge }) {
  const s = reasonStyles[badge.color];
  return (
    <span className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[10px] font-bold shadow-sm ${s.bg}`}>
      <Ic.Sparkle c={s.spark} />{badge.label}
    </span>
  );
}

function EstimasiBreakdown({ bd, cartData, ongkirNum, promoDiscount }) {
  const hasCart = cartData && Object.keys(cartData).length > 0;

  const selectedItems = hasCart
    ? Object.entries(cartData).map(([name, { qty, price }]) => ({ name, qty, price, subtotal: qty * price }))
    : [];
  const menuTotal = selectedItems.reduce((s, i) => s + i.subtotal, 0);
  const promoApplied = hasCart ? Math.min(promoDiscount || 0, menuTotal) : 0;
  const grandTotal = hasCart ? menuTotal + ongkirNum - promoApplied : 0;

  return (
    <div className="rounded-2xl bg-gradient-to-b from-gray-50 to-white border border-gray-200 px-3.5 py-3 mt-2 shadow-[inset_0_1px_4px_rgba(0,0,0,0.02)] relative overflow-hidden">
      {/* Decorative receipt zig-zag top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjQiPjxwb2x5Z29uIHBvaW50cz0iMCwwIDQsNCA4LDAiIGZpbGw9IiNFMUUxRTEiLz48L3N2Zz4=')] opacity-50 border-t border-gray-200" />
      
      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 mt-1 flex items-center gap-1.5">
        <Ic.Receipt c="#9CA3AF" /> Estimasi Pesanan
      </p>

      {!hasCart ? (
        <div className="flex flex-col items-center py-3 gap-2 opacity-60">
          <Ic.Cart c="#D1D5DB" />
          <p className="text-[10px] text-gray-400 font-medium text-center">Keranjang masih kosong.<br/>Tambah menu untuk melihat rincian biaya.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-1.5">
          {selectedItems.map(({ name, qty, price, subtotal }) => (
            <div key={name} className="flex justify-between items-start gap-2">
              <span className="text-[11px] text-gray-700 flex-1 leading-snug line-clamp-1 font-medium">
                <span className="font-bold text-gray-900 mr-1.5">{qty}x</span>{name}
              </span>
              <span className="text-[11px] text-gray-900 font-semibold flex-shrink-0">{fmt(subtotal)}</span>
            </div>
          ))}

          <div className="w-full h-px border-t border-dashed border-gray-200 my-1" />

          <div className="flex justify-between">
            <span className="text-[11px] text-gray-500 font-medium">Ongkos Kirim</span>
            <span className="text-[11px] text-gray-900 font-semibold">{fmt(ongkirNum)}</span>
          </div>

          {promoApplied > 0 && (
            <div className="flex justify-between">
              <span className="text-[11px] text-gray-500 font-medium">Diskon Promo</span>
              <span className="text-[11px] text-emerald-600 font-bold">−{fmt(promoApplied)}</span>
            </div>
          )}

          <div className="border-t-2 border-gray-100 mt-2 pt-2 flex justify-between items-center">
            <span className="text-[12px] font-extrabold text-gray-900">Total Estimasi</span>
            <span className="text-[14px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-rose-500">
              {fmt(grandTotal)}
            </span>
          </div>

          {promoApplied > 0 && (
            <div className="mt-2.5 flex items-center justify-center gap-1.5 bg-emerald-50 rounded-lg py-1.5 border border-emerald-100">
              <Ic.Savings c="#059669" />
              <span className="text-[9px] text-emerald-700 font-bold tracking-wide uppercase">Kamu hemat {fmt(promoApplied)}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── PRICE RANGE SLIDER ───────────────────────────────────────────────────
function PriceRangeSlider({ min, max, value, onChange }) {
  const [lo, hi] = value;
  const pctLo = ((lo - min) / (max - min)) * 100;
  const pctHi = ((hi - min) / (max - min)) * 100;

  const handleLo = (e) => {
    const v = Math.min(Number(e.target.value), hi - 5000);
    onChange([v, hi]);
  };
  const handleHi = (e) => {
    const v = Math.max(Number(e.target.value), lo + 5000);
    onChange([lo, v]);
  };

  return (
    <div className="px-1">
      <div className="flex justify-between mb-4">
        <div className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 shadow-sm">
          <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">Min</p>
          <p className="text-[13px] font-extrabold text-gray-900">{fmt(lo)}</p>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-0.5 bg-gray-300 rounded-full" />
        </div>
        <div className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 text-right shadow-sm">
          <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">Maks</p>
          <p className="text-[13px] font-extrabold text-gray-900">{hi >= max ? "50rb+" : fmt(hi)}</p>
        </div>
      </div>
      <div className="relative h-6 flex items-center">
        <div className="absolute left-0 right-0 h-2 bg-gray-100 rounded-full inset-shadow-sm" />
        <div className="absolute h-2 bg-gradient-to-r from-red-500 to-rose-500 rounded-full shadow-sm" style={{ left: `${pctLo}%`, right: `${100 - pctHi}%` }} />
        <input type="range" min={min} max={max} step={5000} value={lo} onChange={handleLo}
          className="absolute w-full appearance-none bg-transparent pointer-events-none"
          style={{ zIndex: lo > max - 10000 ? 5 : 3 }} />
        <input type="range" min={min} max={max} step={5000} value={hi} onChange={handleHi}
          className="absolute w-full appearance-none bg-transparent pointer-events-none"
          style={{ zIndex: 4 }} />
      </div>
      <div className="flex gap-2 mt-4 flex-wrap">
        {[
          { label: "< 15rb", v: [0, 15000] },
          { label: "15–25rb", v: [15000, 25000] },
          { label: "25–40rb", v: [25000, 40000] },
          { label: "Bebas", v: [0, 50000] },
        ].map(({ label, v }) => {
          const active = lo === v[0] && hi === v[1];
          return (
            <button key={label} onClick={() => onChange(v)}
              className={`text-[11px] font-bold rounded-xl px-3 py-1.5 transition-all active:scale-95
                ${active ? "bg-red-600 text-white shadow-md shadow-red-600/30" : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"}`}>
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── FILTER SHEET ─────────────────────────────────────────────────────────
function FilterSheet({ state, onApply, onClose }) {
  const [localSort, setLocalSort] = useState(state.sort);
  const [localPrice, setLocalPrice] = useState(state.price);
  const [localRating, setLocalRating] = useState(state.rating);
  const [localCategory, setLocalCategory] = useState(state.category);
  const [localPromoOnly, setLocalPromoOnly] = useState(state.promoOnly);
  const [localAvailOnly, setLocalAvailOnly] = useState(state.availOnly);

  const countActive = () => {
    let n = 0;
    if (localSort !== "Paling relevan") n++;
    if (localPrice[0] > 0 || localPrice[1] < 50000) n++;
    if (localRating > 0) n++;
    if (localCategory !== "Semua") n++;
    if (localPromoOnly) n++;
    if (localAvailOnly) n++;
    return n;
  };

  const reset = () => {
    setLocalSort("Paling relevan");
    setLocalPrice([0, 50000]);
    setLocalRating(0);
    setLocalCategory("Semua");
    setLocalPromoOnly(false);
    setLocalAvailOnly(false);
  };

  return (
    <div className="fixed inset-y-0 z-50 flex items-end justify-center" style={{ left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 390 }}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={onClose} />
      <div className="relative w-full bg-white rounded-t-[32px] flex flex-col overflow-hidden"
        style={{ boxShadow: "0 -8px 40px rgba(0,0,0,0.2)", maxHeight: "90vh" }}>
        <div className="flex-shrink-0">
          <div className="flex justify-center pt-3 pb-2"><div className="w-12 h-1.5 bg-gray-200 rounded-full" /></div>
          <div className="flex items-center justify-between px-6 py-3 border-b border-gray-100">
            <div>
              <p className="text-[16px] font-extrabold text-gray-900 tracking-tight">Filter & Urutkan</p>
              {countActive() > 0 && (
                <p className="text-[11px] text-red-600 font-bold mt-0.5">{countActive()} filter aktif</p>
              )}
            </div>
            <button onClick={reset} className="text-[12px] text-gray-500 font-bold bg-gray-100 hover:bg-gray-200 rounded-full px-3.5 py-1.5 transition-colors">
              Reset
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-7">
          <div>
            <p className="text-[13px] font-bold text-gray-800 mb-3">Urutkan berdasarkan</p>
            <div className="grid grid-cols-2 gap-2.5">
              {sortOptions.map((opt) => (
                <button key={opt} onClick={() => setLocalSort(opt)}
                  className={`flex items-center gap-2 rounded-2xl border-2 px-3.5 py-3 text-left transition-all active:scale-95
                    ${localSort === opt ? "bg-red-50 border-red-600 text-red-700 shadow-sm" : "bg-white border-gray-100 text-gray-600 hover:border-gray-200"}`}>
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center border-2 ${localSort === opt ? "border-red-600 bg-red-600" : "border-gray-300"}`}>
                    {localSort === opt && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                  </div>
                  <span className="text-[11.5px] font-bold leading-tight">{opt}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-[13px] font-bold text-gray-800">Rentang harga menu</p>
              <span className="text-[10px] text-gray-500 font-bold bg-gray-100 px-2 py-1 rounded-md uppercase tracking-wider">per item</span>
            </div>
            <PriceRangeSlider min={0} max={50000} value={localPrice} onChange={setLocalPrice} />
          </div>

          <div>
            <p className="text-[13px] font-bold text-gray-800 mb-3">Rating minimum restoran</p>
            <div className="flex gap-2">
              {ratingOptions.map(({ val, label }) => (
                <button key={val} onClick={() => setLocalRating(val)}
                  className={`flex-1 flex flex-col items-center gap-1.5 rounded-2xl border-2 py-3 transition-all active:scale-95
                    ${localRating === val ? "bg-orange-50 border-orange-400 shadow-sm" : "bg-white border-gray-100 hover:border-gray-200"}`}>
                  <Ic.StarSm fill={localRating === val ? "#EA580C" : "#D1D5DB"} />
                  <span className={`text-[11.5px] font-bold ${localRating === val ? "text-orange-700" : "text-gray-500"}`}>{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[13px] font-bold text-gray-800 mb-3">Kategori</p>
            <div className="flex gap-2 flex-wrap">
              {categoryOptions.map((cat) => (
                <button key={cat} onClick={() => setLocalCategory(cat)}
                  className={`rounded-xl border-2 px-3.5 py-1.5 text-[12px] font-bold transition-all active:scale-95
                    ${localCategory === cat ? "bg-gray-900 text-white border-gray-900 shadow-md" : "bg-white text-gray-600 border-gray-100 hover:border-gray-200"}`}>
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-[13px] font-bold text-gray-800 mb-1">Preferensi Ekstra</p>
            {[
              { label: "Hanya yang diskon/promo", sub: "Flash sale & diskon aktif", val: localPromoOnly, set: setLocalPromoOnly, icon: <Ic.Flash c={localPromoOnly ? "white" : "#DC2626"} />, color: "red" },
              { label: "Sembunyikan stok habis", sub: "Hanya nampilin yang tersedia", val: localAvailOnly, set: setLocalAvailOnly, icon: <Ic.CheckOk />, color: "green" },
            ].map(({ label, sub, val, set, icon, color }) => (
              <button key={label} onClick={() => set((v) => !v)}
                className={`flex items-center justify-between rounded-2xl px-4 py-3.5 border-2 transition-all active:scale-[0.98]
                  ${val ? `bg-${color}-50 border-${color}-200` : "bg-white border-gray-100 hover:border-gray-200"}`}>
                <div className="flex items-center gap-3.5">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${val ? `bg-${color}-500 shadow-sm` : "bg-gray-50"}`}>
                    {val && color === 'red' ? <Ic.Flash c="white" /> : val && color === 'green' ? <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"><polyline points="20 6 9 17 4 12" /></svg> : icon}
                  </div>
                  <div className="text-left">
                    <p className={`text-[12.5px] font-bold ${val ? "text-gray-900" : "text-gray-700"}`}>{label}</p>
                    <p className="text-[10.5px] text-gray-500 mt-0.5 font-medium">{sub}</p>
                  </div>
                </div>
                <Ic.Toggle on={val} />
              </button>
            ))}
          </div>
        </div>

        <div className="flex-shrink-0 px-6 pt-4 pb-8 border-t border-gray-100 bg-white/90 backdrop-blur-md">
          <button
            onClick={() => { onApply({ sort: localSort, price: localPrice, rating: localRating, category: localCategory, promoOnly: localPromoOnly, availOnly: localAvailOnly }); onClose(); }}
            className="w-full py-4 bg-gray-900 hover:bg-black text-white rounded-2xl text-[14px] font-extrabold flex items-center justify-center gap-2.5 transition-all active:scale-[0.98]"
            style={{ boxShadow: "0 8px 24px rgba(0,0,0,0.15)" }}
          >
            <Ic.Filter />
            Terapkan Filter
            {countActive() > 0 && (
              <span className="bg-red-600 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center ml-1">{countActive()}</span>
            )}
          </button>
        </div>

        <style>{`
          input[type=range]::-webkit-slider-thumb {
            -webkit-appearance: none; width: 22px; height: 22px;
            border-radius: 50%; background: white; border: 3px solid #E11D48;
            box-shadow: 0 2px 8px rgba(225, 29, 72, 0.4); pointer-events: all; cursor: pointer; transition: transform 0.1s;
          }
          input[type=range]::-webkit-slider-thumb:active { transform: scale(1.1); }
          input[type=range]::-moz-range-thumb {
            width: 22px; height: 22px; border-radius: 50%; background: white;
            border: 3px solid #E11D48; box-shadow: 0 2px 8px rgba(225, 29, 72, 0.4);
            pointer-events: all; cursor: pointer;
          }
        `}</style>
      </div>
    </div>
  );
}

// ─── RESTAURANT CARD ──────────────────────────────────────────────────────
function RestaurantCard({ r, showEstimasi, activeFilters, compareList, onToggleCompare, onCartChange, cartData, currentCartRestoId, onConflict }) {
  const isCompared = compareList.includes(r.id);
  const compareDisabled = compareList.length >= 2 && !isCompared;
  const [loved, setLoved] = useState(false);

  const flashDuration = (r.promo.type === "flash" && r.promo.flashDuration) ? r.promo.flashDuration : 15;
  const flashState = useFlashSale(r.id, flashDuration);
  const flashIsActive = r.promo.type === "flash" ? flashState.isActive : false;
  const activePromoDiscount = flashIsActive ? (r.promoDiscount || 0) : 0;

  let expl = r.explanation;
  if (activeFilters.cepat) expl = r.explanationCepat;
  else if (activeFilters.ongkir) expl = r.explanationHemat;

  const totalSaved = activePromoDiscount + (r.ongkirDiscount || 0);

  return (
    <div className={`bg-white rounded-3xl overflow-hidden transition-all duration-300 relative ${isCompared ? "ring-2 ring-red-500 shadow-[0_8px_30px_rgba(220,38,38,0.15)]" : "border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]"}`}>

      {isCompared && (
        <div className="bg-red-600 px-4 py-1.5 flex items-center justify-center gap-1.5">
          <Ic.Scale /><span className="text-white text-[10px] font-bold tracking-wide uppercase">Tandai Banding</span>
        </div>
      )}

      <div className="flex gap-3.5 p-4 pb-3">
        <div className="flex-shrink-0 relative rounded-2xl overflow-hidden bg-gray-100 shadow-inner" style={{ width: 88, height: 88 }}>
          <img src={r.thumbnail} alt={r.name} className="w-full h-full object-cover"
            onError={(e) => { e.target.style.background = "#e5e7eb"; }} />
          <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl" />
        </div>
        <div className="flex-1 min-w-0 flex flex-col justify-center">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-extrabold text-gray-900 text-[14.5px] leading-tight line-clamp-2 flex-1">{r.name}</h3>
            <button onClick={() => setLoved(v => !v)} className="flex-shrink-0 mt-0.5 active:scale-75 transition-transform">
              <Ic.Heart filled={loved} />
            </button>
          </div>
          
          <div className="flex items-center gap-1.5 mt-1.5">
            <div className="flex items-center gap-0.5 bg-gray-900 text-white px-1.5 py-0.5 rounded-md text-[10.5px] font-bold shadow-sm">
              <Ic.StarSm fill="#FCD34D" /> {r.rating}
            </div>
            <span className="text-[11px] font-medium text-gray-400">({r.ratingCount})</span>
            <span className="text-gray-300 text-xs">·</span>
            <span className="text-[11px] font-medium text-gray-500 truncate">{r.category}</span>
          </div>

          <div className="flex items-center gap-2 mt-2 flex-wrap">
            <div className="flex items-center gap-1">
              <Ic.Bike />
              {r.ongkirOriginal ? (
                <span className="text-[11px] font-extrabold text-red-600">
                  {r.ongkir}
                  <span className="text-[10px] text-gray-400 font-medium line-through ml-1.5">{r.ongkirOriginal}</span>
                </span>
              ) : (
                <span className="text-[11px] font-bold text-gray-600">{r.ongkir}</span>
              )}
            </div>
            <EtaBadge etaMin={r.etaMin} etaLabel={r.etaLabel} />
          </div>
        </div>
      </div>

      <div className="px-4 flex items-center gap-1.5 flex-wrap">
        <ReasonBadge badge={r.reasonBadge} />
        {totalSaved > 0 && <SavingsBadge promoDiscount={activePromoDiscount} ongkirDiscount={r.ongkirDiscount} />}
      </div>

      <div className="mx-4 mt-2.5 mb-2 bg-blue-50/50 border border-blue-100/50 rounded-xl px-3 py-2 flex gap-2 items-start">
        <div className="mt-0.5 opacity-80"><Ic.Info c="#3B82F6" /></div>
        <p className="text-[11px] text-blue-800/80 font-medium leading-snug">{expl}</p>
      </div>

      <div className="px-4 pb-2">
        <FlashCountdown promo={r.promo} flashState={flashState} />
      </div>

      <div className="mx-4 border-t border-gray-100 mt-1" />
      
      <div className="pt-2.5 pb-1">
        <div className="flex items-center justify-between px-4 mb-2">
          <p className="text-[11px] font-extrabold text-gray-800 tracking-tight">Pilihan Menu Teratas</p>
          <span className="text-[10px] font-bold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{r.menus.length} item</span>
        </div>
        <div className="flex gap-2.5 overflow-x-auto px-4 pb-2 pt-0.5" style={{ scrollbarWidth: "none" }}>
          {r.menus.map((menu, i) => (
            <MenuCard
              key={i}
              menu={menu}
              thisRestoId={r.id}
              thisRestoName={r.name}
              currentCartRestoId={currentCartRestoId}
              onConflict={onConflict}
              flashActive={flashIsActive}
              discountPct={r.promo.discountPct}
              onCartChange={(name, qty, price) => onCartChange && onCartChange(r.id, r.name, name, qty, price)}
            />
          ))}
        </div>
      </div>

      {showEstimasi && (
        <div className="px-4 pb-3">
          <EstimasiBreakdown
            bd={r.breakdown}
            cartData={cartData}
            ongkirNum={r.ongkirNum}
            promoDiscount={activePromoDiscount}
          />
        </div>
      )}

      <div className="bg-gray-50/50 px-4 py-3 flex items-center gap-2.5 border-t border-gray-100">
        <button onClick={() => onToggleCompare(r.id)} disabled={compareDisabled}
          className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-[12px] font-bold border-2 transition-all active:scale-95
            ${isCompared ? "bg-red-50 border-red-200 text-red-700"
              : compareDisabled ? "bg-gray-50 border-gray-100 text-gray-300"
              : "bg-white border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50"}`}>
          <Ic.Scale />{isCompared ? "Batal Banding" : "Bandingkan"}
        </button>
        <button className="flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-[12px] font-bold bg-gradient-to-r from-red-600 to-rose-500 text-white shadow-md active:scale-95 transition-transform hover:shadow-lg">
          Kunjungi Resto <Ic.ArrowRight />
        </button>
      </div>
    </div>
  );
}

// ─── MENU TAB CARD ─────────────────────────────────────────────────────────
function MenuTabCard({ item }) {
  const avail = item.status === "tersedia";
  const [loved, setLoved] = useState(false);

  return (
    <div className={`bg-white rounded-3xl overflow-hidden transition-all duration-300 border border-gray-100 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] ${!avail ? "opacity-75 grayscale-[0.2]" : ""}`}>
      <div className="flex gap-3.5 p-4">
        <div className="relative flex-shrink-0 rounded-2xl overflow-hidden bg-gray-100 shadow-inner" style={{ width: 88, height: 88 }}>
          <img src={item.img} alt={item.name} className="w-full h-full object-cover"
            onError={(e) => { e.target.style.background = "#e5e7eb"; }} />
          {!avail && (
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center">
              <span className="text-white text-[10px] font-extrabold tracking-widest bg-black/40 px-2 py-1 rounded-md">HABIS</span>
            </div>
          )}
          {item.isPopular && avail && (
            <div className="absolute top-1.5 left-1.5 bg-gradient-to-r from-orange-500 to-red-500 rounded-md px-1.5 py-0.5 flex items-center gap-0.5 shadow-sm">
              <Ic.Fire /><span className="text-white text-[8px] font-bold uppercase tracking-wide">Hot</span>
            </div>
          )}
          <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl" />
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-center">
          <div className="flex items-start justify-between gap-2">
            <p className="text-[14px] font-extrabold text-gray-900 line-clamp-2 flex-1 leading-tight">{item.name}</p>
            <button onClick={() => setLoved((v) => !v)} className="flex-shrink-0 active:scale-75 transition-transform mt-0.5">
              <Ic.Heart filled={loved} />
            </button>
          </div>
          
          {item.hasPromo && avail && (
            <div className="mt-1.5">
              <span className="inline-flex items-center gap-1 bg-gradient-to-r from-red-600 to-rose-500 text-white rounded px-1.5 py-0.5 text-[9px] font-bold shadow-sm uppercase tracking-wide">
                <Ic.Flash c="white" />{item.promoLabel}
              </span>
            </div>
          )}
          
          <div className="flex items-center gap-1.5 mt-2">
            <Ic.Store c="#9CA3AF" />
            <span className="text-[11px] font-bold text-gray-600 truncate">{item.resto}</span>
          </div>

          <div className="flex items-center gap-2 mt-1.5">
            <div className="flex items-center gap-0.5 bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded text-[9.5px] font-bold">
              <Ic.StarSm fill="#F5A623" /> {item.restoRating} <span className="text-gray-400 font-medium">({item.restoRatingCount})</span>
            </div>
            <span className="text-[10px] text-gray-400 font-medium flex items-center gap-1"><Ic.Bike c="#9CA3AF" /> {item.ongkir}</span>
          </div>

          <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-50">
            <p className="text-[15px] font-extrabold text-red-600 tracking-tight">Rp {item.price}</p>
            <button disabled={!avail}
              className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 transition-all active:scale-95
                ${avail ? "bg-gray-900 text-white hover:bg-black shadow-md" : "bg-gray-100 text-gray-400"}`}>
              <span className="text-[11px] font-bold tracking-wide">Lihat</span>
              <Ic.ArrowRight c={avail ? "white" : "#9CA3AF"} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── COMPARE SHEET ────────────────────────────────────────────────────────
function CompareSheet({ ids, onClose }) {
  const selected = restaurants.filter((r) => ids.includes(r.id));
  if (selected.length < 2) return null;
  const [a, b] = selected;

  const parseNum = (str) => parseInt(String(str).replace(/\./g, ""), 10) || 0;
  const aTotalNum = parseNum(a.breakdown.total);
  const bTotalNum = parseNum(b.breakdown.total);
  const aHemat = (a.promoDiscount || 0) + (a.ongkirDiscount || 0);
  const bHemat = (b.promoDiscount || 0) + (b.ongkirDiscount || 0);

  const menuStatusScore = { tersedia: 3, ada_alternatif: 2, hampir_habis: 1, habis: 0 };

  const rows = [
    {
      label: "Rating", IconComp: Ic.Star, iconBg: "bg-amber-100/80", iconColor: "#D97706",
      vA: `${a.rating} (${a.ratingCount})`, vB: `${b.rating} (${b.ratingCount})`,
      winner: a.rating > b.rating ? "a" : a.rating < b.rating ? "b" : "tie",
    },
    {
      label: "Ongkir", IconComp: Ic.Delivery, iconBg: "bg-red-100/80", iconColor: "#DC2626",
      vA: `Rp ${a.ongkir}`, vB: `Rp ${b.ongkir}`,
      winner: a.ongkirNum < b.ongkirNum ? "a" : a.ongkirNum > b.ongkirNum ? "b" : "tie",
    },
    {
      label: "Estimasi", IconComp: Ic.Clock, iconBg: "bg-blue-100/80", iconColor: "#2563EB",
      vA: `${a.etaLabel} m`, vB: `${b.etaLabel} m`,
      winner: a.etaMin < b.etaMin ? "a" : a.etaMin > b.etaMin ? "b" : "tie",
    },
    {
      label: "Promo", IconComp: Ic.Tag, iconBg: "bg-indigo-100/80", iconColor: "#4F46E5",
      vA: a.promo.label, vB: b.promo.label, winner: "tie",
    },
    {
      label: "Menu", IconComp: Ic.MenuBook, iconBg: "bg-emerald-100/80", iconColor: "#059669",
      vA: a.menuMatch.status === "tersedia" ? "Tersedia" : a.menuMatch.status === "hampir_habis" ? "Hampir" : a.menuMatch.status === "ada_alternatif" ? "Alternatif" : "Habis",
      vB: b.menuMatch.status === "tersedia" ? "Tersedia" : b.menuMatch.status === "hampir_habis" ? "Hampir" : b.menuMatch.status === "ada_alternatif" ? "Alternatif" : "Habis",
      winner: (menuStatusScore[a.menuMatch.status] || 0) > (menuStatusScore[b.menuMatch.status] || 0) ? "a"
            : (menuStatusScore[a.menuMatch.status] || 0) < (menuStatusScore[b.menuMatch.status] || 0) ? "b" : "tie",
      vAColor: a.menuMatch.status === "tersedia" ? "text-emerald-600" : a.menuMatch.status === "habis" ? "text-red-500" : "text-amber-600",
      vBColor: b.menuMatch.status === "tersedia" ? "text-emerald-600" : b.menuMatch.status === "habis" ? "text-red-500" : "text-amber-600",
    },
    {
      label: "Hemat", IconComp: Ic.Savings, iconBg: "bg-teal-100/80", iconColor: "#0D9488",
      vA: fmt(aHemat), vB: fmt(bHemat),
      winner: aHemat > bHemat ? "a" : aHemat < bHemat ? "b" : "tie",
    },
    {
      label: "Est. Total", IconComp: Ic.Receipt, iconBg: "bg-gray-100", iconColor: "#4B5563",
      vA: fmt(aTotalNum), vB: fmt(bTotalNum),
      winner: aTotalNum < bTotalNum ? "a" : aTotalNum > bTotalNum ? "b" : "tie",
      isMain: true,
    },
  ];

  const aWins = rows.filter(r => r.winner === "a").length;
  const bWins = rows.filter(r => r.winner === "b").length;
  const overallWinner = aWins > bWins ? "a" : aWins < bWins ? "b" : "tie";

  const winnerBg = (side) => {
    if (overallWinner === side) return "bg-red-50/50 border-red-300 shadow-[0_4px_12px_rgba(220,38,38,0.1)]";
    return "bg-white border-gray-100 shadow-sm";
  };

  const cellStyle = (row, side) => {
    if (row.isMain) {
      if (row.winner === side) return "text-red-600 font-extrabold text-[13px]";
      return "text-gray-400 font-bold text-[13px]";
    }
    if (row.winner === side) return "text-gray-900 font-extrabold text-[11.5px]";
    if (row.winner === "tie") return "text-gray-600 font-bold text-[11.5px]";
    return "text-gray-400 font-semibold text-[11.5px] opacity-70";
  };

  const winnerDot = (row, side) => row.winner === side && row.winner !== "tie";

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-[3px] transition-opacity" onClick={onClose} />
      <div className="relative bg-white rounded-t-[32px] overflow-hidden w-full flex flex-col"
        style={{ maxWidth: 390, maxHeight: "92vh", boxShadow: "0 -16px 48px rgba(0,0,0,0.25)" }}>

        <div className="flex-shrink-0 flex justify-center pt-3 pb-2">
          <div className="w-12 h-1.5 bg-gray-200 rounded-full" />
        </div>

        <div className="flex-shrink-0 flex items-center justify-between px-6 pt-1 pb-4">
          <div>
            <p className="text-[16px] font-extrabold text-gray-900 tracking-tight">Duel Restoran</p>
            <p className="text-[11px] font-medium text-gray-500 mt-0.5">Analisis head-to-head</p>
          </div>
          <button onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
            <Ic.X />
          </button>
        </div>

        <div className="flex-shrink-0 px-5 pb-4">
          <div className="grid grid-cols-2 gap-3">
            {[{ r: a, side: "a" }, { r: b, side: "b" }].map(({ r, side }) => (
              <div key={r.id} className={`rounded-[20px] border-2 p-3.5 text-center transition-all relative overflow-hidden ${winnerBg(side)}`}>
                {overallWinner === side && (
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-red-500 to-rose-500" />
                )}
                {overallWinner === side && (
                  <div className="flex items-center justify-center gap-1.5 mb-2.5 bg-amber-100 rounded-lg py-1 px-2 mx-auto w-fit shadow-sm">
                    <Ic.Trophy c="#D97706" />
                    <span className="text-[9px] font-extrabold text-amber-700 uppercase tracking-widest">Juara</span>
                  </div>
                )}
                <div className={`w-14 h-14 rounded-2xl overflow-hidden mx-auto mb-2.5 shadow-md ${overallWinner === side ? "ring-2 ring-red-500 ring-offset-2" : ""}`}>
                  <img src={r.thumbnail} alt={r.name} className="w-full h-full object-cover" />
                </div>
                <p className="text-[11px] font-extrabold text-gray-900 line-clamp-2 leading-snug px-1">{r.name}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-2" style={{ WebkitOverflowScrolling: "touch" }}>
          <div className="bg-gray-50 rounded-[20px] p-2 border border-gray-100">
            {rows.map(({ label, IconComp, iconBg, iconColor, vA, vB, winner, isMain, vAColor, vBColor }, idx) => (
              <div key={label}
                className={`grid items-center py-3 px-2 ${isMain ? "bg-white rounded-xl mt-2 shadow-sm border border-gray-100" : idx !== 0 ? "border-t border-gray-200/60" : ""}`}
                style={{ gridTemplateColumns: "1fr 50px 1fr" }}>

                <div className="flex items-center gap-1.5 justify-end pr-2">
                  {winnerDot({ winner }, "a") && <span className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0 shadow-[0_0_8px_rgba(239,68,68,0.6)]" />}
                  <span className={`text-right leading-snug ${vAColor || cellStyle({ winner, isMain }, "a")}`}>{vA}</span>
                </div>

                <div className="flex flex-col items-center gap-1.5">
                  <div className={`w-8 h-8 rounded-full ${iconBg} flex items-center justify-center shadow-inner`}>
                    <IconComp c={iconColor} />
                  </div>
                  <span className="text-[8px] text-gray-500 font-extrabold text-center leading-none tracking-widest uppercase">{label}</span>
                </div>

                <div className="flex items-center gap-1.5 pl-2">
                  <span className={`leading-snug ${vBColor || cellStyle({ winner, isMain }, "b")}`}>{vB}</span>
                  {winnerDot({ winner }, "b") && <span className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0 shadow-[0_0_8px_rgba(239,68,68,0.6)]" />}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 mb-4 flex items-center gap-3">
            <div className={`flex-1 rounded-2xl py-3 px-3 text-center transition-all ${overallWinner === "a" ? "bg-gradient-to-r from-red-600 to-rose-500 shadow-md shadow-red-500/20" : "bg-white border border-gray-200"}`}>
              <p className={`text-[12px] font-extrabold ${overallWinner === "a" ? "text-white" : "text-gray-400"}`}>{aWins} Poin</p>
            </div>
            <div className="flex items-center justify-center w-8 flex-shrink-0">
              <span className="text-[12px] text-gray-300 font-black italic">VS</span>
            </div>
            <div className={`flex-1 rounded-2xl py-3 px-3 text-center transition-all ${overallWinner === "b" ? "bg-gradient-to-r from-red-600 to-rose-500 shadow-md shadow-red-500/20" : "bg-white border border-gray-200"}`}>
              <p className={`text-[12px] font-extrabold ${overallWinner === "b" ? "text-white" : "text-gray-400"}`}>{bWins} Poin</p>
            </div>
          </div>
        </div>

        <div className="flex-shrink-0 px-5 pb-8 pt-4 border-t border-gray-100 grid grid-cols-2 gap-3 bg-white/90 backdrop-blur-md">
          {[{ r: a, side: "a" }, { r: b, side: "b" }].map(({ r, side }) => (
            <button key={r.id}
              className={`py-4 rounded-2xl text-[13px] font-extrabold tracking-wide transition-all active:scale-95 ${
                overallWinner === side
                  ? "bg-gray-900 text-white shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
                  : "bg-white text-gray-700 border-2 border-gray-200 hover:bg-gray-50"}`}
            >
              Pilih {r.name.split(",")[0]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── SORT SHEET ────────────────────────────────────────────────────────────
function SortSheet({ activeSort, onSelect, onClose }) {
  return (
    <div className="fixed inset-y-0 z-50 flex items-end justify-center" style={{ left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 390 }}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full bg-white rounded-t-[32px] pb-8"
        style={{ boxShadow: "0 -8px 32px rgba(0,0,0,0.15)" }}>
        <div className="flex justify-center pt-3 pb-2"><div className="w-12 h-1.5 bg-gray-200 rounded-full" /></div>
        <p className="text-[15px] font-extrabold text-gray-900 px-6 py-4 border-b border-gray-100">Urutkan berdasarkan</p>
        <div className="px-3 pt-2">
          {sortOptions.map((opt) => (
            <button key={opt} onClick={() => { onSelect(opt); onClose(); }}
              className={`w-full flex items-center justify-between px-4 py-4 mt-1 rounded-2xl text-[13.5px] transition-all active:scale-[0.98]
                ${activeSort === opt ? "text-red-700 font-extrabold bg-red-50/80 shadow-sm" : "text-gray-600 font-bold hover:bg-gray-50"}`}>
              {opt}{activeSort === opt && <Ic.Check />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── CART CONFLICT DIALOG ─────────────────────────────────────────────────
function CartConflictDialog({ conflict, onKeep, onSwitch }) {
  if (!conflict) return null;
  return (
    <div className="fixed inset-y-0 z-[60]" style={{ left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 390 }}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />
      <div className="absolute inset-0 flex items-center justify-center px-6">
        <div className="bg-white rounded-[32px] p-6 w-full shadow-[0_24px_64px_rgba(0,0,0,0.2)]">
          <div className="w-16 h-16 rounded-3xl bg-orange-50 border border-orange-100 flex items-center justify-center mx-auto mb-5 shadow-inner">
            <Ic.Warn />
          </div>

          <p className="text-[18px] font-black text-gray-900 text-center mb-2">Ganti Restoran?</p>
          <p className="text-[13px] text-gray-500 text-center leading-relaxed mb-6 font-medium">
            Keranjangmu masih isi menu dari <span className="font-extrabold text-gray-800">{conflict.fromRestoName}</span>.
            Kalau lanjut, pesanan lama akan otomatis <span className="text-red-500 font-bold">dihapus</span>.
          </p>

          <div className="flex flex-col gap-3">
            <button onClick={onSwitch}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-red-600 to-rose-500 text-white text-[13px] font-extrabold shadow-[0_8px_20px_rgba(220,38,38,0.25)] active:scale-95 transition-transform">
              Ganti ke {conflict.toRestoName.split(",")[0]}
            </button>
            <button onClick={onKeep}
              className="w-full py-3.5 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-[13px] font-bold transition-colors active:scale-95">
              Tetap di pesanan lama
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────
export default function SearchResults() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const textQuery = (searchParams.get("q") || "").trim();

  // STIKCY: SEMUA STATE LOGIC GAK DISENTUH
  const [liveRestaurants, setLiveRestaurants] = useState([]);
  const [liveMenus, setLiveMenus] = useState([]);
  const [activeFilters, setActiveFilters] = useState({ ongkir: true, menu: true, cepat: false });
  const [activeTab, setActiveTab] = useState("restoran");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [isAnalyzingImage, setIsAnalyzingImage] = useState(false);
  const [retrievedMenuIds, setRetrievedMenuIds] = useState([]);
  const [retrievedRestoIds, setRetrievedRestoIds] = useState([]);
  const [showEstimasi, setShowEstimasi] = useState(false);
  const [activeSort, setActiveSort] = useState("Paling relevan");
  const [showSortSheet, setShowSortSheet] = useState(false);
  const [showFilterSheet, setShowFilterSheet] = useState(false);
  const [compareList, setCompareList] = useState([]);
  const [showCompareSheet, setShowCompareSheet] = useState(false);

  const [cartItems, setCartItems] = useState({});
  const [conflict, setConflict] = useState(null);
  const [firestoreMenuReady, setFirestoreMenuReady] = useState(false);

  const [advFilter, setAdvFilter] = useState({
    sort: "Paling relevan", price: [0, 50000], rating: 0, category: "Semua", promoOnly: false, availOnly: false,
  });

  useEffect(() => {
    if (!textQuery) return;
    setSearchKeyword(textQuery);
    setIsAnalyzingImage(false);
    sessionStorage.removeItem("foodly_ai_image");
  }, [textQuery]);

  useEffect(() => { setSearchInput(searchKeyword || ""); }, [searchKeyword]);

  useEffect(() => {
    const restaurantsRef = collection(db, "restaurants");
    const unsubscribe = onSnapshot(restaurantsRef, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setLiveRestaurants(data);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const menusQuery = collectionGroup(db, "menus");
    const unsubscribe = onSnapshot(menusQuery, (snapshot) => {
        const data = snapshot.docs
          .map((doc) => {
            const raw = doc.data();
            return { id: doc.id, ...raw, restaurantId: raw.restaurantId || doc.ref.parent.parent?.id || "", menuId: raw.menuId || doc.id };
          })
          .filter((menu) => menu.isAvailable !== false);
        setLiveMenus(data);
        setFirestoreMenuReady(true);
      }, () => {
        setLiveMenus([]);
        setFirestoreMenuReady(true);
      }
    );
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setFirestoreMenuReady(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const toggleFilter = (id) => setActiveFilters((p) => ({ ...p, [id]: !p[id] }));
  const toggleCompare = (id) => {
    setCompareList((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 2) return prev;
      return [...prev, id];
    });
  };

  const handleManualSearch = () => {
    const q = String(searchInput || "").trim();
    setRetrievedMenuIds([]); setRetrievedRestoIds([]);
    sessionStorage.removeItem("foodly_ai_image");
    setIsAnalyzingImage(false);
    setSearchKeyword(q);
    if (q) router.replace(`/search-screens?q=${encodeURIComponent(q)}`);
    else router.replace("/search-screens");
  };

  const handleClearSearch = () => {
    setSearchInput(""); setSearchKeyword("");
    setRetrievedMenuIds([]); setRetrievedRestoIds([]);
    sessionStorage.removeItem("foodly_ai_image");
    setIsAnalyzingImage(false);
    router.replace("/search-screens");
  };

  const applyAdvFilter = (newState) => { setAdvFilter(newState); setActiveSort(newState.sort); };

  const advFilterActiveCount = [
    advFilter.sort !== "Paling relevan", advFilter.price[0] > 0 || advFilter.price[1] < 50000,
    advFilter.rating > 0, advFilter.category !== "Semua", advFilter.promoOnly, advFilter.availOnly,
  ].filter(Boolean).length;

  const activeFilterNames = filterChips.filter((f) => activeFilters[f.id]).map((f) => f.label.replace(/[🛵🍽️]/g, "").trim());

  const restaurantMap = useMemo(() => {
    const map = {}; liveRestaurants.forEach((r) => { map[r.id] = r; }); return map;
  }, [liveRestaurants]);

  const matchedMenus = useMemo(() => {
    const keyword = normalizeText(searchKeyword);
    if (!keyword) return [];
    if (retrievedMenuIds.length > 0) {
      const idSet = new Set(retrievedMenuIds);
      const retrieved = liveMenus.filter((menu) => idSet.has(menu.id) || idSet.has(menu.menuId));
      if (retrieved.length > 0) return retrieved;
    }
    return liveMenus.filter((menu) => {
      const searchable = [menu.foodName, menu.category, menu.toppings, menu.description].filter(Boolean).join(" ").toLowerCase();
      return searchable.includes(keyword);
    });
  }, [liveMenus, searchKeyword, retrievedMenuIds]);

  const displayMenuItems = useMemo(() => {
    return matchedMenus.map((menu) => {
      const restaurant = restaurantMap[menu.restaurantId] || {};
      return {
        id: menu.id, name: menu.foodName || "Menu", price: Number(menu.price || 0).toLocaleString("id-ID"), priceNum: Number(menu.price || 0),
        ongkir: restaurant.deliveryFee || "N/A", etaLabel: parseDeliveryTimeLabel(restaurant.deliveryTime), resto: restaurant.hotelName || "Restaurant",
        restoRating: parseFloat(restaurant.rating || "0"), restoRatingCount: restaurant.ratingCount || "0+", sold: menu.sold || "0",
        isPopular: !!menu.popular, status: menu.isAvailable ? "tersedia" : "habis", hasPromo: false, promoLabel: null, img: menu.imageUrl || restaurant.pic1 || "",
      };
    });
  }, [matchedMenus, restaurantMap]);

  const displayRestaurants = useMemo(() => {
    const grouped = {};
    matchedMenus.forEach((menu) => {
      const rid = menu.restaurantId; if (!rid) return;
      if (!grouped[rid]) grouped[rid] = []; grouped[rid].push(menu);
    });
    return Object.entries(grouped).map(([restaurantId, menus]) => {
      const restaurant = restaurantMap[restaurantId] || {}; const firstMenu = menus[0] || {};
      return {
        id: restaurantId, name: restaurant.hotelName || "Restaurant", rating: parseFloat(restaurant.rating || "0").toFixed(1), ratingCount: restaurant.ratingCount || "0+",
        category: restaurant.category || [...new Set(menus.map((m) => m.category).filter(Boolean))].join(", "),
        ongkir: restaurant.deliveryFee || "N/A", ongkirNum: parseDeliveryFeeNum(restaurant.deliveryFee), ongkirOriginal: null,
        etaLabel: parseDeliveryTimeLabel(restaurant.deliveryTime), etaMin: parseDeliveryTimeMin(restaurant.deliveryTime),
        promo: { type: "discount", label: "Sesuai pencarian", sub: "Menu tersedia", endTime: null }, promoDiscount: 0, ongkirDiscount: 0,
        smartScore: { nilai: 0, kecepatan: 0, popularitas: 0 }, reasonBadge: { label: "Menu sesuai", color: "green" },
        explanation: `Restoran ini menyediakan ${searchKeyword}`, explanationCepat: `Restoran ini menyediakan ${searchKeyword}`, explanationHemat: `Restoran ini menyediakan ${searchKeyword}`,
        menuMatch: { name: firstMenu.foodName || "Menu", priceNum: Number(firstMenu.price || 0), price: Number(firstMenu.price || 0).toLocaleString("id-ID"), status: firstMenu.isAvailable ? "tersedia" : "habis", alternatif: null },
        menus: menus.map((m) => ({ name: m.foodName || "Menu", price: Number(m.price || 0), status: m.isAvailable ? "tersedia" : "habis", isPopular: !!m.popular, sold: m.sold || "0", img: m.imageUrl || restaurant.pic1 || "" })),
        breakdown: { menu: "0", ongkir: "0", promo: "0", total: "0" }, thumbnail: restaurant.pic1 || firstMenu.imageUrl || "",
      };
    });
  }, [matchedMenus, restaurantMap, searchKeyword]);

  // AI VISION LOGIC (100% UNTOUCHED)
  useEffect(() => {
    if (textQuery) return;
    const savedImage = sessionStorage.getItem("foodly_ai_image");
    if (!savedImage) return;
    if (liveMenus.length === 0 && !firestoreMenuReady) return;

    const match = savedImage.match(/^data:(.*?);base64,(.*)$/);
    if (!match) return;

    const mimeType = match[1];
    const base64 = match[2];

    const analyzeImage = async () => {
      try {
        setIsAnalyzingImage(true);
        const firestoreLabels = [];
        const menuCandidates = [];

        liveMenus.forEach((menu) => {
          if (menu.foodName) firestoreLabels.push(String(menu.foodName).toLowerCase());
          if (menu.category) firestoreLabels.push(String(menu.category).toLowerCase());
          menuCandidates.push({
            id: menu.id || menu.menuId || "", foodName: menu.foodName || "", category: menu.category || "",
            description: menu.description || "", restaurantId: menu.restaurantId || "", imageUrl: menu.imageUrl || "",
          });
        });

        const uniqueLabels = [...new Set(firestoreLabels)];

        const res = await fetch("/api/analyze-food", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ base64, mimeType, firestoreLabels: uniqueLabels, menuCandidates }),
        });
        const data = await res.json();

        if (res.ok && data?.food_name) {
          setSearchKeyword(String(data.food_name).trim());
          setSearchInput(String(data.food_name).trim());
          if (Array.isArray(data.retrieved_menu_ids) && data.retrieved_menu_ids.length > 0) setRetrievedMenuIds(data.retrieved_menu_ids);
          else setRetrievedMenuIds([]);
          if (Array.isArray(data.retrieved_restaurant_ids) && data.retrieved_restaurant_ids.length > 0) setRetrievedRestoIds(data.retrieved_restaurant_ids);
          else setRetrievedRestoIds([]);
        } else {
          setRetrievedMenuIds([]); setRetrievedRestoIds([]);
        }
      } catch (error) {
        setRetrievedMenuIds([]); setRetrievedRestoIds([]);
      } finally {
        setIsAnalyzingImage(false); sessionStorage.removeItem("foodly_ai_image");
      }
    };
    analyzeImage();
  }, [liveMenus, textQuery, firestoreMenuReady]);

  const currentCartRestoId = Object.keys(cartItems).length > 0 ? Number(Object.keys(cartItems)[0]) : null;
  const currentCartRestoName = currentCartRestoId !== null ? cartItems[currentCartRestoId]?.restoName : null;

  const handleCartChange = (restoId, restoName, menuName, qty, price) => {
    setCartItems(prev => {
      const next = { ...prev };
      if (!next[restoId]) next[restoId] = { restoName, items: {} };
      if (qty === 0) {
        delete next[restoId].items[menuName];
        if (Object.keys(next[restoId].items).length === 0) delete next[restoId];
      } else next[restoId] = { restoName, items: { ...(next[restoId]?.items || {}), [menuName]: { qty, price } } };
      return next;
    });
  };

  const handleConflict = (toRestoId, toRestoName, menuName, qty, price) => {
    setConflict({ fromRestoId: currentCartRestoId, fromRestoName: currentCartRestoName, toRestoId, toRestoName, menuName, qty, price });
  };

  const handleConflictKeep = () => setConflict(null);
  const handleConflictSwitch = () => {
    if (!conflict) return;
    setCartItems({ [conflict.toRestoId]: { restoName: conflict.toRestoName, items: { [conflict.menuName]: { qty: conflict.qty, price: conflict.price } } } });
    setConflict(null);
  };

  const cartTotal = Object.values(cartItems).reduce((sum, resto) => sum + Object.values(resto.items).reduce((s, item) => s + item.qty * item.price, 0), 0);
  const cartCount = Object.values(cartItems).reduce((sum, resto) => sum + Object.values(resto.items).reduce((s, item) => s + item.qty, 0), 0);
  const cartRestoName = Object.values(cartItems)[0]?.restoName || "";

  return (
    <div className="relative bg-[#F8FAFC] min-h-screen selection:bg-red-200"
      style={{ maxWidth: 390, margin: "0 auto", fontFamily: "'DM Sans', 'Nunito', sans-serif" }}>

      {/* ── STICKY HEADER (GLASSMORPHISM) ── */}
      <div className="sticky top-0 z-20 px-4 pt-3 pb-3 backdrop-blur-xl bg-white/85 border-b border-gray-100/50 shadow-[0_4px_30px_rgba(0,0,0,0.03)] supports-[backdrop-filter]:bg-white/60 transition-all">
        <div className="flex items-center gap-3 mb-3">
          <button
            onClick={() => router.push("/home-screens/home")}
            className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-2xl text-gray-700 bg-white border border-gray-100 shadow-sm transition-all hover:bg-gray-50 active:scale-95"
          >
            <Ic.Back />
          </button>
          
          {/* SEARCH BAR W/ AI VISION GLOW STATE */}
          <div className={`flex-1 flex items-center gap-2 rounded-2xl px-4 py-3 border transition-all duration-300 relative overflow-hidden group
            ${isAnalyzingImage 
              ? "border-red-400 bg-red-50/30 shadow-[0_0_15px_rgba(220,38,38,0.2)] ring-4 ring-red-500/10" 
              : "bg-white border-gray-100 shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)] focus-within:border-gray-300 focus-within:shadow-md"}`}>
            
            {/* Animated scanning bar effect */}
            {isAnalyzingImage && <div className="absolute top-0 bottom-0 w-1 bg-red-500 shadow-[0_0_8px_#EF4444] animate-[scan_1.5s_ease-in-out_infinite_alternate] left-0" />}
            
            {isAnalyzingImage ? <div className="animate-pulse"><Ic.ScanAI /></div> : <Ic.Search c="#9CA3AF" />}
            
            <input
              type="text"
              value={isAnalyzingImage ? "Menganalisis gambar..." : searchInput}
              onChange={(e) => { if (!isAnalyzingImage) setSearchInput(e.target.value); }}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); handleManualSearch(); } }}
              placeholder="Cari menu atau restoran..."
              className={`text-[13.5px] font-bold flex-1 bg-transparent outline-none placeholder:font-medium transition-colors
                ${isAnalyzingImage ? "text-red-600 animate-pulse" : "text-gray-800 placeholder:text-gray-400"}`}
              disabled={isAnalyzingImage}
            />
            {searchInput && !isAnalyzingImage && (
              <button onClick={handleClearSearch} className="text-gray-400 hover:text-gray-600 bg-gray-100 rounded-full p-1 transition-colors" type="button">
                <Ic.X />
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
          <button
            onClick={() => setShowFilterSheet(true)}
            className={`flex-shrink-0 flex items-center gap-1.5 rounded-xl px-3 py-2 text-[11.5px] font-extrabold transition-all active:scale-95 shadow-sm
              ${advFilterActiveCount > 0 ? "bg-gray-900 text-white border-2 border-gray-900" : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"}`}
          >
            <Ic.Filter />
            <span>Filter</span>
            {advFilterActiveCount > 0 && (
              <span className="bg-red-600 text-white text-[9px] font-black rounded-full w-4 h-4 flex items-center justify-center">
                {advFilterActiveCount}
              </span>
            )}
          </button>

          {filterChips.map((f) => (
            <button key={f.id} onClick={() => toggleFilter(f.id)}
              className={`flex-shrink-0 flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[11.5px] font-bold transition-all active:scale-95 shadow-sm
                ${activeFilters[f.id] ? "bg-red-50 border-2 border-red-500 text-red-700" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`}
            >
              {f.label}
              {activeFilters[f.id] && <span className="ml-0.5 opacity-80 bg-red-200/50 rounded-full p-0.5"><Ic.X /></span>}
            </button>
          ))}
        </div>

        <div className="flex mt-3 bg-gray-100/80 rounded-[14px] p-1 border border-gray-200/50">
          {[{ key: "restoran", label: "Restoran", icon: <Ic.Store c={activeTab === "restoran" ? "#111827" : "#9CA3AF"} /> }, 
            { key: "menu", label: "Menu Makanan", icon: <Ic.MenuBook c={activeTab === "menu" ? "#111827" : "#9CA3AF"} /> }].map((t) => (
            <button key={t.key} onClick={() => setActiveTab(t.key)}
              className={`flex-1 flex justify-center items-center gap-1.5 text-[12px] font-bold py-2 rounded-[10px] transition-all duration-300
                ${activeTab === t.key ? "bg-white text-gray-900 shadow-sm ring-1 ring-black/5" : "text-gray-500 hover:text-gray-700 hover:bg-gray-200/50"}`}>
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── CONTENT ── */}
      <div className="px-4 pt-4 pb-40 flex flex-col gap-4">
        
        {/* Modern Status Info Bar */}
        <div className="bg-white rounded-2xl px-4 py-3 flex flex-wrap items-center gap-x-4 gap-y-2 shadow-sm border border-gray-100">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[10.5px] text-gray-400 font-medium tracking-wide">MODE <span className="text-gray-800 font-black ml-1">{activeTab === "restoran" ? "RESTORAN" : "MENU"}</span></span>
          </div>
          {activeFilterNames.length > 0 && (
            <span className="text-[10.5px] text-gray-400 font-medium">FILTER <span className="text-red-600 font-black ml-1">{activeFilterNames.join(", ").toUpperCase()}</span></span>
          )}
          <span className="text-[10.5px] text-gray-400 font-medium">SORT <span className="text-gray-800 font-black ml-1">{activeSort.toUpperCase()}</span></span>
        </div>

        <div className="flex items-start justify-between gap-3 mt-1 mb-1">
          <div className="flex-1 min-w-0">
            <h2 className="text-[16px] font-black text-gray-900 leading-tight">
              {activeTab === "restoran"
                ? <>{displayRestaurants.length} tempat buat <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-rose-500">"{searchKeyword}"</span></>
                : <>{displayMenuItems.length} pilihan <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-rose-500">"{searchKeyword}"</span></>}
            </h2>
            <p className="text-[12px] text-gray-500 mt-1 font-medium">
              {activeTab === "restoran" ? "Diurutkan dari yang paling proper buat lo." : "Menu paling gacor di sekitarmu."}
            </p>
          </div>

          {activeTab === "restoran" && (
            <button onClick={() => setShowEstimasi((v) => !v)}
              className={`flex-shrink-0 flex flex-col items-end gap-1 rounded-2xl px-3 py-2 border-2 transition-all duration-300 shadow-sm active:scale-95
                ${showEstimasi ? "bg-gray-900 border-gray-900" : "bg-white border-gray-200 hover:border-gray-300"}`}>
              <div className="flex items-center gap-2">
                <Ic.Wallet c={showEstimasi ? "white" : "#4B5563"} />
                <span className={`text-[11px] font-extrabold ${showEstimasi ? "text-white" : "text-gray-700"}`}>Cek Total</span>
                <div className="w-8 h-4 rounded-full flex items-center px-0.5 transition-colors"
                  style={{ background: showEstimasi ? "rgba(255,255,255,0.2)" : "#E5E7EB", justifyContent: showEstimasi ? "flex-end" : "flex-start" }}>
                  <div className={`w-3 h-3 rounded-full shadow-sm transition-transform ${showEstimasi ? "bg-white" : "bg-white"}`} />
                </div>
              </div>
            </button>
          )}
        </div>

        {activeTab === "restoran" && displayRestaurants.map((r) => (
          <RestaurantCard key={r.id} r={r} showEstimasi={showEstimasi}
            activeFilters={activeFilters} compareList={compareList}
            onToggleCompare={toggleCompare} onCartChange={handleCartChange}
            cartData={cartItems[r.id]?.items || {}} currentCartRestoId={currentCartRestoId} onConflict={handleConflict}
          />
        ))}

        {activeTab === "menu" && displayMenuItems.map((item, i) => (
          <MenuTabCard key={i} item={item} />
        ))}
      </div>

      {showFilterSheet && <FilterSheet state={advFilter} onApply={applyAdvFilter} onClose={() => setShowFilterSheet(false)} />}
      {showSortSheet && <SortSheet activeSort={activeSort} onSelect={setActiveSort} onClose={() => setShowSortSheet(false)} />}
      {showCompareSheet && compareList.length === 2 && <CompareSheet ids={compareList} onClose={() => setShowCompareSheet(false)} />}

      <CartConflictDialog conflict={conflict} onKeep={handleConflictKeep} onSwitch={handleConflictSwitch} />

      {/* ── STICKY BOTTOM BARS ── */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full px-4 pb-5 pt-4 z-40 pointer-events-none flex flex-col gap-3" style={{ maxWidth: 390 }}>
        
        {/* Soft bottom gradient to fade list behind floating bars */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#F8FAFC] via-[#F8FAFC]/90 to-transparent -z-10" />

        {compareList.length > 0 && (
          <div className="flex items-center justify-between bg-white rounded-2xl px-4 py-3.5 border-2 border-red-500 pointer-events-auto shadow-[0_8px_30px_rgba(220,38,38,0.2)] animate-[slideUp_0.3s_ease-out]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center">
                <Ic.Scale />
              </div>
              <div>
                <p className="text-[12px] font-black text-gray-900 leading-tight">Mode Banding</p>
                <p className="text-[10px] font-bold text-gray-500 mt-0.5">{compareList.length === 1 ? "Pilih 1 lagi bro" : "2/2 Terpilih"}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setCompareList([])} className="text-gray-400 font-bold text-[11px] px-2 hover:text-gray-600 transition-colors">Batal</button>
              {compareList.length === 2 && (
                <button onClick={() => setShowCompareSheet(true)} className="bg-gradient-to-r from-red-600 to-rose-500 text-white text-[12px] font-extrabold rounded-xl px-4 py-2 shadow-md active:scale-95 transition-transform">
                  Duelin!
                </button>
              )}
            </div>
          </div>
        )}

        {cartCount > 0 && (
          <div className="flex items-center justify-between bg-gray-900 rounded-[24px] p-2 pr-4 pointer-events-auto shadow-[0_16px_40px_rgba(0,0,0,0.3)] animate-[slideUp_0.3s_ease-out] border border-gray-800">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gray-800 rounded-[18px] flex flex-col items-center justify-center border border-gray-700 relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-0.5 bg-red-500" />
                <span className="text-white text-[16px] font-black leading-none">{cartCount}</span>
                <span className="text-gray-400 text-[8px] font-bold uppercase tracking-widest mt-1">Item</span>
              </div>
              <div className="py-1">
                <p className="text-gray-400 text-[10px] font-bold tracking-wide uppercase mb-0.5">Order dari</p>
                <p className="text-white text-[12.5px] font-extrabold leading-tight line-clamp-1">{cartRestoName}</p>
              </div>
            </div>
            <div className="flex items-center gap-3.5">
              <div className="text-right">
                <p className="text-gray-400 text-[9px] font-bold uppercase tracking-wider mb-0.5">Total</p>
                <span className="text-white font-black text-[15px]">{fmt(cartTotal)}</span>
              </div>
              <button className="w-12 h-12 bg-gradient-to-tr from-red-600 to-rose-500 rounded-[18px] flex items-center justify-center shadow-lg active:scale-90 transition-transform">
                <Ic.Cart />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Global styles for animations */}
      <style>{`
        @keyframes scan {
          0% { transform: translateX(0); }
          100% { transform: translateX(330px); } /* Adjust based on max-width */
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}