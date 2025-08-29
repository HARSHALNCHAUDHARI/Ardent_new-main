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
          <h4 className="text-base md:text-[16px] font-semibold text-black ">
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
    header: "Do you offer sedation for anxious patients?",
    text: "Yes, we understand that some patients feel anxious. We offer sedation options to ensure a comfortable, pain-free, and stress-free experience during procedures.",
  },
  {
    header: " What is your experience with dental implants?",
    text: "Dr. Vivek has extensive experience in the surgical placement of dental implants. We use advanced techniques and high-quality materials to ensure a safe and successful procedure with long-lasting results.",
  },
  {
    header: "What is the difference between an oral surgeon and a general dentist?",
    text: " While a general dentist handles a wide range of common dental needs, an oral and maxillofacial surgeon has specialized training in complex procedures involving the jaw, face, and mouth, such as wisdom tooth extraction, dental implants, and corrective jaw surgery. Our expertise ensures we can handle both routine and complex cases with confidence.",
  },
  
];

const rightItems = [
  {
    header: "Do you provide emergency dental services?",
    text: "Yes, we do. For dental emergencies like severe toothaches, avulsed (knocked-out) teeth, or trauma, please call us immediately at 80975 92505. We will do our best to accommodate you as soon as possible.",
  },
  {
    header: "Where is your dental clinic located?",
    text: "Our clinic is located in Nerul, Navi Mumbai, at Shop No. 02, Ground Floor, Shivalik Apartment, Plot No. 220-221, Sector 6. It's easily accessible from major landmarks in the area.",
  },
  {
    header: "What are your working hours?",
    text: "We are open Monday to Saturday from 10:00 AM to 8:00 PM, and on Sunday from 10:00 AM to 2:00 PM. We recommend calling in advance to confirm a specific time.",
  },
  
];
