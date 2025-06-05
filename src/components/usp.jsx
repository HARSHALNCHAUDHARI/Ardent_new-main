import React, { useEffect, useState } from "react";
import { FiSmile, FiStar } from "react-icons/fi";
import { FaHospital, FaUserMd } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

const HoverDevCards = () => {
  return (
    <div  className="p-4 md:px-20 bg-white">
      <h1 className="text-slate-900 text-3xl md:text-5xl font-bold leading-tight w-fit mx-auto text-center">
        <TypeAnimation
          sequence={["CELEBRATING SUCCESS", 2000]}
          speed={200}
          repeat={Infinity}
          cursor={false}
        />
      </h1>

      <FadeInParagraph text="Counting Our Achievements" />

      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        <Card title="20000+" subtitle="Happy Smiles" href="#" Icon={FiSmile} />
        <Card title="16+" subtitle="Years of Experience" href="#" Icon={FaHospital} />
        <Card title="1000+" subtitle="Dental Implants" href="#" Icon={FaUserMd} />
        <Card title="4.9" subtitle="Google Rating" href="#" Icon={FiStar} />
      </div>
    </div>
  );
};


const FadeInParagraph = ({ text }) => {
  return (
    <motion.p
      className="text-lg md:text-xl font-mono text-center text-slate-800 mb-2"
      initial={{ opacity: 0, y: 30 }} // Starts invisible and below
      animate={{ opacity: 1, y: 0 }}   // Fades in and moves to normal position
      transition={{ duration: 0.8, ease: "easeOut" }} // Smooth transition
    >
      {text}
    </motion.p>
  );
};


// Card Component with Hover Effects
const Card = ({ title, subtitle, Icon, href }) => {
  return (
    <a
      href={href}
      className="w-full p-4 pt-7 md:h-40 rounded border-[1px] border-slate-300 relative overflow-hidden group bg-white transition-transform duration-300 transform hover:scale-105 hover:shadow-xl"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-sky-800 to-sky-950  translate-y-[100%] group-hover:translate-y-[0%] transition-transform duration-300" />

      <Icon className="absolute z-10 -top-12 -right-12 text-9xl text-slate-300 group-hover:text-gray-200 group-hover:rotate-12 transition-transform duration-300 transform group-hover:scale-110" />
      <Icon className="mb-2 text-4xl text-slate-600 group-hover:text-white transition-colors relative z-10 duration-300 transform group-hover:scale-125" />
      <h3 className="font-medium text-3xl text-black group-hover:text-white relative z-10 duration-300 ">
        {title}
      </h3>
      <p className="text-gray-800 group-hover:text-white relative z-10 duration-300 text-xl">
        {subtitle}
      </p>
    </a>
  );
};

export default HoverDevCards;
