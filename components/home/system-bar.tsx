import type { NextPage } from "next";
import { type CSSProperties } from "react";

export type SystemBarType = {
  className?: string;

  /** Variant props */
  type?: CSSProperties["type"];
};

const SystemBar: NextPage<SystemBarType> = ({
  className = "",
  type = "con mode",
}) => {
  return (
    <header
      className={`w-[360px] h-6 bg-grey-white overflow-hidden shrink-0 flex items-start py-2 px-44 box-border z-[2] ${className}`}
    >
      <div className="h-2 w-2 relative rounded-[50%] bg-green-green-500" />
    </header>
  );
};

export default SystemBar;
