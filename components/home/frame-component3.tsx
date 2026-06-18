import type { NextPage } from "next";
import TitleLink from "./title-link";
import BigHotelCard from "./big-hotel-card";

export type FrameComponent3Type = {
  className?: string;
};

const FrameComponent3: NextPage<FrameComponent3Type> = ({ className = "" }) => {
  return (
    <section
      className={`flex flex-col items-start pt-0 px-0 pb-[23px] box-border gap-2 max-w-full text-left text-lg text-main-color font-['Red_Hat_Text'] ${className}`}
    >
      <TitleLink
        type="normal text"
        showLink
        link="See all"
        title="Popular hotels"
        youveToOrderColor="#d42323"
      />
      <div className="flex items-start py-0 px-4 box-border max-w-full">
        <BigHotelCard
          pic={false}
          rating="4.2"
          deliveryFee="Free"
          cuisines="Thai food"
          time="32 min"
          hotelName="Silver Inn"
          frame1292="/Frame-12921.svg"
          freeDeliveryFor3="Thai food"
          freeDeliveryFor4="Thai food"
        />
      </div>
    </section>
  );
};

export default FrameComponent3;
