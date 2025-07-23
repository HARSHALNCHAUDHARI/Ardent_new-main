import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import bgImage from "/public/img/clinic/about1.jpeg"; // Desktop
import bgImage2 from "/public/img/clinic/clinic4.jpeg"; // Mobile

export default function ThankYou() {
  return (
    <>
      <Helmet>
        <title>Best Dental Clinic in Nerul, Navi Mumbai Sec 6 | Ardent Smiles</title>
        <meta name="description" content="Thank you for choosing Ardent Smiles." />
        <link rel="canonical" href="https://www.ardentsmiles.in/thankyou" />
      </Helmet>

      {/* Desktop View */}
      <div
        className="hidden md:flex min-h-screen bg-fixed bg-center bg-cover items-center justify-center px-4 sm:px-0 relative"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/15 z-0" />
        
        {/* Content */}
        <div className="bg-white/90 p-6 sm:p-20 rounded-2xl shadow-2xl text-center w-full max-w-2xl z-10">
          <p className="text-base sm:text-2xl text-gray-700 mb-6">
            Thank you for choosing Ardent Smiles. We’ll contact you shortly to confirm the
            details and look forward to crafting your smile with passion.
          </p>
          <Link
            to="/"
            className="bg-gradient-to-r from-yellow-300 to-amber-500 text-[#0e3049] border-[#0e3049] border-2 font-semibold px-5 py-2 rounded-full hover:scale-110 hover:border-b-6 shadow-md transition-transform"
          >
            Back to Home
          </Link>
        </div>
      </div>

      {/* Mobile View */}
      <div
        className="md:hidden flex min-h-screen bg-center bg-cover items-center justify-center px-4 py-10 relative"
        style={{ backgroundImage: `url(${bgImage2})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/15 z-0" />
        
        {/* Content */}
        <div className="bg-white/90 p-6 pt-7 rounded-2xl shadow-2xl text-center w-full max-w-l z-10">
          <p className="text-base text-gray-700 mb-6 leading-relaxed">
            Thank you for choosing Ardent Smiles.
            <br />
            We'll contact you shortly to confirm your details.
          </p>
          <Link
            to="/"
            className="bg-gradient-to-r from-yellow-300 to-amber-500 text-black border-black border-2 font-semibold px-5 py-2 rounded-full hover:scale-110 hover:border-b-6 shadow-md transition-transform"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </>
  );
}
