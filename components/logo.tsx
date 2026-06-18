import type { NextPage } from "next";
import { type CSSProperties } from "react";
import Image from "next/image";

export type LogoType = {
  className?: string;

  /** Variant props */
  property1?: CSSProperties["property1"];
};

const Logo: NextPage<LogoType> = ({
  className = "",
  property1 = "fill center",
}) => {
  return (
    <div className={`h-10 w-10 relative ${className}`}>
      <Image
        className="absolute h-full w-full top-[0%] right-[0%] bottom-[0%] left-[0%] max-w-full overflow-hidden max-h-full"
        width={40}
        height={40}
        sizes="100vw"
        alt=""
        src="/logo-no-inner-shape.svg"
      />
    </div>
  );
};

export default Logo;
