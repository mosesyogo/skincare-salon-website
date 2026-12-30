"use client";

import { useContext } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { CursorContext } from "@/components/CursorContext";

const treatments = [
  {
    title: "Classic Facial",
    text: "Deep cleansing, exfoliation and hydration for a refreshed complexion",
  },
  {
    title: "Chemical Peel",
    text: "Exfoliating treatment to improve skin texture and tone",
  },
  {
    title: "Eyebrow Waxing/Shaping",
    text: "Precise waxing and shaping for neat, well-defined brows",
  },
  {
    title: "HydraFacial",
    text: "Multi-step treatment for instant hydration and glow",
  },
];

const Treatments = () => {
  const { mouseEnterHandler, mouseLeaveHandler } = useContext(CursorContext);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { delay: 2 } }}
      className="min-h-screen xl:h-screen xl:min-h-0 flex items-center overflow-x-hidden xl:overflow-hidden"
    >
      <div className="container mx-auto flex items-center pt-48 pb-12 xl:pt-40 xl:pb-8">
        <div className="w-full h-full flex items-center justify-between">
          {/* text */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{
              opacity: 1,
              x: 0,
              transition: { delay: 2, duration: 0.8, ease: "easeInOut" },
            }}
            onMouseEnter={mouseEnterHandler}
            onMouseLeave={mouseLeaveHandler}
            className="flex flex-col items-start xl:max-w-[650px] text-center xl:text-left mx-auto"
          >
            <h2 className="h2 mb-6 xl:mb-3 xl:text-[40px] xl:leading-[46px] mx-auto xl:mx-0 max-w-[540px] xl:max-w-none">
              Indulge in our Luxurious Treatments
            </h2>
            <p className="lead xl:text-base xl:mb-4 max-w-[600px] mx-auto xl:mx-0">
              Tailored skincare solutions for a healthy complexion, offering
              customized care for radiant skin
            </p>

            {/* items */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px] xl:gap-y-3 mb-14 xl:mb-5 mx-auto xl:mx-0">
              {treatments.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col justify-center items-center xl:items-start"
                >
                  <div className="flex items-center gap-[12px] mb-2 xl:mb-1">
                    <div className="w-[14px] h-[14px] bg-accent rounded-tl-[28px] rounded-bl-[28px] rounded-br-[22px] rounded-tr-[4px]"></div>
                    <h3 className="text-2xl">{item.title}</h3>
                  </div>
                  <p className="pl-6 text-[15px]">{item.text}</p>
                </div>
              ))}
            </div>

            {/* btn */}
            <button className="btn mx-auto xl:mx-0 xl:h-[48px]!">
              Discover more
            </button>
          </motion.div>

          {/* image */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{
              opacity: 1,
              x: 0,
              transition: { delay: 2.4, duration: 0.8, ease: "easeInOut" },
            }}
            onMouseEnter={mouseEnterHandler}
            onMouseLeave={mouseLeaveHandler}
            className="hidden xl:flex shrink-0 w-[45vh] h-[62vh] relative"
          >
            <Image
              src="/assets/treatments/img.jpg"
              fill
              sizes="(min-width: 1200px) 45vh, 1px"
              quality={100}
              alt=""
              className="object-contain"
            />
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Treatments;