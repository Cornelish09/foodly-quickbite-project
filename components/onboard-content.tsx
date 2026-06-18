import type { NextPage } from "next";

export type OnboardContentType = {
  className?: string;
  caption?: string;
  title?: string;
};

const OnboardContent: NextPage<OnboardContentType> = ({
  className = "",
  caption = "Get fresh & healthy meals whenever and wherever",
  title = "Satisfy your cravings with ease",
}) => {
  return (
    <div
      className={`bg-grey-white flex flex-col items-center text-center text-2xl text-grey-grey-900 font-['Red_Hat_Text'] ${className}`}
    >
      <div className="flex flex-col items-center gap-6">
        <h3 className="m-0 w-[272px] relative text-[length:inherit] tracking-[0.15px] leading-[150%] font-bold font-[inherit] inline-block">
          {title}
        </h3>
        <div className="w-[266px] relative text-base tracking-[0.04em] leading-[150%] font-medium text-grey-grey-600 inline-block">
          {caption}
        </div>
      </div>
    </div>
  );
};

export default OnboardContent;
