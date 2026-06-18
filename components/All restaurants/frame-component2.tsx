"use client";
import type { NextPage } from "next";
import { useCallback } from "react";
import Image from "next/image";
import SingleRestaurantAbout from "./single-restaurant-about";
import { useRouter } from "next/navigation";

export type FrameComponent2Type = {
  className?: string;
};

const FrameComponent2: NextPage<FrameComponent2Type> = ({ className = "" }) => {
  const router = useRouter();

  const onGroupIconClick = useCallback(() => {
    router.push("/");
  }, [router]);

  return (
    <section
      className={`flex flex-col items-start pt-0 px-0 pb-[3px] relative isolate text-center text-[13px] text-[#f3f3f3] font-[Roboto] ${className}`}
    >
      <div className="self-stretch h-11 relative hidden z-[0]">
        <div className="absolute h-full w-full top-[0%] right-[0%] bottom-[0%] left-[0%] bg-[rgba(39,39,39,0)] hidden" />
      </div>
      <div className="absolute !!m-[0 important] top-[14px] left-[45px] tracking-[-0.28px] font-medium inline-block min-w-[32px] whitespace-nowrap z-[1]">
        10:38
      </div>
      <div className="!!m-[0 important] absolute top-[15px] right-[23px] flex items-center gap-1 z-[2]">
        <Image
          className="h-3.5 w-3.5 relative"
          loading="lazy"
          width={14}
          height={14}
          sizes="100vw"
          alt=""
          src="/wifi.svg"
        />
        <Image
          className="h-3 w-[15px] relative"
          width={15}
          height={12}
          sizes="100vw"
          alt=""
          src="/game-icons-network-bars.svg"
        />
        <Image
          className="h-3 w-[15px] relative"
          width={15}
          height={12}
          sizes="100vw"
          alt=""
          src="/game-icons-network-bars.svg"
        />
        <Image
          className="h-[13px] w-[13px] relative"
          width={13}
          height={13}
          sizes="100vw"
          alt=""
          src="/material-symbols-battery-charging-20.svg"
        />
      </div>
      <SingleRestaurantAbout pic={false} />
      <button className="cursor-pointer [border:none] p-0 bg-[transparent] !!m-[0 important] absolute top-[30px] left-[16px] flex items-start isolate">
        <div className="w-[328px] !!m-[0 important] absolute right-[-288px] bottom-[-38px] flex items-center justify-between gap-5 z-[0] shrink-0">
          <div className="flex flex-col items-start gap-1">
            <div className="flex items-center justify-center">
              <div className="relative text-sm tracking-[0.5px] font-['Product_Sans_Medium'] text-foundation-red-red-500 text-center">
                Deliver to
              </div>
            </div>
            <div className="flex items-center gap-2">
              <b className="relative text-base tracking-[0.5px] font-['Product_Sans'] text-[#000] text-center">
                Athi river
              </b>
              <Image
                className="h-4 w-4 relative"
                loading="lazy"
                width={16}
                height={16}
                sizes="100vw"
                alt=""
                src="/chevron-down.svg"
              />
            </div>
          </div>
          <Image
            className="cursor-pointer [border:none] p-0 bg-[transparent] h-6 w-6"
            width={24}
            height={24}
            sizes="100vw"
            alt=""
            src="/Frame-61.svg"
          />
        </div>
        <Image
          className="h-full w-full absolute !!m-[0 important] right-[-8px] bottom-[-18px] z-[1] shrink-0"
          width={48}
          height={48}
          sizes="100vw"
          alt=""
          src="/x-circle.svg"
        />
        <Image
          className="cursor-pointer [border:none] p-0 bg-[transparent] h-10 w-10 relative z-[3] shrink-0"
          width={40}
          height={40}
          sizes="100vw"
          alt=""
          src="/Group-834.svg"
          onClick={onGroupIconClick}
        />
      </button>
    </section>
  );
};

export default FrameComponent2;
