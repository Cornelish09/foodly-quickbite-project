import type { NextPage } from "next";
import Image from "next/image";
import { useState } from "react";

export type FeaturedHotelType = {
  className?: string;
  rating?: string;
  deliveryFee?: string;
  hotelLocation?: string;
  deliveryTime?: string;
  hotelName?: string;
  pic?: string | boolean;
};

const PLACEHOLDER = "/pic@2x.png";

const FeaturedHotel: NextPage<FeaturedHotelType> = ({
  className = "",
  pic,
  rating = "4.2",
  deliveryFee = "Free delivery",
  hotelLocation = "Surabaya",
  deliveryTime = "32 min",
  hotelName = "Restaurant",
}) => {
  const [imgError, setImgError] = useState(false);
  const imgSrc =
    !imgError && typeof pic === "string" && pic.trim() !== ""
      ? pic.trim()
      : PLACEHOLDER;

  return (
    <div className={`flex flex-col items-start gap-2.5 shrink-0 text-left font-['Red_Hat_Text'] ${className}`} style={{ width: 200 }}>

      {/* ─── Photo ─── */}
      <div className="relative w-full rounded-2xl overflow-hidden shadow-sm" style={{ height: 130 }}>
        <Image
          fill
          sizes="200px"
          className="object-cover"
          loading="lazy"
          alt={hotelName}
          src={imgSrc}
          onError={() => setImgError(true)}
        />
      </div>

      {/* ─── Info ─── */}
      <div className="w-full flex flex-col gap-1.5 px-0.5">
        <p className="text-[13.5px] font-bold text-gray-900 leading-tight tracking-[-0.1px] line-clamp-1">
          {hotelName}
        </p>
        <p className="text-[11px] font-medium text-gray-400 leading-none line-clamp-1">
          {hotelLocation}
        </p>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className="flex items-center gap-0.5 bg-red-600 text-white rounded-md px-1.5 py-0.5">
            <Image src="/star.svg" alt="" width={10} height={10} />
            <span className="text-[11px] font-bold leading-none">{rating}</span>
          </span>
          <span className="w-[3px] h-[3px] rounded-full bg-gray-300" />
          <span className="flex items-center gap-0.5 text-gray-500">
            <Image src="/clock-21.svg" alt="" width={11} height={11} />
            <span className="text-[11px] font-semibold">{deliveryTime}</span>
          </span>
          <span className="w-[3px] h-[3px] rounded-full bg-gray-300" />
          <span className="flex items-center gap-0.5 text-gray-500">
            <Image src="/bike.svg" alt="" width={11} height={11} />
            <span className="text-[11px] font-semibold">{deliveryFee}</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default FeaturedHotel;