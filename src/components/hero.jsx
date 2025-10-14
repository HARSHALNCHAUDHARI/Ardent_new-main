import React from "react";
import back from "/public/img/hero_back.png";
import { motion } from 'framer-motion';


const Hero = () => {
  const uspItems = [
    { icon: '🦷', number: '5+', text: 'Years Experience' },
    { icon: '😊', number: '5K+', text: 'Happy Patients' },
    { icon: '🏥', number: '50+', text: 'Procedures Offered' },
    { icon: '⭐', number: '4.9', text: 'Rated on Google' },
  ];


  const uspContainer = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.5,
      },
    },
  };
  
  const uspItem = {
    hidden: { opacity: 0, scale: 0.5 },
    show: {
      opacity: 1,
      scale: 1,
      transition: {
        type: 'tween',
        duration: 0.5,
        ease: 'easeInOut',
      },
    },
  };


  const scrollToContactForm = () => {
    const contactForm = document.getElementById("contact");
    if (contactForm) {
      contactForm.scrollIntoView({ behavior: "smooth" });
    }
  };


  return (
    <div id="hero" className="relative w-full h-screen md:h-screen overflow-hidden bg-[#154367]">
      <div className="absolute inset-0 z-0">
        <img
          src={back}
          alt="Dental background"
          className="w-full h-full object-cover opacity-70"
        />
      </div>


      <div className="relative z-10 flex flex-col items-center justify-start md:justify-center w-full h-full px-5 pt-15 md:pt-0">
        <motion.div
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="backdrop-blur-md bg-black/10 border border-white/20 rounded-2xl shadow-xl md:p-14 p-6 text-center transition-all duration-700 ease-in-out max-w-4xl w-full"
        >
          <motion.h1
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-[#DAA520] via-[#FFD700] to-[#B8860B] bg-clip-text text-transparent mb-10 leading-tight md:leading-relaxed"
          >
            Crafting Smiles with Passion
          </motion.h1>


          <motion.p
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-lg md:text-xl text-white/90 mb-6"
          >
            Brighten Your Smile with Professional Care
          </motion.p>


          {/* Call to Action Button with scroll functionality */}
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            onClick={scrollToContactForm}
            className="uiverse-button mx-auto block"
          >
            Book an Appointment
            <span></span>
          </motion.button>
        </motion.div>


        {/* Desktop USP */}
        <motion.div
          variants={uspContainer}
          initial="hidden"
          animate="show"
          className="hidden md:grid grid-cols-4 gap-8 mt-10"
        >
          {uspItems.map((item, index) => (
            <motion.div
              key={index}
              variants={uspItem}
              className="backdrop-blur-md bg-black/10 border border-white/20 p-3 text-white text-center
                hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <div className="text-4xl mb-2">{item.icon}</div>
              <div className="text-2xl font-bold mb-1 bg-gradient-to-r from-[#DAA520] via-[#FFD700] to-[#B8860B] bg-clip-text text-transparent">
                {item.number}
              </div>
              <p className="text-white/90">{item.text}</p>
            </motion.div>
          ))}
        </motion.div>


        {/* Mobile USP */}
        <motion.div
          variants={uspContainer}
          initial="hidden"
          animate="show"
          className="grid md:hidden grid-cols-2 gap-4 mt-8 w-full max-w-md"
        >
          {uspItems.map((item, index) => (
            <motion.div
              key={index}
              variants={uspItem}
              className="backdrop-blur-md bg-white/10 border border-white/20 p-3 text-white text-center
                hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <div className="text-2xl mb-1">{item.icon}</div>
              <div className="text-lg font-bold mb-1 text-yellow-500 bg-clip-text ">
                {item.number}
              </div>
              <p className="text-white/90 text-sm">{item.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};


export default Hero;
