import Image from "/public/img/dentist.jpeg"; // Replace with your image path
import { motion } from "framer-motion";
import React from "react";

export default function DentistSection() {
    return (
        <section id="dentist" className="relative container xl:max-w-screen mx-auto px-4 py-24 text-black overflow-hidden bg-[#0C072D]">
            
            {/* Background Gradient Overlay */}
            <div className="absolute inset-0 bg-gray-200 z-0"></div>

            {/* Decorative Background Elements */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                
                {/* Top-left corner lines */}
                <div className="absolute top-10 left-0 p-4">
  <svg width="100" height="100" viewBox="0 0 100 100">
    <defs>
    <linearGradient id="myGradient" x1="0%" y1="0%" x2="100%" y2="0%">
  <stop offset="0%" stopColor="#f7e28c" />    {/* light gold */}
  <stop offset="30%" stopColor="#f0c242" />   {/* rich gold */}
  <stop offset="60%" stopColor="#e1ad01" />   {/* deep gold */}
  <stop offset="85%" stopColor="#f0c242" />   {/* rich gold highlight */}
  <stop offset="100%" stopColor="#f7e28c" />  {/* light reflection */}
</linearGradient>
    </defs>
    <polyline points="0,100 0,0 100,0" stroke="url(#myGradient)" strokeWidth="4" fill="none" />
    <polyline points="20,100 20,20 100,20" stroke="url(#myGradient)" strokeWidth="2" fill="none" />
  </svg>
</div>


                {/* Bottom-left dotted corner */}
                <div className="absolute bottom-0 left-0 p-4">
                    <div className="grid grid-cols-6 gap-2 text-gray-400 opacity-30">
                        {Array.from({ length: 36 }).map((_, i) => (
                            <span key={i} className="w-1.5 h-1.5 rounded-full bg-current"></span>
                        ))}
                    </div>
                </div>

                {/* Top-right dotted corner */}
                <div className="absolute top-10 right-0 p-4 rotate-180">
                    <div className="grid grid-cols-6 gap-2 text-gray-400 opacity-30">
                        {Array.from({ length: 36 }).map((_, i) => (
                            <span key={i} className="w-1.5 h-1.5 rounded-full bg-current"></span>
                        ))}
                    </div>
                </div>

                {/* Bottom-right corner lines */}
                <div className="absolute bottom-0 right-0 p-4 rotate-180">
  <svg width="100" height="100" viewBox="0 0 100 100">
    <defs>
    <linearGradient id="myGradient" x1="0%" y1="0%" x2="100%" y2="0%">
  <stop offset="0%" stopColor="#f7e28c" />    {/* light gold */}
  <stop offset="30%" stopColor="#f0c242" />   {/* rich gold */}
  <stop offset="60%" stopColor="#e1ad01" />   {/* deep gold */}
  <stop offset="85%" stopColor="#f0c242" />   {/* rich gold highlight */}
  <stop offset="100%" stopColor="#f7e28c" />  {/* light reflection */}
</linearGradient>
    </defs>
    <polyline points="0,100 0,0 100,0" stroke="url(#myGradient)" strokeWidth="4" fill="none" />
    <polyline points="20,100 20,20 100,20" stroke="url(#myGradient)" strokeWidth="2" fill="none" />
  </svg>
</div>


            </div>

            {/* Foreground Content */}
            <div className="relative z-10 flex flex-col items-center text-center">

                <motion.h2
                    className="md:text-4xl text-2xl font-bold text-black mb-10 md:mb-2 z-12"
                    initial={{ opacity: 0, y: -50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                >
                    <span className="bg-gradient-to-r from-[#DAA520] via-[#FFD700] to-[#B8860B] bg-clip-text text-transparent">Meet Dr. Vivek Jaiswar</span> 
                </motion.h2>
                <motion.h2
                    className="md:text-lg text-sm font-bold text-[#154367] -mt-10 mb-10 md:mt-0 md:mb-0 md:block"
                    initial={{ opacity: 0, y: -50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8,  ease: "easeOut" }}
                    viewport={{ once: true }}
                >
                BDS, MDS (Oral & Maxillofacial Surgeon)
                </motion.h2>

                <div className="flex flex-col-reverse md:flex-row items-center justify-center w-full gap-10">
                    <motion.div
                        className="w-full md:w-2/3 text-justify text-lg px-4 md:pl-10 text-black"
                        initial={{ opacity: 0, x: -100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        viewport={{ once: true }}
                    >
                        <p className="my-4 md:mt-10 mt-4">
                            With over 5 years of clinical experience, Dr. Vivek Jaiswar is a trusted dentist in
Nerul, Navi Mumbai, known for his compassionate care and surgical precision. He
holds an MDS in Oral & Maxillofacial Surgery and combines his technical expertise
with a personalized, ethical approach to dentistry.

                        </p>
                        <p className="my-4">
                            Dr. Jaiswar has helped numerous patients restore their oral health and confidence
through advanced treatments such as dental implants, full mouth rehabilitation, and
cosmetic smile makeovers.
                        </p>
                        <p className="my-4">
                            Whether it's a complex extraction or a routine consultation, you can count on Dr.
Jaiswar to provide care that’s gentle, transparent, and effective.

                        </p>
                        <p className="my-4">Looking for a reliable “dentist near me”? Dr. Vivek Jaiswar is here for you.</p>
                        {/* <ul className="mt-6 space-y-3 text-black font-semibold leading-snug">
                            {[
                                { icon: "🦷", text: "13+ Years of Experience (12 years as a specialist)" },
                                { icon: "🎓", text: "BDS-Dental Surgeon & Implantologist" },
                                { icon: "🔬", text: "Expert in advanced procedures & implants" },
                                { icon: "👨‍⚕️", text: "Patient-focused & precise care" },
                                { icon: "🏆", text: "Renowned for quality and reliability" },
                                { icon: "🤝", text: "Personalized care with a gentle touch" },
                            ].map((item, index) => (
                                <li key={index} className="flex items-start gap-2">
                                    <span className="text-lg">{item.icon}</span>
                                    <span className="flex-1 md:text-xl">{item.text}</span>
                                </li>
                            ))}
                        </ul> */}
                    </motion.div>

                    <motion.div
                        className="w-full md:w-1/2 flex justify-center items-center relative"
                        initial={{ opacity: 0, x: 100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        viewport={{ once: true }}
                    >
                        <img
                            src={Image}
                            alt="Dr. Ketan Revanwar"
                            className="relative z-12 w-80 h-110 md:h-[530px] md:w-90 shadow-black/80 shadow-lg border-4 border-gradient hover:scale-105 transition-transform"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
