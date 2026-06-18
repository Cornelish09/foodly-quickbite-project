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

  /** Variant props */
  type?: CSSProperties["type"];

  /** Action props */
  onFrameContainerClick?: () => void;
};

const getHotelPicContainerStyle = (styleKey: string) => {
  switch (styleKey) {
    case "Type3":
      return "[&]:h-48";
  }
};
const getDescriptionContainerStyle = (styleKey: string) => {
  switch (styleKey) {
    case "Type3":
      return "[&]:top-[unset] [&]:left-[0px] [&]:rounded-t-none [&]:rounded-b-lg [&]:w-[156px] [&]:bottom-[0px]";
  }
};
const getRatingContainerStyle = (styleKey: string) => {
  switch (styleKey) {
    case "Type3":
      return "[&]:left-[98px] [&]:rounded-md";
  }
};
const getImagePlusIconStyle = (styleKey: string) => {
  switch (styleKey) {
    case "Type3":
      return "[&]:top-[calc(50%_-_32px)]";
  }
};
const getOceanBistroTextStyle = (styleKey: string) => {
  switch (styleKey) {
    case "Type3":
      return "[&]:font-medium";
  }
};

const HotelCard: NextPage<HotelCardType> = ({
  className = "",
  type = "Long",
  rating = "4.6",
  deliveryFee = "$3.0",
  deliveryTime = "21 min",
  hotelLocation = "Summer house",
  hotelName = "Ocean Bistro",
  onFrameContainerClick,
}) => {
  const variantKey = `${type}`;

  return (
    <div
      className={`flex flex-col items-start gap-3 text-left text-xs text-grey-white font-['Red_Hat_Text'] ${className}`}
      onClick={onFrameContainerClick}
    >
      <div
        className={`w-[156px] h-[280px] relative rounded-lg bg-grey-grey-300 ${getHotelPicContainerStyle(variantKey)}`}
      >
        <Image
          className="cursor-pointer [border:none] p-0 bg-[transparent] absolute top-[12px] left-[116px] w-6 h-6"
          width={24}
          height={24}
          sizes="100vw"
          alt=""
          src="/heart.svg"
        />
        <div
          className={`absolute top-[216px] left-[10px] rounded bg-[rgba(0,0,0,0.4)] w-[136px] h-14 overflow-hidden ${getDescriptionContainerStyle(variantKey)}`}
        >
          <div className="absolute top-[8px] left-[8px] flex items-center gap-1">
            <Image
              className="h-4 w-4 relative"
              loading="lazy"
              width={16}
              height={16}
              sizes="100vw"
              alt=""
              src="/clock-31.svg"
            />
            <div className="h-0.5 w-0.5 relative rounded-[50%] bg-grey-grey-400" />
            <div className="relative tracking-[0.5px] font-semibold">
              {deliveryTime}
            </div>
          </div>
          <div className="absolute top-[32px] left-[8px] flex items-center gap-1">
            <Image
              className="h-4 w-4 relative"
              loading="lazy"
              width={16}
              height={16}
              sizes="100vw"
              alt=""
              src="/bike1.svg"
            />
            <div className="h-0.5 w-0.5 relative rounded-[50%] bg-grey-grey-400" />
            <div className="relative tracking-[0.5px] font-medium">
              {deliveryFee}
            </div>
          </div>
          <div
            className={`absolute top-[31px] left-[78px] rounded bg-foundation-red-red-500 flex items-center py-0.5 px-2 gap-1 text-[#f7f7f7] ${getRatingContainerStyle(variantKey)}`}
          >
            <Image
              className="h-3 w-3 relative"
              width={12}
              height={12}
              sizes="100vw"
              alt=""
              src="/star.svg"
            />
            <div className="relative tracking-[0.18px] leading-[110%] font-medium">
              {rating}
            </div>
          </div>
        </div>
        <Image
          className={`cursor-pointer [border:none] p-0 bg-[transparent] absolute top-[calc(50%_-_30px)] left-[calc(50%_-_16px)] w-8 h-8 ${getImagePlusIconStyle(variantKey)}`}
          width={32}
          height={32}
          sizes="100vw"
          alt=""
          src="/image-plus1.svg"
        />
      </div>
      <div className="flex flex-col items-start gap-1 text-base text-[#000]">
        <div
          className={`w-[150px] relative tracking-[0.5px] leading-[145%] font-semibold inline-block ${getOceanBistroTextStyle(variantKey)}`}
        >
          {hotelName}
        </div>
        <div className="relative text-sm tracking-[0.5px] font-medium text-[#868686]">
          {hotelLocation}
        </div>
      </div>
    </div>
  );
};

export default HotelCard;
