import { useRef, useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

// Animation Variants
const headingVariant = {
  hidden: { opacity: 0, y: -50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const subheadingVariant = {
  hidden: { opacity: 0, y: -50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const cardVariant = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

const Testimonials = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [swiperInstance, setSwiperInstance] = useState(null);

  useEffect(() => {
    if (swiperInstance && prevRef.current && nextRef.current) {
      swiperInstance.params.navigation.prevEl = prevRef.current;
      swiperInstance.params.navigation.nextEl = nextRef.current;
      swiperInstance.navigation.init();
      swiperInstance.navigation.update();
    }
  }, [swiperInstance]);

  return (
    <section id="testimonials" className="dark:bg-gray-200 dark:text-[#154367] relative py-10">
      <div className="relative z-10">
        <motion.h3
          variants={headingVariant}
           initial="hidden"
  whileInView="visible"
          className="text-[#154367] text-2xl md:text-4xl font-semibold uppercase text-center"
        >
          <span className="bg-gradient-to-r from-[#DAA520] via-[#FFD700] to-[#B8860B] bg-clip-text text-transparent font-bold tracking-wider">
            REAL STORIES, REAL SMILES
          </span>
        </motion.h3>

        <motion.h2
          variants={subheadingVariant}
           initial="hidden"
  whileInView="visible"
          className="text-lg md:text-xl font-bold text-center text-[#154367] leading-snug hidden md:block mt-2 md:mb-10 mb-5"
        >
          See the Transformation Through Our Patient Success Stories
        </motion.h2>
      </div>

      <div className="relative container mx-auto px-4">
        {/* Left Arrow */}
        <button
          ref={prevRef}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 p-2 bg-slate-700 rounded-full hover:bg-yellow-500 text-white transition"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Swiper Slider */}
        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={1}
          onSwiper={setSwiperInstance}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {[1, 2, 3, 4].map((num) => (
            <SwiperSlide key={num}>
              <motion.div
                variants={cardVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="flex flex-col max-w-sm mx-auto my-6 shadow-lg shadow-black/40 rounded-b-lg"
              >
                <div className="px-4 py-12 rounded-t-lg sm:px-8 md:px-12 dark:bg-gray-50">
                  <p className="relative px-6 py-1 text-lg italic text-center dark:text-[#154367]">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor"
                      className="w-8 h-8 dark:text-[#154367]" viewBox="0 0 512 512">
                      <path d="M232,246.857V16H16V416H54.4ZM48,48H200V233.143L48,377.905Z"></path>
                      <path d="M280,416h38.4L496,246.857V16H280ZM312,48H464V233.143L312,377.905Z"></path>
                    </svg>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor"
                      className="absolute right-0 w-8 h-8 dark:text-[#154367]" viewBox="0 0 512 512">
                      <path d="M280,185.143V416H496V16H457.6ZM464,384H312V198.857L464,54.1Z"></path>
                      <path d="M232,16H193.6L16,185.143V416H232ZM200,384H48V198.857L200,54.1Z"></path>
                    </svg>
                  </p>
                </div>
                <div className="flex flex-col items-center justify-center p-8 rounded-b-lg dark:bg-[#154367] dark:text-gray-50">
                  <img
                    src={`/public/img/Gallery/1.webp`}
                    alt=""
                    className="w-20 h-20 mb-2 -mt-16 bg-center bg-cover rounded-full"
                  />
                  <p className="text-xl font-semibold leading-tight">Distinctio Animi</p>
                  <p className="text-sm uppercase">Aliquam illum</p>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Right Arrow */}
        <button
          ref={nextRef}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 p-2 bg-slate-700 rounded-full hover:bg-yellow-500 text-white transition"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
};

export default Testimonials;
