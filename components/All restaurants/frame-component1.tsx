"use client";
import type { NextPage } from "next";
import { useCallback } from "react";
import { useRouter } from "next/navigation";
import HotelCard from "./hotel-card";

export type FrameComponent1Type = {
  className?: string;
};

const hotelCardItems = [
  { type: "Type3" as const, rating: "4.6", deliveryFee: "$3.0", deliveryTime: "21 min",    hotelLocation: "Summer house", hotelName: "Ocean Bistro" },
  { type: "Type3" as const, rating: "4.6", deliveryFee: "$3.0", deliveryTime: "10-20 min", hotelLocation: "Summer house", hotelName: "Garden Dining Room" },
  { type: "Type3" as const, rating: "4.5", deliveryFee: "$1.0", deliveryTime: "33 min",    hotelLocation: "Summer house", hotelName: "The Flavorful Table" },
  { type: "Type3" as const, rating: "4.1", deliveryFee: "$8.0", deliveryTime: "40 min",    hotelLocation: "Summer house", hotelName: "Starbelly" },
  { type: "Type3" as const, rating: "4.0", deliveryFee: "$1.0", deliveryTime: "4 min",     hotelLocation: "Summer house", hotelName: "North Beach Restaurant" },
  { type: "Type3" as const, rating: "4.4", deliveryFee: "$8.0", deliveryTime: "25 min",    hotelLocation: "Summer house", hotelName: "The Table at Season To Taste" },
  { type: "Type3" as const, rating: "3.2", deliveryFee: "$1.0", deliveryTime: "17 min",    hotelLocation: "Summer house", hotelName: "Chewy Balls" },
  { type: "Type3" as const, rating: "4.6", deliveryFee: "$3.0", deliveryTime: "10-20 min", hotelLocation: "Summer house", hotelName: "Seasons" },
];

const FrameComponent1: NextPage<FrameComponent1Type> = ({ className = "" }) => {
  const router = useRouter();

  const onCardClick = useCallback(
    (item: (typeof hotelCardItems)[0]) => {
      const params = new URLSearchParams({
        name: item.hotelName,
        location: item.hotelLocation,
        rating: item.rating,
        deliveryFee: item.deliveryFee,
        deliveryTime: item.deliveryTime,
      });
      router.push(`/home-screens/single-restaurant?${params.toString()}`);
    },
    [router]
  );

  return (
    <div className={`w-full px-4 pb-6 ${className}`}>
      <div className="grid grid-cols-2 gap-4 items-start">
        {hotelCardItems.map((item, index) => (
          <div
            key={index}
            onClick={() => onCardClick(item)}
            className="cursor-pointer"
          >
            <HotelCard
              type={item.type}
              rating={item.rating}
              deliveryFee={item.deliveryFee}
              deliveryTime={item.deliveryTime}
              hotelLocation={item.hotelLocation}
              hotelName={item.hotelName}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default FrameComponent1;