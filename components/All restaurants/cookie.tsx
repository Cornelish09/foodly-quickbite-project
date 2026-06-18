import type { NextPage } from "next";
import { type CSSProperties } from "react";
import Image from "next/image";

export type CookieType = {
  className?: string;
  categoryText?: string;

  /** Variant props */
  state?: CSSProperties["state"];
};

const Cookie: NextPage<CookieType> = ({
  className = "",
  state = "active",
  categoryText = "Appetizer",
}) => {
  return (
    <div
      className={`rounded-[36px] bg-grey-white border-grey-grey-400 border-solid border-[2px] flex items-center py-2 px-4 gap-2 shrink-0 text-left text-base text-grey-grey-600 font-['Red_Hat_Text'] ${className}`}
    >
      <Image
        className="h-5 w-5 relative"
        width={20}
        height={20}
        sizes="100vw"
        alt=""
        src="/cookie.svg"
      />
      <div className="relative font-medium">{categoryText}</div>
    </div>
  );
};

export default Cookie;
