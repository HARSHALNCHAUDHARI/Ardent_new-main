import { useRef, useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

import img1 from "/public/img/test2.png";
import img2 from "/public/img/test6.jpeg";
import img3 from "/public/img/test3.png";
import img4 from "/public/img/test7.jpeg";
import img5 from "/public/img/test4.png";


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

const testimonialsData = [
  {
    name: "Nikhil Patil",
    image: img1,
    review:
      "I had an amazing experience at Ardent Smiles! From the moment I walked in, I felt completely at ease. The clinic is beautifully designed—calm, clean, and very welcoming. Dr. Vivek Jaiswar is truly the best dentist in Nerul. He took the time to explain my treatment options in detail and made sure I was comfortable every step of the way. I came in with severe tooth pain, and the painless root canal treatment I received was nothing short of excellent. The technology used is very advanced, and the hygiene protocols are top-notch. My sister also had a dental implant at Ardent Smiles, and the results were amazing—natural-looking and completely hassle-free! If you’re looking for a dental clinic in Navi Mumbai that offers expert care, empathy, and affordable treatment, I highly recommend Ardent Smiles.",
  },
  {
    name: "Ayushi Mangulkar",
    image: img2,
    review:
      "Absolutely loved my experience at Ardent Dental Clinic!🌟 The staff were super friendly and made me feel at ease. Dr Vivek was knowledgeable, gentle, and explained everything clearly. Highly recommend for top-notch care and a smile you'll love! 😊👍 5/5 stars!",
  },
  {
    name: "Deepak Shaha",
    image: img3,
    review:
      "Dental visits always gave me anxiety, especially with the buzzing tools and long procedures. But my experience at Ardent Smiles completely changed that. The dentist had a calming presence and ensured I was comfortable throughout my root canal. The process was smoother than I imagined, and the follow-up care was excellent too. I finally feel like I’ve found a dental clinic I can trust for the long term.",
  },
  {
    name: "Mansi Deshpande",
    image: img4,
    review:
      "Great experience! Dr. Jaiswar’s calm approach and 4+ years of MDS expertise made my treatment smooth and stress-free. Definitely a go-to dentist in Navi Mumbai.",
  },
  {
    name: "Matthew Luke ",
    image: img5,
    review:
      "My daughter had been complaining about tooth pain for a few days, so we finally decided to visit a nearby dental clinic in Nerul and that’s how we found Ardent Smiles. Dr. Vivek was fantastic with her, gentle, kind, and extremely professional. He made sure she felt safe and relaxed throughout the entire procedure. It’s rare to find a dentist who can treat both kids and adults with such genuine care. Now, our whole family trusts him for all our dental needs.",
  },
];

// Helper to trim review text
const truncateText = (text, wordLimit = 16) => {
  const words = text.split(' ');
  if (words.length <= wordLimit) return text;
  return words.slice(0, wordLimit).join(' ') + '...';
};

const Testimonials = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [showFullReview, setShowFullReview] = useState(Array(testimonialsData.length).fill(false));

  useEffect(() => {
    if (swiperInstance && prevRef.current && nextRef.current) {
      swiperInstance.params.navigation.prevEl = prevRef.current;
      swiperInstance.params.navigation.nextEl = nextRef.current;
      swiperInstance.navigation.init();
      swiperInstance.navigation.update();
    }
  }, [swiperInstance]);

  const toggleReview = (index) => {
    const updated = [...showFullReview];
    updated[index] = !updated[index];
    setShowFullReview(updated);
  };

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
        <button
          ref={prevRef}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 p-2 bg-slate-700 rounded-full hover:bg-yellow-500 text-white transition"
        >
          <ChevronLeft size={24} />
        </button>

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
          {testimonialsData.map((testimonial, index) => (
            <SwiperSlide key={index}>
             <motion.div
  variants={cardVariant}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.2 }}
  className="flex flex-col max-w-sm mx-auto my-6 shadow-lg shadow-black/40 rounded-b-lg"
>
  <div className="px-4 py-8 min-h-[270px] rounded-t-lg sm:px-8 md:px-8 dark:bg-gray-50">  {/* ← This line updated */}
    <p className="relative px-6 py-1 text-lg italic text-center dark:text-[#154367]">

                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-8 h-8 dark:text-[#154367]" viewBox="0 0 512 512">
                      <path d="M232,246.857V16H16V416H54.4ZM48,48H200V233.143L48,377.905Z"></path>
                      <path d="M280,416h38.4L496,246.857V16H280ZM312,48H464V233.143L312,377.905Z"></path>
                    </svg>
                    {!showFullReview[index] ? (
                      <>
                        {truncateText(testimonial.review, 20)}{' '}
                        <button
                          onClick={() => toggleReview(index)}
                          className="text-sm text-[#154367] font-semibold underline hover:text-yellow-600 transition inline"
                        >
                          Read More
                        </button>
                      </>
                    ) : (
                      <>
                        {testimonial.review}{' '}
                        <button
                          onClick={() => toggleReview(index)}
                          className="text-sm text-[#154367] font-semibold underline hover:text-yellow-600 transition inline"
                        >
                          Show Less
                        </button>
                      </>
                    )}
                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="absolute right-0 w-8 h-8 dark:text-[#154367]" viewBox="0 0 512 512">
                      <path d="M280,185.143V416H496V16H457.6ZM464,384H312V198.857L464,54.1Z"></path>
                      <path d="M232,16H193.6L16,185.143V416H232ZM200,384H48V198.857L200,54.1Z"></path>
                    </svg>
                    </p>
  </div>
  <div className="flex flex-col items-center justify-center p-8 rounded-b-lg dark:bg-[#154367] dark:text-gray-50">
    <img
      src={testimonial.image}
      alt={testimonial.name}
      className="w-20 h-20 mb-2 -mt-16 bg-center bg-cover rounded-full"
    />
    <p className="text-xl font-semibold leading-tight">{testimonial.name}</p>
  </div>
</motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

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
