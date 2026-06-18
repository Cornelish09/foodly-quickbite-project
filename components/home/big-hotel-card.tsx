"use client";
import type { NextPage } from "next";
import { useState, useMemo, type CSSProperties } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export type BigHotelCardType = {
  className?: string;
  rating?: string;
  deliveryFee?: string;
  cuisines?: string;
  time?: string;
  hotelName?: string;
  frame1292?: string;
  pic?: string | null | boolean;
  ratingBadgeBorder?: CSSProperties["border"];
};

const PLACEHOLDER = "/pic@2x.png";

const BigHotelCard: NextPage<BigHotelCardType> = ({
  className = "",
  pic,
  rating = "4.2",
  deliveryFee = "Free",
  cuisines = "Food",
  time = "32 min",
  hotelName = "Restaurant",
  frame1292,
  ratingBadgeBorder,
}) => {
  const router = useRouter();
  const [imgError, setImgError] = useState(false);

  const imgSrc = useMemo(() => {
    if (!imgError) {
      if (typeof pic === "string" && pic.trim()) return pic.trim();
      if (typeof frame1292 === "string" && frame1292.trim()) return frame1292.trim();
    }
    return PLACEHOLDER;
  }, [pic, frame1292, imgError]);

  const ratingBadgeStyle: CSSProperties = useMemo(
    () => ({ border: ratingBadgeBorder }),
    [ratingBadgeBorder]
  );

  return (
    <div
      onClick={() => router.push("/home-screens/single-restaurant")}
      className={`cursor-pointer active:scale-[0.98] transition-transform duration-150 font-['Red_Hat_Text'] ${className}`}
    >
      <div className="flex flex-col items-start gap-3 text-left w-full">

        {/* ─── Image ─── */}
        <div className="relative w-full rounded-2xl overflow-hidden shadow-sm" style={{ height: 180 }}>
          <Image
            fill
            sizes="(max-width: 768px) 100vw, 328px"
            className="object-cover"
            alt={hotelName}
            src={imgSrc}
            onError={() => setImgError(true)}
          />
        </div>

        {/* ─── Info ─── */}
        <div className="flex flex-col gap-2 w-full px-0.5">
          {/* Name */}
          <p className="text-[15px] font-bold text-gray-900 leading-tight tracking-[-0.1px] line-clamp-1">
            {hotelName}
          </p>

          {/* Cuisine */}
          <p className="text-[12px] font-medium text-gray-400 leading-none line-clamp-1">
            {cuisines}
          </p>

          {/* Badges */}
          <div className="flex items-center gap-2 mt-0.5">
            {/* Rating */}
            <span
              className="flex items-center gap-1 bg-red-600 text-white rounded-lg px-2 py-1"
              style={ratingBadgeStyle}
            >
              <Image src="/star.svg" alt="" width={11} height={11} />
              <span className="text-[11.5px] font-bold leading-none">{rating}</span>
            </span>

            <span className="w-[3px] h-[3px] rounded-full bg-gray-300" />

            {/* Time */}
            <span className="flex items-center gap-1 text-gray-500">
              <Image src="/clock-21.svg" alt="" width={13} height={13} loading="lazy" />
              <span className="text-[12px] font-semibold">{time}</span>
            </span>

            <span className="w-[3px] h-[3px] rounded-full bg-gray-300" />

            {/* Delivery fee */}
            <span className="flex items-center gap-1 text-gray-500">
              <Image src="/bike.svg" alt="" width={13} height={13} loading="lazy" />
              <span className="text-[12px] font-semibold">{deliveryFee}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BigHotelCard;