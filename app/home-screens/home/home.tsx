"use client";

import React, { useState, useEffect } from "react";
import type { NextPage } from "next";
import { collection, onSnapshot, query, orderBy, limit } from "firebase/firestore";
import { db } from "../../../lib/firebase";

import FrameComponent from "../../../components/home/frame-component";
import OfferCard from "../../../components/home/offer-card";
import FrameComponent1 from "../../../components/home/frame-component1";
import FrameComponent2 from "../../../components/home/frame-component2";
import FrameComponent3 from "../../../components/home/frame-component3";
import BigHotelCard from "../../../components/home/big-hotel-card";
import Navbar from "../../../components/shared/navbar";

// ── Helper: field mapping yang konsisten dengan importFoodlyXlsxToFirestore.cjs ──
// Admin simpan: name, rating, deliveryTimeMin, deliveryFee, cuisineTypes, mainCategory, imageUrl
function mapResto(doc: any) {
  const data = doc.data ? doc.data() : doc; // support both snapshot & plain object
  const id = doc.id ?? data.restaurantId;

  const name         = data.name?.trim() || "Unknown";
  const rating       = typeof data.rating === "number"
                        ? data.rating.toFixed(1)
                        : String(data.rating || "0.0");
  const deliveryTime = data.deliveryTimeMin
                        ? `${data.deliveryTimeMin} min`
                        : data.deliveryTime || "0 min";
  const deliveryFee  = data.deliveryFee === 0 || data.deliveryFee === "0"
                        ? "Free"
                        : data.deliveryFee
                          ? `Rp ${Number(data.deliveryFee).toLocaleString("id-ID")}`
                          : "Free";
  const cuisines     = Array.isArray(data.cuisineTypes) && data.cuisineTypes.length > 0
                        ? data.cuisineTypes.join(", ")
                        : data.mainCategory?.trim() || "Food";
  // ✅ .trim() supaya string kosong / spasi gak lolos ke src
  const pic          = data.imageUrl?.trim() || null;

  return { id, name, rating, deliveryTime, deliveryFee, cuisines, pic };
}

const Home: NextPage = () => {
  const [nearYouRestos, setNearYouRestos] = useState<any[]>([]);

  useEffect(() => {
    // ✅ orderBy rating biar yang bagus muncul duluan, limit 10
    const q = query(
      collection(db, "restaurants"),
      orderBy("rating", "desc"),
      limit(10)
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setNearYouRestos(snapshot.docs.map(mapResto));
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="flex justify-center bg-colors-grey-grey-50 h-screen overflow-hidden font-['DM_Sans',sans-serif]">
      <div className="relative w-full max-w-[390px] h-full flex flex-col leading-[normal] tracking-[normal]">

        {/* ══ STICKY TOP ══ */}
        <div className="flex-shrink-0 bg-white z-20 shadow-sm">
          <FrameComponent />
          <section className="w-full px-4 pb-3">
            <div className="[&>*]:w-full [&>*]:max-w-none">
              <OfferCard property1="Variant4" />
            </div>
          </section>
        </div>

        {/* ══ SCROLLABLE CONTENT ══ */}
        <div className="flex-1 overflow-y-auto bg-colors-grey-grey-50 pb-24 no-scrollbar">

          {/* Featured Restaurants */}
          <FrameComponent1 />

          {/* Categories */}
          <FrameComponent2 />

          {/* Near you title */}
          <FrameComponent3 />

          {/* ══ DAFTAR RESTORAN REAL-TIME (Near You) ══ */}
          <div className="flex flex-col gap-4 px-4 pb-8">
            {nearYouRestos.length > 0 ? (
              nearYouRestos.map((resto) => (
                <BigHotelCard
                  key={resto.id}
                  pic={resto.pic}               // null kalau kosong — BigHotelCard handle sendiri
                  rating={resto.rating}
                  deliveryFee={resto.deliveryFee}
                  cuisines={resto.cuisines}
                  time={resto.deliveryTime}
                  hotelName={resto.name}
                  frame1292="/Frame-12921.svg"
                />
              ))
            ) : (
              <div className="py-10 text-center text-sm text-gray-400">
                Lagi nyari resto di Surabaya buat lo...
              </div>
            )}
          </div>
        </div>

        {/* ══ STICKY BOTTOM NAV GLOBAL ══ */}
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] z-[9999] bg-white">
          <Navbar activeTab="home" />
        </div>

      </div>
    </div>
  );
};

export default Home;