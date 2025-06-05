import React, { useState } from "react";
import { motion } from "framer-motion";

const Accordion = () => {
  return (
    <section id="faqs" className="relative z-8 overflow-hidden bg-[#154367] pb-12 md:px-20 px-6 pt-20 dark:bg-dark lg:pb-[90px] lg:pt-[60px]">
      <div className="absolute inset-0 z-0">
        <img
          src="/img/star_back.png"
          alt="Dental background"
          className="w-full h-full object-cover opacity-30"
        />
      </div>
      <div className="relative z-10 container mx-auto">
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4">
          <div className="relative z-10">
    <h3 className="text-[#154367] text-2xl md:text-4xl font-semibold uppercase text-center">
      <span className="bg-gradient-to-r from-[#DAA520] via-[#FFD700] to-[#B8860B] bg-clip-text text-transparent font-bold tracking-wider">
        
      Got Questions? We’ve Got Answers!
      </span>
    </h3>
    <div className="mt-2 mb-10">
      <h2 className="text-lg md:text-xl font-bold text-center text-white/80 leading-snug hidden md:block">
     Your concerns, answered with clarity and care.
      </h2>
    </div>
  </div>
          </div>
        </div>

        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4 lg:w-1/2">
            {leftItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <AccordionItem header={item.header} text={item.text} />
              </motion.div>
            ))}
          </div>
          <div className="w-full px-4 lg:w-1/2">
            {rightItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <AccordionItem header={item.header} text={item.text} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Accordion;

const AccordionItem = ({ header, text }) => {
  const [active, setActive] = useState(false);

  const handleToggle = (e) => {
    e.preventDefault();
    setActive((prev) => !prev);
  };

  return (
    <div className="group mb-6 w-full rounded-lg bg-white/70 p-2 md:p-4 border-2 border-slate-700  transition-all border-gradient">
      <button
        className="flex w-full text-left items-center justify-between"
        onClick={handleToggle}
      >
        <div className="flex items-center">
          <div className="mr-4 flex h-8 w-8 items-center justify-center rounded-lg ">
            <svg
              className={`transition-transform duration-300 ${active ? "rotate-180" : ""}`}
              width="17"
              height="10"
              viewBox="0 0 17 10"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M7.3 8.4L7.3 8.4C7.6 8.7 8 8.9 8.4 8.9C8.8 8.9 9.2 8.7 9.5 8.4L15.8 2.7C16.1 2.4 16.2 1.8 15.8 1.4C15.5 1.1 14.9 1 14.5 1.4L8.4 7L2.3 1.4C1.9 1.1 1.4 1.1 1 1.4C0.7 1.8 0.7 2.3 1.1 2.7L7.3 8.4Z" />
            </svg>
          </div>
          <h4 className="text-base md:text-lg font-semibold text-black ">
            {header}
          </h4>
        </div>
      </button>
      {active && (
        <div className="pl-12 mt-3 text-sm md:text-base leading-relaxed text-black transition-all">
          {text}
        </div>
      )}
    </div>
  );
};

// Data Arrays
const leftItems = [
  {
    header: "Do you accept walk-in appointments?",
    text: "Yes, but we recommend booking in advance to minimize wait times.",
  },
  {
    header: " How often should I visit a dentist?",
    text: "Ideally, every 6 months for routine checkups and cleaning.",
  },
  {
    header: "Is root canal treatment painful?",
    text: " No, root canal treatment is not painful. With modern techniques and local anesthesia, most patients feel little to no discomfort during the procedure.",
  },
  
];

const rightItems = [
  {
    header: "Do you offer cosmetic treatments?",
    text: "Absolutely! From veneers to smile designing, we help you smile with confidence.",
  },
  {
    header: "Do you treat children?",
    text: "Yes, we provide gentle and friendly dental care for children of all ages to ensure a positive experience and healthy smile from an early age.",
  },
  {
    header: "How do I book an appointment?",
    text: "You can call us, WhatsApp, or use our contact form. We'll confirm your appointment promptly.",
  },
  
];
