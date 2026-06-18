import type { NextPage } from "next";
import { type CSSProperties } from "react";
import Image from "next/image";

export type ShoppingBasketType = {
  className?: string;
  noInCart?: string;

  /** Variant props */
  type?: CSSProperties["type"];
};

const ShoppingBasket: NextPage<ShoppingBasketType> = ({
  className = "",
  type = "Default",
  noInCart = "5",
}) => {
  return (
    <div
      className={`flex items-center gap-1 text-center text-xs text-[#f5fff9] font-['Red_Hat_Text'] ${className}`}
    >
      <Image
        className="cursor-pointer [border:none] p-0 bg-[transparent] h-6 w-6 relative"
        width={24}
        height={24}
        sizes="100vw"
        alt=""
        src="/shopping-basket.svg"
      />
      <div className="h-5 w-5 relative">
        <button className="cursor-pointer [border:none] p-0 bg-foundation-red-red-500 absolute h-full w-full top-[0%] right-[0%] bottom-[0%] left-[0%] rounded-[50%]" />
        <div className="absolute top-[calc(50%_-_8px)] left-[calc(50%_-_4px)] tracking-[1px] font-medium">
          {noInCart}
        </div>
      </div>
    </div>
  );
};

export default ShoppingBasket;
