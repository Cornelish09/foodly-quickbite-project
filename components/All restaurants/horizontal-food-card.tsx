"use client";
import type { NextPage } from "next";
import { useCallback, type CSSProperties } from "react";
import Image from "next/image";

export type HorizontalFoodCardType = {
  className?: string;
  price?: string;
  toppings?: string;
  foodName?: string;
  picFrame: string;

  /** Variant props */
  pic?: CSSProperties["pic"];

  /** Action props */
  onHorizontalFoodCardClick?: () => void;
};

const HorizontalFoodCard: NextPage<HorizontalFoodCardType> = ({
  className = "",
  pic = true,
  price = "$ 15.00",
  toppings = "Shortbread, chocolate turtle cookies, and red velvet.",
  foodName = "Cookie sandwich",
  onHorizontalFoodCardClick,
  picFrame,
}) => {
  const onHorizontalFoodCardClick1 = useCallback(() => {
    // Please sync "Menu topping" to the project
  }, []);

  return (
    <div
      className={`w-[328px] rounded-lg bg-[#fbfbfb] border-grey-grey-200 border-solid border-[2px] box-border flex items-center py-0 pl-0 pr-3 gap-3 cursor-pointer text-left text-base text-[#000] font-['Red_Hat_Text'] ${className}`}
      onClick={onHorizontalFoodCardClick}
    >
      <Image
        className="h-[119px] w-[119px] relative"
        loading="lazy"
        width={119}
        height={119}
        sizes="100vw"
        alt=""
        src={picFrame}
      />
      <div className="flex-1 flex flex-col items-start gap-3">
        <div className="self-stretch flex flex-col items-start gap-2">
          <div className="self-stretch flex items-center">
            <div className="relative tracking-[0.18px] leading-[110%] font-medium">
              {foodName}
            </div>
          </div>
          <div className="self-stretch relative text-[13px] leading-[130%] font-medium text-grey-grey-500">
            {toppings}
          </div>
        </div>
        <div className="relative text-sm leading-[130%] font-medium text-foundation-red-red-500">
          {price}
        </div>
      </div>
    </div>
  );
};

export default HorizontalFoodCard;
