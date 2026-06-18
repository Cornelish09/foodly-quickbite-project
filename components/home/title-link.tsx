"use client";
import type { NextPage } from "next";
import { useMemo, type CSSProperties } from "react"; // ← hapus useCallback, gak dipake

export type TitleLinkType = {
  className?: string;
  showLink?: boolean;
  link?: string;
  title?: string;
  type?: CSSProperties["type"];
  youveToOrderColor?: CSSProperties["color"];
  onYouveToOrderClick?: () => void;
};

const TitleLink: NextPage<TitleLinkType> = ({
  className = "",
  type = "normal text",
  showLink = true,
  link = "See all",
  title = "Featured restaurants",
  onYouveToOrderClick,
  youveToOrderColor,
}) => {
  const youveToOrderStyle: CSSProperties = useMemo(() => {
    return {
      color: youveToOrderColor,
    };
  }, [youveToOrderColor]);

  // ← Hapus onYouveToOrderClick1 yang kosong dan tidak dipakai

  return (
    <div
      className={`w-[360px] flex items-center justify-between py-2 px-4 box-border gap-0 text-left text-xl text-main-color font-['Red_Hat_Text'] ${className}`}
    >
      <h3 className="m-0 relative text-[length:inherit] tracking-[0.18px] leading-[110%] font-medium font-[inherit]">
        {title}
      </h3>
      <div className="h-px flex-1 relative bg-[#d9d9d9] opacity-[0]" />
      {!!showLink && (
        <div
          // ← Fix: ganti ke warna merah
          className="relative text-base tracking-[0.25px] leading-[130%] font-medium text-red-500 cursor-pointer hover:text-red-700 transition-colors"
          onClick={onYouveToOrderClick} // ← ini sudah benar, pakai props
          style={youveToOrderColor ? youveToOrderStyle : undefined} // ← hanya override kalau ada custom color
        >
          {link}
        </div>
      )}
    </div>
  );
};

export default TitleLink;