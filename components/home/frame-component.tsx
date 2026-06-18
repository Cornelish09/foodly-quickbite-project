import type { NextPage } from "next";
import AppBar from "./app-bar";

export type FrameComponentType = {
  className?: string;
};

const FrameComponent: NextPage<FrameComponentType> = ({ className = "" }) => {
  return (
    <section
      className={`flex flex-col items-start text-center text-base text-grey-grey-900 font-['Red_Hat_Text'] ${className}`}
    >
      {/*
        SystemBar (titik hijau) DIHAPUS dari sini.
        AppBar sekarang langsung di paling atas — nempel ke tepi layar.
      */}
      <AppBar
        type="Variant3"
        location1="Athi river"
        type1="Variant3"
        noInCart="5"
      />
    </section>
  );
};

export default FrameComponent;