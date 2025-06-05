import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const About = () => {
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  const isLeftInView = useInView(leftRef, { once: true, amount: 0.3 });
  const isRightInView = useInView(rightRef, { once: true, amount: 0.3 });

  return (
    <section
      id="about"
      className="flex flex-col lg:flex-row items-center justify-between px-5 py-16 md:p-20 mx-auto bg-gray-200"
    >
      {/* Left Section - Text Content */}
      <motion.div
        ref={leftRef}
        initial={{ opacity: 0, x: -100 }}
        animate={isLeftInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 1, ease: "easeOut" }}
        className="lg:w-1/2"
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
        <p className="text-black mt-6 text-justify">
          Ardent Smiles is a trusted dental clinic in Nerul, Navi Mumbai,
          dedicated to delivering high-quality oral care in a friendly and
          relaxing environment. Led by <strong>Dr. Vivek Jaiswar</strong>, an
          experienced Oral & Maxillofacial Surgeon, we offer a wide range of
          dental treatments including preventive, cosmetic, restorative, and
          surgical care.
        </p>
        <p className="text-black mt-4 text-justify">
          Our clinic is equipped with modern dental equipment and a
          compassionate team that ensures every patient feels at ease. At Ardent
          Smiles, we believe in crafting smiles with passion, focusing on
          personalized care that meets your unique needs and goals.
        </p>
        <p className="text-black mt-4 text-justify">
          Whether it’s a routine check-up or a more advanced dental procedure,
          Ardent Smiles is your one-stop destination for reliable and
          comfortable dental care.
        </p>
        <p className="text-black mt-4 text-justify">
          If you’re searching for a trusted dental clinic near me, your search
          ends here.
        </p>
      </motion.div>

      {/* Right Section - Images with Animation */}
      <motion.div
        ref={rightRef}
        initial={{ opacity: 0, x: 100 }}
        animate={isRightInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 1, ease: "easeOut" }}
        className="lg:w-1/2 flex flex-col items-end mt-10 lg:mt-0 relative"
      >
        <div className="relative w-80 h-52 border-4 border-gradient rounded-md p-3 md:h-130 md:w-100">
          <img
            src="https://img.freepik.com/free-photo/dental-chair-other-accesorries-used-by-dentist-empty-cabinet-stomatology-cabinet-with-nobody-it-orange-equipment-oral-treatment_482257-12475.jpg?uid=R60856154&ga=GA1.1.1412458065.1733763983&semt=ais_hybrid"
            alt="Teamwork"
            className="w-full h-full object-cover rounded-md shadow-lg"
          />
        </div>
        <div className="absolute bottom-[-30px] left-10 border-4 border-gradient rounded-md p-3 hidden md:block">
          <img
            src="https://img.freepik.com/free-photo/close-up-dentist-instruments_23-2151042932.jpg?uid=R60856154&ga=GA1.1.1412458065.1733763983&semt=ais_hybrid"
            alt="Collaboration"
            className="w-64 h-44 object-cover rounded-md shadow-lg md:w-74 md:h-54"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default About;
