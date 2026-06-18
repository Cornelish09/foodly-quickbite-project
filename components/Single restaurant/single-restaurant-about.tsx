import type { NextPage } from "next";
import { type CSSProperties } from "react";
import Image from "next/image";

export type SingleRestaurantAboutType = {
  className?: string;
  pic?: CSSProperties["pic"];
  hotelName?: string;
  rating?: string;
  deliveryTime?: string;
  deliveryFee?: string;
};

const SingleRestaurantAbout: NextPage<SingleRestaurantAboutType> = ({
  className = "",
  pic = true,
  hotelName = "Garden Dining Room",
  rating = "4.2",
  deliveryTime = "32 min",
  deliveryFee = "Free delivery",
}) => {
  return (
    <div
      className={`flex flex-col items-start z-[3] text-left text-2xl text-main-color font-['Red_Hat_Text'] ${className}`}
    >
      <Image
        className="w-[360px] h-[264px] relative"
        width={360}
        height={264}
        sizes="100vw"
        alt=""
        src="/Frame-1294.svg"
      />
      <div className="w-[360px] bg-[#fbfbfb] flex flex-col items-start py-6 px-4 box-border gap-4">
        <h3 className="m-0 relative text-[length:inherit] tracking-[0.18px] leading-[110%] font-semibold font-[inherit]">
          {hotelName}
        </h3>
        <div className="flex items-center gap-2 text-[15px] text-grey-grey-700">
          <div className="rounded bg-foundation-red-red-500 flex items-center py-1 px-2 gap-1 text-[#f7f7f7]">
            <Image
              className="h-4 w-4 relative"
              loading="lazy"
              width={16}
              height={16}
              sizes="100vw"
              alt=""
              src="/star.svg"
            />
            <div className="relative tracking-[0.18px] leading-[110%] font-medium">
              {rating}
            </div>
          </div>
          <div className="h-1 w-1 relative rounded-[50%] bg-grey-grey-400" />
          <div className="relative tracking-[0.18px] leading-[110%] font-medium">
            {deliveryTime}
          </div>
          <div className="h-1 w-1 relative rounded-[50%] bg-grey-grey-400" />
          <div className="relative tracking-[0.18px] leading-[110%] font-medium">
            {deliveryFee}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleRestaurantAbout;