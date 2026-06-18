"use client";
import type { NextPage } from "next";
import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import FrameComponent from "./frame-component";
import HotelCard from "./hotel-card";

export type DeliveryTimeType = {
  className?: string;
};

const DeliveryTime: NextPage<DeliveryTimeType> = ({ className = "" }) => {
  const router = useRouter();
  const [frameComponentItems] = useState([
    {
      frameDivTop: "278px" as const,
      frameDivLeft: "173px" as const,
      deliveryTimesInnerPadding: "151px 0px 8px" as const,
      deliveryTimesInnerBackgroundImage:
        "url('/Delivery-Times-Inner@3x.png')" as const,
      deliveryTimesNestedWidth: "155px" as const,
      freeDeliveryFor3: "12 min",
      freeDeliveryFor4: "$8.0",
      freeDeliveryFor41: "4.6",
      restaurantDetailsPadding: "0px 3px 0px 0px" as const,
      gardenDiningRoom: "Garden Dining Room",
    },
    {
      frameDivTop: "573px" as const,
      frameDivLeft: undefined,
      deliveryTimesInnerPadding: "111px 7px 8px 8px" as const,
      deliveryTimesInnerBackgroundImage: "url('/Frame-95@3x.png')" as const,
      deliveryTimesNestedWidth: "unset" as const,
      freeDeliveryFor3: "40 min",
      freeDeliveryFor4: "$8.0",
      freeDeliveryFor41: "4.1",
      restaurantDetailsPadding: "0px 20px 0px 0px" as const,
      gardenDiningRoom: "Starbelly",
    },
    {
      frameDivTop: "825px" as const,
      frameDivLeft: undefined,
      deliveryTimesInnerPadding: "211px 6px 8px 8px" as const,
      deliveryTimesInnerBackgroundImage: "url('/Frame-951@3x.png')" as const,
      deliveryTimesNestedWidth: "unset" as const,
      freeDeliveryFor3: "25 min",
      freeDeliveryFor4: "$8.0",
      freeDeliveryFor41: "4.4",
      restaurantDetailsPadding: "0px 8px 0px 0px" as const,
      gardenDiningRoom: "The Table at Season \nTo Taste",
    },
  ]);
  const [frameComponentItems1] = useState([
    {
      frameDivTop: "361px" as const,
      frameDivLeft: "0px" as const,
      deliveryTimesInnerPadding: "115px 7px 7px" as const,
      deliveryTimesInnerBackgroundImage: "url('/Frame-952@3x.png')" as const,
      deliveryTimesNestedWidth: "unset" as const,
      freeDeliveryFor3: "33 min ",
      freeDeliveryFor4: "$1.0",
      freeDeliveryFor41: "4.5",
      restaurantDetailsPadding: "0px 18px 0px 0px" as const,
      gardenDiningRoom: "The Flavorful Table",
    },
    {
      frameDivTop: "616px" as const,
      frameDivLeft: "0px" as const,
      deliveryTimesInnerPadding: "167px 7px 8px" as const,
      deliveryTimesInnerBackgroundImage: "url('/Frame-953@3x.png')" as const,
      deliveryTimesNestedWidth: "unset" as const,
      freeDeliveryFor3: "4 min",
      freeDeliveryFor4: "$1.0",
      freeDeliveryFor41: "4.0",
      restaurantDetailsPadding: "0px 20px 0px 0px" as const,
      gardenDiningRoom: "North Beach \nRestaurant",
    },
    {
      frameDivTop: "932px" as const,
      frameDivLeft: "0px" as const,
      deliveryTimesInnerPadding: "110px 7px 8px" as const,
      deliveryTimesInnerBackgroundImage: "url('/Frame-954@3x.png')" as const,
      deliveryTimesNestedWidth: "unset" as const,
      freeDeliveryFor3: "17 min",
      freeDeliveryFor4: "$1.0",
      freeDeliveryFor41: "3.2",
      restaurantDetailsPadding: "0px 20px 0px 0px" as const,
      gardenDiningRoom: "Chewy Balls",
    },
  ]);

  const onFrameContainerClick = useCallback(() => {
    router.push("/home-screens/single-restaurant");
  }, [router]);

  const onFrameContainerItemClick = useCallback((index: number) => {
    if (index === 0) {
      onFrameContainerClick();
    }
  }, []);
  return (
    <div
      className={`h-[1171px] flex-1 relative max-w-full text-left text-xs text-[#ebebeb] font-['Product_Sans_Medium'] ${className}`}
    >
      {frameComponentItems.map((item, index) => (
        <FrameComponent
          key={index}
          frameDivTop={item.frameDivTop}
          frameDivLeft={item.frameDivLeft}
          deliveryTimesInnerPadding={item.deliveryTimesInnerPadding}
          deliveryTimesInnerBackgroundImage={
            item.deliveryTimesInnerBackgroundImage
          }
          deliveryTimesNestedWidth={item.deliveryTimesNestedWidth}
          freeDeliveryFor3={item.freeDeliveryFor3}
          freeDeliveryFor4={item.freeDeliveryFor4}
          freeDeliveryFor41={item.freeDeliveryFor41}
          restaurantDetailsPadding={item.restaurantDetailsPadding}
          gardenDiningRoom={item.gardenDiningRoom}
          onFrameContainerClick={() => onFrameContainerItemClick(index)}
        />
      ))}
      <div className="absolute top-[0px] left-[0px] flex items-start gap-[17px] w-full text-grey-white font-['Red_Hat_Text']">
        <HotelCard
          type="Long"
          rating="4.6"
          deliveryFee="$3.0"
          deliveryTime="21 min"
          hotelLocation="Summer house"
          hotelName="Ocean Bistro"
        />
        <HotelCard
          type="Type3"
          rating="4.6"
          deliveryFee="$3.0"
          deliveryTime="10-20 min"
          hotelLocation="Summer house"
          hotelName="Ocean Bistro"
        />
      </div>
      {frameComponentItems1.map((item, index) => (
        <FrameComponent
          key={index}
          frameDivTop={item.frameDivTop}
          frameDivLeft={item.frameDivLeft}
          deliveryTimesInnerPadding={item.deliveryTimesInnerPadding}
          deliveryTimesInnerBackgroundImage={
            item.deliveryTimesInnerBackgroundImage
          }
          deliveryTimesNestedWidth={item.deliveryTimesNestedWidth}
          freeDeliveryFor3={item.freeDeliveryFor3}
          freeDeliveryFor4={item.freeDeliveryFor4}
          freeDeliveryFor41={item.freeDeliveryFor41}
          restaurantDetailsPadding={item.restaurantDetailsPadding}
          gardenDiningRoom={item.gardenDiningRoom}
        />
      ))}
    </div>
  );
};

export default DeliveryTime;
