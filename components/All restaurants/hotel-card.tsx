"use client";
import type { NextPage } from "next";
import { type CSSProperties } from "react";
import Image from "next/image";

export type HotelCardType = {
  className?: string;
  rating?: string;
  deliveryFee?: string;
  deliveryTime?: string;
  hotelLocation?: string;
  hotelName?: string;
  type?: CSSProperties["type"];
  pic1?: string; 
  onFrameContainerClick?: () => void;
};

const HotelCard: NextPage<HotelCardType> = ({
  className = "",
  rating = "4.6",
  deliveryFee = "$3.0",
  deliveryTime = "21 min",
  hotelLocation = "Summer house",
  hotelName = "Ocean Bistro",
  pic1 = "", 
  onFrameContainerClick,
}) => {
  return (
    <div
      className={`w-full flex flex-col items-start cursor-pointer font-['Red_Hat_Text'] ${className}`}
      onClick={onFrameContainerClick}
    >
      <div className="w-full h-[160px] relative rounded-xl bg-[#e8e8e8] overflow-hidden flex-shrink-0">

        {pic1 ? (
          <img src={pic1} alt={hotelName} className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="18" height="18" rx="2" stroke="#bbb" strokeWidth="1.5"/>
              <path d="M12 8v8M8 12h8" stroke="#bbb" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
        )}

        <div className="absolute top-2 right-2 z-10 w-6 h-6 flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="absolute bottom-0 left-0 right-0 bg-[rgba(0,0,0,0.50)] px-2.5 py-2 flex items-center justify-between">
          <div className="flex flex-col gap-[3px]">
            <div className="flex items-center gap-1">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="2"/>
                <path d="M12 7v5l3 3" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <span className="text-white text-[10px] font-medium leading-none">{deliveryTime}</span>
            </div>
            <div className="flex items-center gap-1">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
                <rect x="9" y="11" width="14" height="10" rx="2" stroke="white" strokeWidth="1.8"/>
                <path d="M9 17h14" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
                <circle cx="12" cy="17" r="1.5" fill="white"/>
                <circle cx="20" cy="17" r="1.5" fill="white"/>
              </svg>
              <span className="text-white text-[10px] font-medium leading-none">{deliveryFee}</span>
            </div>
          </div>

          <div className="flex items-center gap-[3px] bg-[#e53935] rounded-[5px] py-[3px] px-[7px]">
            <svg width="9" height="9" viewBox="0 0 24 24" fill="#FFC107">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <span className="text-white text-[10px] font-bold leading-none">{rating}</span>
          </div>
        </div>
      </div>

      <div className="w-full pt-[7px] pb-[2px] flex flex-col gap-[2px]">
        <p className="text-[13px] text-[#1a1a1a] font-semibold tracking-[0.1px] leading-[135%] line-clamp-2 m-0 p-0">
          {hotelName}
        </p>
        <p className="text-[11px] text-[#868686] font-medium m-0 p-0 truncate">
          {hotelLocation}
        </p>
      </div>
    </div>
  );
};

export default HotelCard;