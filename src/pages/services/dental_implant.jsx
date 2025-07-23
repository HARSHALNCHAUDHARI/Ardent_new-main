import React from "react";
import { motion } from "framer-motion";
import { FaTooth, FaUserMd, FaRupeeSign, FaSmile, FaCheckCircle } from "react-icons/fa";
import { Link } from 'react-router-dom';

const DentalImplants = () => {
  return (
    <div className="text-[#154367] bg-white">
      {/* Hero Section */}
      <motion.div
        className="bg-gradient-to-br from-[#0b2335] to-[#1c5274] py-30 px-4 md:px-16 text-center shadow-lg shadow-black "
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl md:text-4xl font-semibold uppercase text-center">
          <span className="bg-gradient-to-r from-[#DAA520] via-[#FFD700] to-[#B8860B] bg-clip-text text-transparent font-bold tracking-wider">
            Dental Implants in Borivali West, Mumbai
          </span>
        </h1>
        <p className="text-lg max-w-3xl mx-auto text-gray-200 mt-3">
          Get top dental implants at Smile Solutions, led by Dr. Heeral Chikhal – your trusted Implantologist near you.
        </p>
      </motion.div>

      {/* Why Choose Section */}
      <section className="px-4 md:px-16 py-14">
        <motion.h3
          className="text-xl md:text-4xl font-semibold uppercase text-center flex items-center justify-center gap-2 mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >

          <span className="bg-gradient-to-r from-[#DAA520] via-[#FFD700] to-[#B8860B] bg-clip-text text-transparent font-bold tracking-wider">
            Why Choose Dental Implants?
          </span>
        </motion.h3>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            { icon: <FaTooth />, title: "Natural Look & Feel", desc: "Smile, chew and speak confidently with implants that look like real teeth." },
            { icon: <FaCheckCircle />, title: "Better Oral Health", desc: "Preserve bone and protect healthy teeth without bridges." },
            { icon: <FaRupeeSign />, title: "Lifetime Investment", desc: "Durable, cost-effective solution with proper care." },
            { icon: <FaSmile />, title: "Superior Comfort", desc: "No slipping, discomfort or messy adhesives like dentures." }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-[#113957] to-[#1f5b80] border-2 border-[#F5BF03] rounded-xl shadow-xl p-6 text-white flex items-start gap-4 transition"
            >
              <div className="text-3xl text-[#F5BF03]">{item.icon}</div>
              <div>
                <h3 className="font-semibold text-xl mb-1">{item.title}</h3>
                <p className="text-gray-100">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <hr className="my-8 md:my-12 border-gradient7 rounded-full w-1/2 md:w-1/3 mx-auto" />

      {/* Meet Experts */}
      <section className="px-4 md:px-16 py-14 bg-gray-50 rounded-xl">
      <motion.h3
          className="text-xl md:text-4xl font-semibold uppercase text-center flex items-center justify-center gap-2 mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >

          <span className="bg-gradient-to-r from-[#DAA520] via-[#FFD700] to-[#B8860B] bg-clip-text text-transparent font-bold tracking-wider">
          Meet Our Implant Experts
          </span>
        </motion.h3>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-br from-[#113957] to-[#1f5b80] border-2 border-[#F5BF03] rounded-xl shadow-lg p-6 text-white"
        >
          <p>
            Smile Solutions, led by <strong>Dr. Heeral Chikhal (MDS Prosthodontist & Implantologist)</strong> and <strong>Dr. Kalpesh Dey (MDS Endodontist & Cosmetic Dentist)</strong>, combines skill, technology & care to create beautiful, lasting smiles.
          </p>
        </motion.div>
      </section>

      <hr className="my-8 md:my-12 border-gradient7 rounded-full w-1/2 md:w-1/3 mx-auto" />

      {/* Implant Process */}
      <section className="px-4 md:px-16 py-14">
      <motion.h3
          className="text-xl md:text-4xl font-semibold uppercase text-center flex items-center justify-center gap-2 mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >

          <span className="bg-gradient-to-r from-[#DAA520] via-[#FFD700] to-[#B8860B] bg-clip-text text-transparent font-bold tracking-wider">
          The Dental Implant Process
          </span>
        </motion.h3>


        <div className="grid md:grid-cols-3 gap-6">
          {[
            "Detailed consultation & 3D scan",
            "Precise implant placement",
            "Healing & integration",
            "Abutment attachment",
            "Custom crown for natural look"
          ].map((step, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.03 }}
              className="bg-gradient-to-br from-[#113957] to-[#1f5b80] border-2 border-[#F5BF03] rounded-xl shadow-lg p-5 text-white flex flex-col justify-between"
            >
              <h3 className="font-semibold text-lg mb-2">Step {idx + 1}</h3>
              <p className="text-gray-100">{step}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <hr className="my-8 md:my-12 border-gradient7 rounded-full w-1/2 md:w-1/3 mx-auto" />

      {/* Dental Implants Cost as Pricing Cards */}
      <section className="px-4 md:px-16 py-14 bg-gray-50 rounded-xl">
      <motion.h3
          className="text-xl md:text-4xl font-semibold uppercase text-center flex items-center justify-center gap-2 mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >

          <span className="bg-gradient-to-r from-[#DAA520] via-[#FFD700] to-[#B8860B] bg-clip-text text-transparent font-bold tracking-wider">
          Dental Implants Cost
          </span>
        </motion.h3>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { service: "Single Implant", cost: "₹18,000 - ₹35,000+", note: "Implant screw only" },
            { service: "Implant + Crown", cost: "₹30,000 - ₹60,000+", note: "Implant, abutment, crown" },
            { service: "All-on-4 (arch)", cost: "₹1,20,000 - ₹2,50,000+", note: "Implants + prosthesis" },
            { service: "All-on-6 (arch)", cost: "₹1,80,000 - ₹3,50,000+", note: "Enhanced support" },
            { service: "Full Mouth", cost: "₹2,50,000 - ₹7,00,000+", note: "Upper & lower arches" },
            { service: "Bone Grafting", cost: "₹5,000 - ₹20,000+", note: "If required" }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.03 }}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#154367] to-[#1f5b80] p-[1px] shadow-xl hover:-translate-y-1 transition border-2 border-[#F5BF03]"
            >
              <div className="relative rounded-2xl bg-gradient-to-br from-[#113957] to-[#1f5b80] p-6 text-white ">
                <h3 className="text-lg font-semibold mb-2">{item.service}</h3>
                <p className="text-xl font-bold text-[#F5BF03] mb-1">{item.cost}</p>
                <p className="text-gray-300 text-sm">{item.note}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <hr className="my-8 md:my-12 border-gradient7 rounded-full w-1/2 md:w-1/3 mx-auto" />

      {/* CTA */}
      <section className="px-4 md:px-16 py-14">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-br from-[#113957] to-[#1f5b80] border-2 border-[#F5BF03] rounded-xl shadow-xl p-8 text-center text-white"
        >
          <h3 className="text-[#154367] text-2xl md:text-4xl font-semibold uppercase text-center md:mb-3">
            <span className="bg-gradient-to-r from-[#DAA520] via-[#FFD700] to-[#B8860B] bg-clip-text text-transparent font-bold tracking-wider">
            Ready to Restore Your Smile?
            </span>
          </h3>
          <p className="text-gray-100 mb-6">Book your consultation with Dr. Heeral Chikhal & Dr. Kalpesh Dey today and discover why we’re the trusted choice for dental implants in Borivali West.</p>
          <Link to="/#contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="bg-[#F5BF03] text-[#154367] font-semibold px-6 py-3 rounded-full hover:bg-yellow-400 transition"
            >
              Book Appointment
            </motion.button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default DentalImplants;
