import type { NextPage } from "next";
import { type CSSProperties } from "react";

export type IndicatorType = {
  className?: string;

  /** Variant props */
  activeSlide?: CSSProperties["activeSlide"];
};

const getDotStyle = (styleKey: string) => {
  switch (styleKey) {
    case "3":
      return "[&]:w-1.5 [&]:bg-root-grey-grey-500";
  }
};
const getDot2Style = (styleKey: string) => {
  switch (styleKey) {
    case "3":
      return "[&]:w-3 [&]:bg-foundation-red-red-500";
  }
};

const Indicator: NextPage<IndicatorType> = ({
  className = "",
  activeSlide = 1,
}) => {
  const variantKey = `${activeSlide}`;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div
        className={`h-1.5 w-3 relative rounded-lg bg-foundation-red-red-500 overflow-hidden shrink-0 ${getDotStyle(variantKey)}`}
      />
      <div className="h-1.5 w-1.5 relative rounded-lg bg-root-grey-grey-500 overflow-hidden shrink-0" />
      <div
        className={`h-1.5 w-1.5 relative rounded-lg bg-root-grey-grey-500 overflow-hidden shrink-0 ${getDot2Style(variantKey)}`}
      />
    </div>
  );
};

export default Indicator;
