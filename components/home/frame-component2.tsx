"use client";

import React, { useState, useEffect } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../lib/firebase";

export default function FrameComponent2() {
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "categories"), (snap) => {
      setCategories(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  return (
    <section className="px-4 py-4 w-full font-['Red_Hat_Text']">
      {/* Title — same style as TitleLink used elsewhere */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[17px] font-black text-gray-900 tracking-[-0.2px]">Categories</h2>
        <button className="text-[13px] font-bold text-red-600">See all</button>
      </div>

      <div className="flex gap-3.5 overflow-x-auto no-scrollbar pb-1">
        {categories.length > 0 ? (
          categories.map((cat) => (
            <div
              key={cat.id}
              className="shrink-0 flex flex-col items-center gap-2 cursor-pointer active:scale-95 transition-transform"
            >
              <div className="w-[68px] h-[68px] bg-gray-50 rounded-[20px] border border-gray-100 flex items-center justify-center overflow-hidden shadow-sm">
                {cat.imageUrl ? (
                  <img src={cat.imageUrl} alt={cat.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse" />
                )}
              </div>
              <span className="text-[11.5px] font-semibold text-gray-600 text-center leading-tight max-w-[68px] line-clamp-1">
                {cat.name}
              </span>
            </div>
          ))
        ) : (
          [1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="shrink-0 flex flex-col items-center gap-2">
              <div className="w-[68px] h-[68px] bg-gray-100 rounded-[20px] animate-pulse" />
              <div className="w-12 h-3 bg-gray-100 rounded animate-pulse" />
            </div>
          ))
        )}
      </div>
    </section>
  );
}