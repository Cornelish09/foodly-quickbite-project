"use client";
import type { NextPage } from "next";
import { useState } from "react";
import TitleLink from "./title-link";
import MenuCard from "./menu-card";

export type FrameComponent4Type = {
  className?: string;
};

const FrameComponent4: NextPage<FrameComponent4Type> = ({ className = "" }) => {
  const [menuCardItems] = useState([
    {
      pic: false,
      menuText: "Pastries",
      picFrame: "/pic-frame.svg",
    },
    {
      pic: false,
      menuText: "Breakfast",
      picFrame: "/pic-frame.svg",
    },
    {
      pic: false,
      menuText: "Lunch",
      picFrame: "/pic-frame.svg",
    },
    {
      pic: false,
      menuText: "Dinner",
      picFrame: "/pic-frame.svg",
    },
  ]);
  return (
    <section
      className={`flex flex-col items-start pt-0 px-0 pb-[19px] box-border gap-2 max-w-full text-left text-sm text-grey-grey-600 font-['Red_Hat_Text'] ${className}`}
    >
      <TitleLink
        type="normal text"
        showLink
        link="See all"
        title="Menu options"
      />
      <div className="flex items-start py-0 px-4 box-border max-w-full">
        <div className="overflow-x-auto flex items-start gap-4 max-w-full">
          {menuCardItems.map((item, index) => (
            <MenuCard
              key={index}
              pic={item.pic}
              menuText={item.menuText}
              picFrame={item.picFrame}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FrameComponent4;
