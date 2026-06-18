"use client";
import type { NextPage } from "next";
import { useCallback, type CSSProperties } from "react";
import HorizontalFoodCard from "./horizontal-food-card";

export type RestaurantLayoutType = {
  className?: string;
  pic?: CSSProperties["pic"];
  price?: string;
  toppings?: string;
  foodName?: string;
  picFrame: string;
};

const RestaurantLayout: NextPage<RestaurantLayoutType> = ({
  className = "",
  pic,
  price,
  toppings,
  foodName,
  picFrame,
}) => {
  const onHorizontalFoodCardClick = useCallback(() => {
    // Please sync "Menu topping" to the project
  }, []);

  return (
    <section
      className={`flex items-start pt-0 px-4 pb-[19px] box-border max-w-full text-left text-xl text-[#000] font-['Product_Sans_Medium'] ${className}`}
    >
      <div className="flex flex-col items-start gap-6 max-w-full">
        <h3 className="m-0 relative text-[length:inherit] tracking-[0.18px] leading-[110%] font-normal font-[inherit] inline-block min-w-[120px]">
          Most popular
        </h3>
        <HorizontalFoodCard
          pic={pic}
          price={price}
          toppings={toppings}
          foodName={foodName}
          onHorizontalFoodCardClick={onHorizontalFoodCardClick}
          picFrame={picFrame}
        />
      </div>
    </section>
  );
};

export default RestaurantLayout;
