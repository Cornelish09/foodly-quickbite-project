"use client";
import type { NextPage } from "next";
import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import HotelCard from "./hotel-card";

export type FrameComponent1Type = {
  className?: string;
};

const FrameComponent1: NextPage<FrameComponent1Type> = ({ className = "" }) => {
  const router = useRouter();
  const [hotelCardItems] = useState([
    {
      type: "Type3" as const,
      rating: "4.6",
      deliveryFee: "$3.0",
      deliveryTime: "10-20 min",
      hotelLocation: "Summer house",
      hotelName: "Garden dining room",
    },
    {
      type: "Type3" as const,
      rating: "4.6",
      deliveryFee: "$3.0",
      deliveryTime: "10-20 min",
      hotelLocation: "Summer house",
      hotelName: "Starbelly",
    },
    {
      type: "Type3" as const,
      rating: "4.6",
      deliveryFee: "$3.0",
      deliveryTime: "10-20 min",
      hotelLocation: "Summer house",
      hotelName: "North beach restaurant",
    },
  ]);

  const onHotelCardClick = useCallback(() => {
    router.push("/home-screens/single-restaurant");
  }, [router]);

  const onFrameContainerItemClick = useCallback((index: number) => {
    if (index === 0) {
      onHotelCardClick();
    }
  }, []);
  return (
    <div
      className={`absolute top-[0px] left-[16px] w-[328px] flex items-start flex-wrap content-start ${className}`}
    >
      <div className="h-[828px] flex-1 flex items-start">
        <div className="flex items-start gap-4">
          <div className="flex flex-col items-start gap-[39px]">
            <HotelCard
              type="Type3"
              rating="4.6"
              deliveryFee="$3.0"
              deliveryTime="21 min"
              hotelLocation="Summer house"
              hotelName="Ocean Bistro"
            />
            <div className="flex flex-col items-start gap-4">
              <HotelCard
                type="Type3"
                rating="4.6"
                deliveryFee="$3.0"
                deliveryTime="10-20 min"
                hotelLocation="Summer house"
                hotelName="The flavorful table"
              />
              <HotelCard
                type="Type3"
                rating="4.6"
                deliveryFee="$3.0"
                deliveryTime="10-20 min"
                hotelLocation="Summer house"
                hotelName="Seasons"
              />
            </div>
          </div>
          <div className="flex flex-col items-start gap-4">
            {hotelCardItems.map((item, index) => (
              <HotelCard
                key={index}
                type={item.type}
                rating={item.rating}
                deliveryFee={item.deliveryFee}
                deliveryTime={item.deliveryTime}
                hotelLocation={item.hotelLocation}
                hotelName={item.hotelName}
                onFrameContainerClick={() => onFrameContainerItemClick(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FrameComponent1;
