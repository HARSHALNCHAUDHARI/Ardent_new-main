import React, { useRef, useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import 'swiper/css';
import 'swiper/css/navigation';
import back from "/public/img/star_back.png";

const images = [
  '/img/Gallery/1.webp',
  '/img/Gallery/2.webp',
  '/img/Gallery/3.webp',
  '/img/Gallery/4.webp',
  '/img/Gallery/5.webp',
  '/img/Gallery/6.webp',
  '/img/Gallery/7.webp',
  '/img/Gallery/8.webp',
  '/img/Gallery/9.webp',
  '/img/Gallery/10.webp',
  '/img/Gallery/11.webp',
  '/img/Gallery/12.webp',
  '/img/Gallery/13.webp',
  '/img/Gallery/14.webp',
  '/img/Gallery/15.webp',
  '/img/Gallery/16.webp',
  '/img/Gallery/17.webp',
  '/img/Gallery/18.webp',
  '/img/Gallery/19.webp',
  '/img/Gallery/20.webp',
  '/img/Gallery/21.webp',
  '/img/Gallery/22.webp',

];

// Animation variants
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

const subheadingVariant = {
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

const cardVariant = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: 'easeOut',
    },
  },
};

const PatientGallery = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [swiperInstance, setSwiperInstance] = useState(null);

  useEffect(() => {
    if (swiperInstance && prevRef.current && nextRef.current) {
      swiperInstance.params.navigation.prevEl = prevRef.current;
      swiperInstance.params.navigation.nextEl = nextRef.current;
      swiperInstance.navigation.destroy(); // reset
      swiperInstance.navigation.init();    // re-init
      swiperInstance.navigation.update();  // update
    }
  }, [swiperInstance]);

  return (
    <section id="gallery" className="relative py-12 px-2 md:px-20 bg-[#154367]">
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
  whileInView="visible"
          className="text-[#154367] text-2xl md:text-4xl font-semibold uppercase text-center mb-5 md:mb-2"
        >
          <span className="bg-gradient-to-r from-[#DAA520] via-[#FFD700] to-[#B8860B] bg-clip-text text-transparent font-bold tracking-wider">
            Smile Transformations at Ardent Smiles
          </span>
        </motion.h3>

        <motion.h2
          variants={subheadingVariant}
           initial="hidden"
  whileInView="visible"
          className="hidden md:block mt-2 mb-10 text-lg md:text-xl font-bold text-center text-white/80 leading-snug"
        >
          Stories that inspire confidence in your next dental visit.
        </motion.h2>
      </div>

      <div className="relative z-10 flex items-center justify-center gap-4">
        {/* Custom Prev Arrow */}
        <button
          ref={prevRef}
          className="z-10 p-2 bg-slate-700 rounded-full hover:bg-yellow-500 text-white transition"
        >
          <ChevronLeft size={24} />
        </button>

        <Swiper
          modules={[Navigation]}
          onSwiper={setSwiperInstance}
          spaceBetween={20}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
          className="w-full"
        >
          {images.map((src, index) => (
            <SwiperSlide key={index}>
              <motion.div
  variants={cardVariant}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.3 }}
  className="border-4 border-gradient rounded-lg overflow-hidden transition-transform duration-300 shadow-md"
>
  <img
    src={src}
    alt={`Patient ${index + 1}`}
    className="w-full h-90 object-cover hover:scale-105"
/>
</motion.div>

            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Next Arrow */}
        <button
          ref={nextRef}
          className="z-10 p-2 bg-slate-700 rounded-full hover:bg-yellow-500 text-white transition"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
};

export default PatientGallery;
