import type { NextPage } from "next";
import SystemBar from "./system-bar";
import AppBar from "./app-bar";

export type AppBar1Type = {
  className?: string;
};

const AppBar1: NextPage<AppBar1Type> = ({ className = "" }) => {
  return (
    <section
      className={`flex flex-col items-start text-center text-2xl text-[#0d0d0d] font-['Red_Hat_Text'] ${className}`}
    >
      <SystemBar type="dev ready" />
      <AppBar
        type="Default"
        showLeftIcon
        showTitle
        showRightIcon
        title="Restaurants"
      />
    </section>
  );
};

export default AppBar1;
