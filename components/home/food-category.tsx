import type { NextPage } from "next";
import { type CSSProperties } from "react";
import Image from "next/image";

export type FoodCategoryType = {
  className?: string;
  foodName?: string;

  /** Variant props */
  pic?: CSSProperties["pic"];
};

const FoodCategory: NextPage<FoodCategoryType> = ({
  className = "",
  pic = true,
  foodName = "Burgers",
}) => {
  return (
    <div
      className={`flex flex-col items-start gap-3 shrink-0 text-left text-base text-grey-grey-700 font-['Red_Hat_Text'] ${className}`}
    >
      <Image
        className="w-24 h-24 relative rounded-lg object-cover"
        loading="lazy"
        width={96}
        height={96}
        sizes="100vw"
        alt=""
        src="/pic1@2x.png"
      />
      <div className="relative tracking-[0.18px] leading-[110%] font-medium">
        {foodName}
      </div>
    </div>
  );
};

export default FoodCategory;
