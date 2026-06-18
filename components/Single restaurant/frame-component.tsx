"use client";
import type { NextPage } from "next";
import { useMemo, type CSSProperties, useCallback } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export type FrameComponentType = {
  className?: string;
  freeDeliveryFor3?: string;
  freeDeliveryFor4?: string;
  freeDeliveryFor41?: string;
  gardenDiningRoom?: string;

  /** Style props */
  frameDivTop?: CSSProperties["top"];
  frameDivLeft?: CSSProperties["left"];
  deliveryTimesInnerPadding?: CSSProperties["padding"];
  deliveryTimesInnerBackgroundImage?: CSSProperties["backgroundImage"];
  deliveryTimesNestedWidth?: CSSProperties["width"];
  restaurantDetailsPadding?: CSSProperties["padding"];

  /** Action props */
  onFrameContainerClick?: () => void;
};

const FrameComponent: NextPage<FrameComponentType> = ({
  className = "",
  onFrameContainerClick,
  frameDivTop,
  frameDivLeft,
  deliveryTimesInnerPadding,
  deliveryTimesInnerBackgroundImage,
  deliveryTimesNestedWidth,
  freeDeliveryFor3,
  freeDeliveryFor4,
  freeDeliveryFor41,
  restaurantDetailsPadding,
  gardenDiningRoom,
}) => {
  const frameDivStyle: CSSProperties = useMemo(() => {
    return {
      top: frameDivTop,
      left: frameDivLeft,
    };
  }, [frameDivTop, frameDivLeft]);

  const deliveryTimesInnerStyle: CSSProperties = useMemo(() => {
    return {
      padding: deliveryTimesInnerPadding,
      backgroundImage: deliveryTimesInnerBackgroundImage,
    };
  }, [deliveryTimesInnerPadding, deliveryTimesInnerBackgroundImage]);

  const deliveryTimesNestedStyle: CSSProperties = useMemo(() => {
    return {
      width: deliveryTimesNestedWidth,
    };
  }, [deliveryTimesNestedWidth]);

  const restaurantDetailsStyle: CSSProperties = useMemo(() => {
    return {
      padding: restaurantDetailsPadding,
    };
  }, [restaurantDetailsPadding]);

  const router = useRouter();

  const onFrameContainerClick1 = useCallback(() => {
    router.push("/home-screens/single-restaurant");
  }, [router]);

  return (
    <div
      className={`absolute top-[278px] left-[173px] flex flex-col items-start gap-4 cursor-pointer text-left text-xs text-[#ebebeb] font-['Product_Sans_Medium'] ${className}`}
      onClick={onFrameContainerClick}
      style={frameDivStyle}
    >
      <div
        className="w-[155px] rounded-lg flex items-start pt-[151px] px-0 pb-2 box-border bg-[url('/Delivery-Times-Inner@3x.png')] bg-cover bg-no-repeat bg-[top]"
        style={deliveryTimesInnerStyle}
      >
        <div
          className="w-[155px] rounded bg-[rgba(79,79,79,0.8)] flex items-end p-2 box-border gap-3.5"
          style={deliveryTimesNestedStyle}
        >
          <div className="flex flex-col items-start gap-2">
            <div className="flex items-center gap-2">
              <Image
                className="h-4 w-4 relative"
                loading="lazy"
                width={16}
                height={16}
                sizes="100vw"
                alt=""
                src="/clock-21.svg"
              />
              <div className="relative tracking-[0.18px] leading-[110%]">
                {freeDeliveryFor3}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Image
                className="h-4 w-4 relative"
                loading="lazy"
                width={16}
                height={16}
                sizes="100vw"
                alt=""
                src="/bike2.svg"
              />
              <div className="relative tracking-[0.18px] leading-[110%]">
                {freeDeliveryFor4}
              </div>
            </div>
          </div>
          <div className="rounded bg-foundation-red-red-500 flex items-center py-0.5 px-2 gap-1 text-[#f7f7f7]">
            <Image
              className="h-3 w-3 relative"
              loading="lazy"
              width={12}
              height={12}
              sizes="100vw"
              alt=""
              src="/star.svg"
            />
            <div className="relative tracking-[0.18px] leading-[110%]">
              {freeDeliveryFor41}
            </div>
          </div>
        </div>
      </div>
      <div
        className="flex flex-col items-start py-0 pl-0 pr-[3px] gap-1 text-base text-[#000]"
        style={restaurantDetailsStyle}
      >
        <div className="relative tracking-[0.18px] leading-[110%]">
          {gardenDiningRoom}
        </div>
        <div className="relative text-sm tracking-[0.18px] leading-[110%] font-['Product_Sans'] text-[#868686]">
          Summer house
        </div>
      </div>
    </div>
  );
};

export default FrameComponent;
