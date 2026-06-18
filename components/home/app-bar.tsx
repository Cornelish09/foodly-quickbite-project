import type { NextPage } from "next";
import { type CSSProperties } from "react";
import Image from "next/image";
import ShoppingBasket from "./shopping-basket";

export type AppBarType = {
  className?: string;
  location1?: string;
  type1?: CSSProperties["type"];
  noInCart?: string;
  type?: CSSProperties["type"];
};

const AppBar: NextPage<AppBarType> = ({
  className = "",
  type = "Default",
  location1 = "Athi river",
  type1,
  noInCart,
}) => {
  return (
    <div
      className={`w-full h-11 bg-grey-white flex items-center justify-between px-4 box-border z-[1] text-center text-base text-grey-grey-900 font-['Red_Hat_Text'] ${className}`}
    >
      {/* Location */}
      <div className="flex items-center gap-1.5">
        <Image
          className="cursor-pointer h-5 w-5 relative"
          width={20}
          height={20}
          sizes="100vw"
          alt=""
          src="/map-pin.svg"
        />
        <b className="relative tracking-[0.3px] text-sm">{location1}</b>
        <Image
          className="h-3.5 w-3.5 relative"
          loading="lazy"
          width={14}
          height={14}
          sizes="100vw"
          alt=""
          src="/chevron-down.svg"
        />
      </div>

      {/* Cart */}
      <ShoppingBasket type={type1} noInCart={noInCart} />
    </div>
  );
};

export default AppBar;