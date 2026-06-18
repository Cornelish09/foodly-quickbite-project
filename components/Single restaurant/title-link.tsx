import type { NextPage } from "next";
import { type CSSProperties } from "react";

export type TitleLinkType = {
  className?: string;
  showLink?: boolean;
  link?: string;
  title?: string;

  /** Variant props */
  type?: CSSProperties["type"];
};

const TitleLink: NextPage<TitleLinkType> = ({
  className = "",
  type = "normal text",
  showLink = true,
  link = "See all",
  title = "Categories",
}) => {
  return (
    <div
      className={`w-[360px] flex items-center justify-between py-2 px-4 box-border gap-0 text-left text-xl text-main-color font-['Red_Hat_Text'] ${className}`}
    >
      <h3 className="m-0 relative text-[length:inherit] tracking-[0.18px] leading-[110%] font-medium font-[inherit]">
        {title}
      </h3>
      <div className="h-px flex-1 relative bg-[#d9d9d9] opacity-[0]" />
      {!!showLink && (
        <div className="relative text-base tracking-[0.25px] leading-[130%] font-medium text-foundation-red-red-500 opacity-[0.84]">
          {link}
        </div>
      )}
    </div>
  );
};

export default TitleLink;
