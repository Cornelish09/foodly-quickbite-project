import type { NextPage } from "next";
import { type CSSProperties } from "react";

export type OfferCardType = {
  className?: string;

  /** Variant props */
  property1?: CSSProperties["property1"];
};

const OfferCard: NextPage<OfferCardType> = ({
  className = "",
  property1 = "Default",
}) => {
  return (
    <div
      className={`h-48 w-[328px] rounded-xl bg-grey-grey-900 overflow-hidden shrink-0 flex flex-col items-start pt-6 px-6 pb-7 box-border gap-[23px] text-left text-xl text-colors-grey-grey-50 font-['Red_Hat_Text'] ${className}`}
    >
      <div className="flex flex-col items-start gap-3">
        <h3 className="m-0 relative text-[length:inherit] font-bold font-[inherit]">
          40% OFF
        </h3>
        <div className="w-[202px] relative text-sm tracking-[0.02em] leading-[150%] font-medium text-grey-white inline-block">
          For ordering more than 4 times last month
        </div>
      </div>
      <button className="cursor-pointer [border:none] py-2 px-4 bg-colors-grey-grey-50 rounded-xl flex items-center justify-center">
        <div className="relative text-sm leading-[150%] font-medium font-['Red_Hat_Text'] text-colors-grey-grey-900 text-left">
          Claim now
        </div>
      </button>
    </div>
  );
};

export default OfferCard;
