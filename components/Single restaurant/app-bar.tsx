"use client";
import type { NextPage } from "next";
import { useCallback, type CSSProperties } from "react";
import Image from "next/image";

export type AppBarType = {
  className?: string;
  showLeftIcon?: boolean;
  showTitle?: boolean;
  showRightIcon?: boolean;
  title?: string;

  /** Variant props */
  type?: CSSProperties["type"];
};

const AppBar: NextPage<AppBarType> = ({
  className = "",
  type = "Default",
  showLeftIcon = true,
  showTitle = true,
  showRightIcon = true,
  title = "Restaurants",
}) => {
  const onChevronLeftIconClick = useCallback(() => {
    // Please sync "Home" to the project
  }, []);

  return (
    <div
      className={`w-[360px] h-20 bg-grey-white flex items-start py-[24.5px] px-4 box-border gap-[67.5px] text-center text-2xl text-[#0d0d0d] font-['Red_Hat_Text'] ${className}`}
    >
      <button className="cursor-pointer [border:none] pt-[3.5px] px-0 pb-0 bg-[transparent] h-[27.5px] w-6 flex flex-col items-start box-border">
        {!!showLeftIcon && (
          <Image
            className="cursor-pointer [border:none] p-0 bg-[transparent] w-full h-6 relative"
            width={24}
            height={24}
            sizes="100vw"
            alt=""
            src="/chevron-left.svg"
            onClick={onChevronLeftIconClick}
          />
        )}
      </button>
      {!!showTitle && (
        <h3 className="m-0 h-[31px] w-[145px] relative text-[length:inherit] leading-[130%] font-bold font-[inherit] inline-block">
          {title}
        </h3>
      )}
      <button className="cursor-pointer [border:none] pt-[3.5px] px-0 pb-0 bg-[transparent] h-[27.5px] w-6 flex flex-col items-start box-border">
        {!!showRightIcon && (
          <Image
            className="cursor-pointer [border:none] p-0 bg-[transparent] w-full h-6 relative"
            width={24}
            height={24}
            sizes="100vw"
            alt=""
            src="/more-vertical.svg"
          />
        )}
      </button>
    </div>
  );
};

export default AppBar;
