import React, { useState, useEffect, useRef } from 'react';
import back from "/public/img/star_back.png";
import { motion, useInView } from 'framer-motion';

import {
  ShieldCheck,
  Sparkles,
  Smile,
  RefreshCcw,
  AlertTriangle,
  Baby,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const Card = () => {
  const cards = [
    {
      title: 'Restorative Services',
      icon: <RefreshCcw size={36} className="text-emerald-600" />,
      desc: 'Root Canal, Cosmetic Fillings, Crowns & Bridges, Implants, Partial & Full Dentures, Full Mouth Rehabilitation',
    },
    {
      title: 'Emergency Care',
      icon: <AlertTriangle size={36} className="text-red-500" />,
      desc: 'Toothache relief, Broken tooth, Knocked-out tooth, Bleeding control, Swelling treatment, Abscess drainage',
    },
    {
      title: 'Pediatric Dentistry',
      icon: <Baby size={36} className="text-violet-600" />,
      desc: 'First visit, Teething help, Habit control, Fluoride care, Sealant protection, Gentle cleaning',
    },
    {
      title: 'Preventive Care',
      icon: <ShieldCheck size={36} className="text-blue-700" />,
      desc: 'Gum Disease Treatments, Kids Dentistry',
    },
    {
      title: 'Cosmetic Dentistry',
      icon: <Sparkles size={36} className="text-pink-600" />,
      desc: 'Laminates, Veneers, Teeth Whitening, Smile Designing/Smile Makeover',
    },
    {
      title: 'Orthodontics',
      icon: <Smile size={36} className="text-amber-500" />,
      desc: 'Orthodontic braces, Aligners, Mouth Guards',
    },
  ];

  const [startIndex, setStartIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      setCardsPerView(window.innerWidth < 768 ? 1 : 3);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handlePrev = () => {
    setStartIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setStartIndex((prev) =>
      Math.min(prev + 1, cards.length - cardsPerView)
    );
  };

  const visibleCards = cards.slice(startIndex, startIndex + cardsPerView);

  const headingVariant = {
    hidden: { opacity: 0, y: -50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  const cardContainerVariant = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const cardItemVariant = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: 'easeInOut',
      },
    },
  };

  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <div
      id="services"
      ref={sectionRef}
      className="relative container xl:max-w-screen mx-auto px-4 py-12 bg-[#154367] text-white"
    >
      <div className="absolute inset-0 z-0">
        <img
          src={back}
          alt="Dental background"
          className="w-full h-full object-cover opacity-30"
        />
      </div>

      <div className="relative z-10">
        <motion.h3
          variants={headingVariant}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="text-[#154367] text-2xl md:text-4xl font-semibold uppercase text-center mb-5 md:mb-2"
        >
          <span className="bg-gradient-to-r from-[#DAA520] via-[#FFD700] to-[#B8860B] bg-clip-text text-transparent font-bold tracking-wider">
            Comprehensive Dental Care Under One Roof
          </span>
        </motion.h3>

        <motion.h2
          variants={headingVariant}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="text-[#154367] text-2xl md:text-4xl font-semibold uppercase text-center"
        >
          <h2 className="hidden md:block text-lg md:text-xl font-bold text-center text-white/80 leading-snug md:mb-10">
            From routine checkups to full-mouth makeovers — we’ve got you covered.
          </h2>
        </motion.h2>
      </div>

      <div className="relative z-10 flex items-center justify-center gap-4">
        <button
          onClick={handlePrev}
          disabled={startIndex === 0}
          className="p-2 bg-slate-700 rounded-full disabled:opacity-30 hover:bg-yellow-500 transition"
        >
          <ChevronLeft size={24} />
        </button>

        <motion.div
          className="flex gap-8 overflow-hidden"
          variants={cardContainerVariant}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {visibleCards.map((card, index) => (
            <motion.div
              key={index}
              variants={cardItemVariant}
              className="w-90 h-80 bg-black/20 border border-gradient p-4 shadow-lg hover:shadow-pink-500/50 transition-all duration-500"
            >
              <div className="flex flex-col gap-5 text-slate-100">
                <div className="flex items-center gap-3">
                  {card.icon}
                  <h3 className="text-xl font-semibold">{card.title}</h3>
                </div>
                <ul className="text-slate-300 text-sm leading-relaxed list-disc list-inside space-y-1">
                  {card.desc.split(',').map((item, i) => (
                    <li key={i}>{item.trim()}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <button
          onClick={handleNext}
          disabled={startIndex + cardsPerView >= cards.length}
          className="p-2 bg-slate-700 rounded-full disabled:opacity-30 hover:bg-yellow-500 transition"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default Card;
