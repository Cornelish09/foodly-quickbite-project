"use client";

import type { NextPage } from "next";
import { useCallback } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

// ─── Indicator ────────────────────────────────────────────────────────────────

function Indicator({ activeSlide }: { activeSlide: number }) {
  return (
    <div className="flex items-center gap-2">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className={`rounded-full transition-all duration-300 ${
            i === activeSlide
              ? "w-6 h-2 bg-[#e52421]"
              : "w-2 h-2 bg-[#d4d4d4]"
          }`}
        />
      ))}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const Onboarding3: NextPage = () => {
  const router = useRouter();

  const onGetStarted = useCallback(() => {
    router.push("/authorization/sign-in");
  }, [router]);

  return (
    <main className="relative min-h-screen w-full max-w-[390px] mx-auto bg-white flex flex-col items-center justify-between px-6 pt-16 pb-12 overflow-hidden">

      {/* Content area */}
      <div className="flex-1 flex flex-col items-center justify-center gap-10 w-full">

        {/* Foto */}
        <div className="w-[220px] h-[220px] rounded-full overflow-hidden shadow-md bg-gray-100 shrink-0">
          <Image
            src="/pic4@2x.png"
            alt="Get started"
            width={220}
            height={220}
            className="w-full h-full object-cover"
            priority
          />
        </div>

        {/* Teks konten */}
        <div className="flex flex-col items-center gap-3 text-center px-2">
          <h1 className="text-[26px] font-extrabold leading-[1.3] tracking-[-0.02em] text-[#1a1a1a] font-['Red_Hat_Text'] max-w-[280px]">
            Order food you love, delivered fast
          </h1>
          <p className="text-[15px] font-medium leading-[1.6] text-[#7a7a7a] font-['Red_Hat_Text'] max-w-[280px]">
            Get fresh &amp; healthy meals whenever and wherever
          </p>
        </div>

        {/* Indicator dots — slide 3 aktif */}
        <Indicator activeSlide={3} />
      </div>

      {/* Tombol GET STARTED — full width, merah */}
      <div className="w-full mt-10">
        <button
          onClick={onGetStarted}
          className="
            w-full h-[52px]
            bg-[#e52421]
            rounded-xl
            flex items-center justify-center
            text-white text-[14px] font-semibold tracking-[0.08em] uppercase
            font-['Red_Hat_Text']
            active:opacity-80 transition-opacity
          "
        >
          Get Started
        </button>
      </div>
    </main>
  );
};

export default Onboarding3;