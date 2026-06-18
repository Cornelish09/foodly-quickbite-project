"use client";
import type { NextPage } from "next";
import { useMemo, type CSSProperties, useCallback } from "react";
import Image from "next/image";

export type NavbarType = {
  className?: string;

  /** Variant props */
  dest?: CSSProperties["dest"];

  /** Style props */
  navbarPosition?: CSSProperties["position"];
  navbarTop?: CSSProperties["top"];
  navbarLeft?: CSSProperties["left"];
  jamhomeIconBorder?: CSSProperties["border"];
  jamhomeIconPadding?: CSSProperties["padding"];
  jamhomeIconBackgroundColor?: CSSProperties["backgroundColor"];
  searchIconBorder?: CSSProperties["border"];
  searchIconPadding?: CSSProperties["padding"];
  searchIconBackgroundColor?: CSSProperties["backgroundColor"];
  listOrderedIconBorder?: CSSProperties["border"];
  listOrderedIconPadding?: CSSProperties["padding"];
  listOrderedIconBackgroundColor?: CSSProperties["backgroundColor"];
  userIconBorder?: CSSProperties["border"];
  userIconPadding?: CSSProperties["padding"];
  userIconBackgroundColor?: CSSProperties["backgroundColor"];
};

const Navbar: NextPage<NavbarType> = ({
  className = "",
  dest = "home",
  navbarPosition,
  navbarTop,
  navbarLeft,
  jamhomeIconBorder,
  jamhomeIconPadding,
  jamhomeIconBackgroundColor,
  searchIconBorder,
  searchIconPadding,
  searchIconBackgroundColor,
  listOrderedIconBorder,
  listOrderedIconPadding,
  listOrderedIconBackgroundColor,
  userIconBorder,
  userIconPadding,
  userIconBackgroundColor,
}) => {
  const navbarStyle: CSSProperties = useMemo(() => {
    return {
      position: navbarPosition,
      top: navbarTop,
      left: navbarLeft,
    };
  }, [navbarPosition, navbarTop, navbarLeft]);

  const jamhomeIconStyle: CSSProperties = useMemo(() => {
    return {
      border: jamhomeIconBorder,
      padding: jamhomeIconPadding,
      backgroundColor: jamhomeIconBackgroundColor,
    };
  }, [jamhomeIconBorder, jamhomeIconPadding, jamhomeIconBackgroundColor]);

  const searchIconStyle: CSSProperties = useMemo(() => {
    return {
      border: searchIconBorder,
      padding: searchIconPadding,
      backgroundColor: searchIconBackgroundColor,
    };
  }, [searchIconBorder, searchIconPadding, searchIconBackgroundColor]);

  const listOrderedIconStyle: CSSProperties = useMemo(() => {
    return {
      border: listOrderedIconBorder,
      padding: listOrderedIconPadding,
      backgroundColor: listOrderedIconBackgroundColor,
    };
  }, [
    listOrderedIconBorder,
    listOrderedIconPadding,
    listOrderedIconBackgroundColor,
  ]);

  const userIconStyle: CSSProperties = useMemo(() => {
    return {
      border: userIconBorder,
      padding: userIconPadding,
      backgroundColor: userIconBackgroundColor,
    };
  }, [userIconBorder, userIconPadding, userIconBackgroundColor]);

  const onTabClick = useCallback(() => {
    // Please sync "Search food" to the project
  }, []);

  return (
    <footer
      className={`absolute top-[823px] left-[0px] bg-grey-white w-[360px] flex items-center justify-between py-6 px-4 box-border gap-3.5 ${className}`}
      style={navbarStyle}
    >
      <button className="cursor-pointer [border:none] py-2 px-3 bg-foundation-red-red-50 rounded-lg flex flex-col items-center gap-1">
        <Image
          className="cursor-pointer [border:none] p-0 bg-[transparent] w-6 h-6 relative"
          width={24}
          height={24}
          sizes="100vw"
          alt=""
          src="/jam-home.svg"
          style={jamhomeIconStyle}
        />
        <div className="relative text-sm tracking-[0.02em] font-medium font-['Red_Hat_Text'] text-foundation-red-red-500 text-left">
          Home
        </div>
      </button>
      <button
        className="cursor-pointer [border:none] py-1 px-3 bg-[transparent] rounded-lg flex flex-col items-center gap-1"
        onClick={onTabClick}
      >
        <Image
          className="cursor-pointer [border:none] p-0 bg-[transparent] w-6 h-6 relative"
          width={24}
          height={24}
          sizes="100vw"
          alt=""
          src="/search.svg"
          style={searchIconStyle}
        />
        <div className="relative text-sm tracking-[0.02em] font-medium font-['Red_Hat_Text'] text-grey-grey-600 text-left">
          Search
        </div>
      </button>
      <button className="cursor-pointer [border:none] py-1 px-3 bg-[transparent] rounded-lg flex flex-col items-center gap-1">
        <Image
          className="cursor-pointer [border:none] p-0 bg-[transparent] w-6 h-6 relative"
          width={24}
          height={24}
          sizes="100vw"
          alt=""
          src="/list-ordered.svg"
          style={listOrderedIconStyle}
        />
        <div className="relative text-sm tracking-[0.02em] font-medium font-['Red_Hat_Text'] text-grey-grey-600 text-left">
          Orders
        </div>
      </button>
      <button className="cursor-pointer [border:none] py-1 px-3 bg-[transparent] rounded-lg flex flex-col items-center gap-1">
        <Image
          className="cursor-pointer [border:none] p-0 bg-[transparent] w-6 h-6 relative"
          width={24}
          height={24}
          sizes="100vw"
          alt=""
          src="/user.svg"
          style={userIconStyle}
        />
        <div className="relative text-sm tracking-[0.02em] font-medium font-['Red_Hat_Text'] text-grey-grey-600 text-left">
          Account
        </div>
      </button>
    </footer>
  );
};

export default Navbar;
