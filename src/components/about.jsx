import React, { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import img1 from "/public/img/clinic/about1.jpeg";
import img2 from "/public/img/clinic/about2.jpeg";
import img3 from "/public/img/clinic/clinic1.jpeg";
import img4 from "/public/img/clinic/clinic2.jpeg";
import img5 from "/public/img/clinic/clinic3.jpeg";
import img6 from "/public/img/clinic/clinic4.jpeg";
import img7 from "/public/img/clinic/clinic5.jpeg";
import img8 from "/public/img/clinic/clinic6.jpeg";

import { ChevronLeft, ChevronRight } from "lucide-react";

const About = () => {
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const isLeftInView = useInView(leftRef, { once: true, amount: 0.3 });
  const isRightInView = useInView(rightRef, { once: true, amount: 0.3 });

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section
      id="about"
      className="flex flex-col lg:flex-row items-center justify-between px-5 py-16 md:p-20 mx-auto bg-gray-200 relative"
    >
      {/* Inline style tag for custom pagination */}
      <style>
        {`
          .custom-mobile-pagination .swiper-pagination-bullet {
            background-color: #FFD700;
            width: 10px;
            height: 10px;
            opacity: 1;
            border-radius: 9999px;
            transition: background-color 0.3s ease, transform 0.3s ease;
          }
          .custom-mobile-pagination .swiper-pagination-bullet-active {
            background-color: #B8860B;
            transform: scale(1.2);
          }
        `}
      </style>

      {/* Heading Section */}
      <motion.div
        ref={leftRef}
        initial={{ opacity: 0, x: -100 }}
        animate={isLeftInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 1, ease: "easeOut" }}
        className="lg:w-1/2 order-1 lg:order-none"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="flex-grow border-t border-yellow-500"></div>
          <h3 className="text-[#154367] md:text-4xl text-2xl font-semibold uppercase text-center">
            <span className="bg-gradient-to-r from-[#DAA520] via-[#FFD700] to-[#B8860B] bg-clip-text text-transparent font-bold">
              Your Trusted Dental Clinic in Nerul, Navi Mumbai
            </span>
          </h3>
          <div className="flex-grow border-t border-yellow-500"></div>
        </div>

        {/* Desktop Description */}
        <div className="hidden lg:block mt-6">
          <p className="text-black mt-6 text-justify">
            Ardent Smiles is a trusted dental clinic in Nerul, Navi Mumbai,
            dedicated to delivering high-quality oral care in a friendly and
            relaxing environment. Under the leadership of{" "}
            <strong>Dr. Vivek Jaiswar</strong>, an experienced Oral & Maxillofacial
            Surgeon, we offer a wide range of dental treatments including
            preventive, cosmetic, restorative, and surgical care.
          </p>
          <p className="text-black mt-4 text-justify">
            Our clinic is equipped with modern dental equipment and a compassionate
            team that ensures every patient feels at ease. At Ardent Smiles, we
            believe in crafting smiles with passion, focusing on personalized care
            that meets your unique needs and goals.
          </p>
          <p className="text-black mt-4 text-justify">
            Whether it’s a routine check-up or a more advanced dental procedure,
            Ardent Smiles is your one-stop destination for reliable and comfortable
            dental care.
          </p>
          <p className="text-black mt-4 text-justify">
            If you’re searching for a trusted dental clinic near me, your search
            ends here.
          </p>
        </div>
      </motion.div>

      {/* Swiper Section */}
      <motion.div
        ref={rightRef}
        initial={{ opacity: 0, x: 100 }}
        animate={isRightInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 1, ease: "easeOut" }}
        className="lg:w-1/2 order-2 lg:order-none flex flex-col items-center mt-10 lg:mt-0 relative"
      >
        <div className="relative w-80 h-110  md:h-[530px] md:w-[400px] shadow-black/80 shadow-lg border-4 border-gradient ">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              navigation={
                !isMobile
                  ? {
                      nextEl: ".swiper-button-next-custom",
                      prevEl: ".swiper-button-prev-custom",
                    }
                  : false
              }
              pagination={
                isMobile
                  ? {
                      clickable: true,
                      el: ".custom-mobile-pagination",
                    }
                  : false
              }
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}              
              spaceBetween={10}
              slidesPerView={1}
              className="w-full h-full rounded-md"
            >
              {[img1, img2, img3, img4, img5, img6, img7, img8].map((img, index) => (
                <SwiperSlide key={index}>
                  <img
                    src={img}
                    alt={`Slide ${index + 1}`}
                    className="w-full h-full object-cover shadow-lg"
                  />
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Desktop Buttons */}
            {!isMobile && (
              <>
                <div className="absolute top-1/2 left-[-40px] transform -translate-y-1/2 z-10 md:left-[-62px]">
                  <button className="swiper-button-prev-custom p-2 bg-slate-700 rounded-full hover:bg-yellow-500 transition">
                    <ChevronLeft size={24} className="text-white" />
                  </button>
                </div>
                <div className="absolute top-1/2 right-[-40px] transform -translate-y-1/2 z-10 md:right-[-62px]">
                  <button className="swiper-button-next-custom p-2 bg-slate-700 rounded-full hover:bg-yellow-500 transition">
                    <ChevronRight size={24} className="text-white" />
                  </button>
                </div>
          </>
          )}

          {/* Mobile Pagination */}
          {isMobile && (
            <div className="custom-mobile-pagination mt-7 flex justify-center"></div>
          )}

        </div>
      </motion.div>

      {/* Mobile Description Section */}
      <div className="lg:hidden order-3 px-2 mt-6">
        <p className="text-black mt-6 text-justify">
          Ardent Smiles is a trusted dental clinic in Nerul, Navi Mumbai,
          dedicated to delivering high-quality oral care in a friendly and
          relaxing environment. Under the leadership of{" "}
          <strong>Dr. Vivek Jaiswar</strong>, an experienced Oral & Maxillofacial
          Surgeon, we offer a wide range of dental treatments including
          preventive, cosmetic, restorative, and surgical care.
        </p>
        <p className="text-black mt-4 text-justify">
          Our clinic is equipped with modern dental equipment and a compassionate
          team that ensures every patient feels at ease. At Ardent Smiles, we
          believe in crafting smiles with passion, focusing on personalized care
          that meets your unique needs and goals.
        </p>
        <p className="text-black mt-4 text-justify">
          Whether it’s a routine check-up or a more advanced dental procedure,
          Ardent Smiles is your one-stop destination for reliable and comfortable
          dental care.
        </p>
        <p className="text-black mt-4 text-justify">
          If you’re searching for a trusted dental clinic near me, your search
          ends here.
        </p>
      </div>
    </section>
  );
};

export default About;
