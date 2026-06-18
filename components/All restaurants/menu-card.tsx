import type { NextPage } from "next";
import { type CSSProperties } from "react";
import Image from "next/image";

export type MenuCardType = {
  className?: string;
  menuText?: string;
  picFrame: string;

  /** Variant props */
  pic?: CSSProperties["pic"];
};

const MenuCard: NextPage<MenuCardType> = ({
  className = "",
  pic = true,
  menuText = "Pastries",
  picFrame,
}) => {
  return (
    <div
      className={`flex flex-col items-start gap-4 shrink-0 text-left text-sm text-grey-grey-600 font-['Red_Hat_Text'] ${className}`}
    >
      <Image
        className="w-[182px] h-28 relative"
        loading="lazy"
        width={182}
        height={112}
        sizes="100vw"
        alt=""
        src={picFrame}
      />
      <div className="rounded border-grey-grey-400 border-solid border-[1px] flex items-end p-2">
        <div className="relative tracking-[0.18px] leading-[110%] font-medium">
          {menuText}
        </div>
      </div>
    </div>
  );
};

export default MenuCard;
