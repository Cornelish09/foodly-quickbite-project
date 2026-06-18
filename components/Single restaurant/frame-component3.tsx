"use client";
import type { NextPage } from "next";
import { useState } from "react";
import TitleLink from "./title-link";
import Cookie from "./cookie";

export type FrameComponent3Type = {
  className?: string;
};

const FrameComponent3: NextPage<FrameComponent3Type> = ({ className = "" }) => {
  const [cookieItems] = useState([
    {
      state: "inactive" as const,
      categoryText: "Appetizer",
    },
    {
      state: "inactive" as const,
      categoryText: "Drinks",
    },
    {
      state: "inactive" as const,
      categoryText: "Dessert",
    },
    {
      state: "inactive" as const,
      categoryText: "Sea food",
    },
    {
      state: "inactive" as const,
      categoryText: "Beef",
    },
  ]);
  return (
    <section
      className={`flex flex-col items-start pt-0 px-0 pb-[18px] box-border gap-2 max-w-full text-left text-xl text-main-color font-['Red_Hat_Text'] ${className}`}
    >
      <TitleLink
        type="normal text"
        showLink
        link="See all"
        title="Categories"
      />
      <div className="flex items-start py-0 px-4 box-border max-w-full text-base text-grey-grey-600">
        <div className="w-[328px] overflow-x-auto shrink-0 flex items-start gap-3 max-w-full">
          {cookieItems.map((item, index) => (
            <Cookie
              key={index}
              state={item.state}
              categoryText={item.categoryText}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FrameComponent3;
