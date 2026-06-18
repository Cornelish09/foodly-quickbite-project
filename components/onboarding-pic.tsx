"use client";
import type { NextPage } from "next";
import { useMemo, type CSSProperties } from "react";
import Image from "next/image";

export type OnboardingPicType = {
  className?: string;
  showImagePlus?: boolean;
  pic: string;
  imagePlus: string;

  /** Variant props */
  picType?: CSSProperties["picType"];

  /** Style props */
  onboardingPicAlignSelf?: CSSProperties["alignSelf"];
  onboardingPicFlex?: CSSProperties["flex"];
  onboardingPicHeight?: CSSProperties["height"];
  onboardingPicWidth?: CSSProperties["width"];
  picIconHeight?: CSSProperties["height"];
};

const OnboardingPic: NextPage<OnboardingPicType> = ({
  className = "",
  picType = "big pic",
  showImagePlus = false,
  onboardingPicAlignSelf,
  onboardingPicFlex,
  onboardingPicHeight,
  onboardingPicWidth,
  pic,
  picIconHeight,
  imagePlus,
}) => {
  const onboardingPicStyle: CSSProperties = useMemo(() => {
    return {
      alignSelf: onboardingPicAlignSelf,
      flex: onboardingPicFlex,
      height: onboardingPicHeight,
      width: onboardingPicWidth,
    };
  }, [
    onboardingPicAlignSelf,
    onboardingPicFlex,
    onboardingPicHeight,
    onboardingPicWidth,
  ]);

  const picIconStyle: CSSProperties = useMemo(() => {
    return {
      height: picIconHeight,
    };
  }, [picIconHeight]);

  return (
    <div
      className={`self-stretch flex-1 relative rounded-[216px] bg-grey-white overflow-hidden ${className}`}
      style={onboardingPicStyle}
    >
      <Image
        className="absolute top-[calc(50%_-_108px)] left-[calc(50%_-_108px)] rounded-[50%] w-[216px] h-[216px] object-cover"
        loading="lazy"
        width={216}
        height={216}
        sizes="100vw"
        alt=""
        src={pic}
        style={picIconStyle}
      />
      {!!showImagePlus && (
        <Image
          className="absolute top-[calc(50%_-_28px)] left-[calc(50%_-_28px)] w-14 h-14"
          width={56}
          height={56}
          sizes="100vw"
          alt=""
          src={imagePlus}
        />
      )}
    </div>
  );
};

export default OnboardingPic;
