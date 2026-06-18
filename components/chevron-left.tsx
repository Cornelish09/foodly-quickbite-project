"use client";
import type { NextPage } from "next";
import { useMemo, type CSSProperties, useCallback } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export type ChevronLeftType = {
  className?: string;
  showButtonText?: boolean;
  showLeftIcon?: boolean;
  showRightIcon?: boolean;
  buttonText?: string;
  chevronLeft: string;
  showRightIcon1?: boolean;

  /** Variant props */
  type?: CSSProperties["type"];

  /** Style props */
  chevronLeftIconBorder?: CSSProperties["border"];
  chevronLeftIconPadding?: CSSProperties["padding"];
  chevronLeftIconBackgroundColor?: CSSProperties["backgroundColor"];

  /** Action props */
  onChevronLeftClick?: () => void;
};

const ChevronLeft: NextPage<ChevronLeftType> = ({
  className = "",
  type = "primary",
  showButtonText = false,
  showLeftIcon = false,
  showRightIcon = true,
  buttonText = "NEXT",
  onChevronLeftClick,
  chevronLeft,
  showRightIcon1 = true,
  chevronLeftIconBorder,
  chevronLeftIconPadding,
  chevronLeftIconBackgroundColor,
}) => {
  const chevronLeftIconStyle: CSSProperties = useMemo(() => {
    return {
      border: chevronLeftIconBorder,
      padding: chevronLeftIconPadding,
      backgroundColor: chevronLeftIconBackgroundColor,
    };
  }, [
    chevronLeftIconBorder,
    chevronLeftIconPadding,
    chevronLeftIconBackgroundColor,
  ]);

  const router = useRouter();

  const onChevronLeftClick1 = useCallback(() => {
    router.push("/onboarding3");
  }, [router]);

  return (
    <button
      className={`cursor-pointer [border:none] py-4 px-12 bg-grey-grey-900 rounded-lg flex items-center justify-center gap-2 ${className}`}
      onClick={onChevronLeftClick}
    >
      {!!showLeftIcon && (
        <Image
          className="h-5 w-5 relative shrink-0"
          width={20}
          height={20}
          sizes="100vw"
          alt=""
          src={chevronLeft}
          style={chevronLeftIconStyle}
        />
      )}
      {!!showButtonText && (
        <div className="relative text-sm tracking-[0.06em] font-semibold font-['Red_Hat_Text'] text-grey-white text-center shrink-0">
          {buttonText}
        </div>
      )}
      {!!showRightIcon1 && (
        <Image
          className="h-5 w-5 relative shrink-0"
          width={20}
          height={20}
          sizes="100vw"
          alt=""
          src="/chevron-right.svg"
        />
      )}
    </button>
  );
};

export default ChevronLeft;
