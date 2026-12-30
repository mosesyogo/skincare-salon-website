"use client";

import { useContext } from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { CursorContext } from "@/components/CursorContext";
import Form from "@/components/Form";

const contactInfo = [
  {
    title: "Address",
    icon: FaMapMarkerAlt,
    lines: ["Ngong Road, Kilimani", "Nairobi, Kenya"],
  },
  {
    title: "Phone number",
    icon: FaPhoneAlt,
    lines: ["Phone: +254 712 345 678", "WhatsApp: +254 700 000 000"],
  },
  {
    title: "Email address",
    icon: FaEnvelope,
    lines: ["info@youremail.com", "support@youremail.com"],
  },
];

const Contact = () => {
  const { mouseEnterHandler, mouseLeaveHandler } = useContext(CursorContext);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { delay: 2 } }}
      className="min-h-screen xl:h-screen xl:min-h-0 flex items-center overflow-x-hidden xl:overflow-hidden"
    >
      <div className="container mx-auto pt-48 pb-12 xl:pt-40 xl:pb-4">
        <div className="flex flex-col gap-12 xl:flex-row h-full">
          {/* text */}
          <motion.div
            onMouseEnter={mouseEnterHandler}
            onMouseLeave={mouseLeaveHandler}
            initial={{ opacity: 0, x: -60 }}
            animate={{
              opacity: 1,
              x: 0,
              transition: { delay: 2, duration: 0.8, ease: "easeInOut" },
            }}
            className="flex-1 flex flex-col justify-center"
          >
            <h3 className="h3 mb-8 xl:mb-5 text-center xl:text-left">
              Contact info
            </h3>

            {/* items */}
            <div className="flex flex-col items-center xl:items-start gap-12 xl:gap-6">
              {contactInfo.map(({ title, icon: Icon, lines }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="w-[36px] h-[36px] flex items-center justify-center">
                    <Icon className="text-3xl text-accent" />
                  </div>
                  <div className="pt-1 flex-1">
                    <h4 className="h4 mb-2">{title}</h4>
                    <div className="flex flex-col gap-1">
                      {lines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* form */}
          <motion.div
            onMouseEnter={mouseEnterHandler}
            onMouseLeave={mouseLeaveHandler}
            initial={{ opacity: 0, x: 60 }}
            animate={{
              opacity: 1,
              x: 0,
              transition: { delay: 2.4, duration: 0.8, ease: "easeInOut" },
            }}
            className="flex-1"
          >
            <div className="bg-[#f0cfbc] w-full max-w-[580px] p-10 xl:p-6 mx-auto xl:mx-0">
              <h3 className="h3 mb-8 xl:mb-3 xl:text-[28px] xl:leading-[34px] text-center">
                Get in touch
              </h3>
              <Form />
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;