import React, { useState, useEffect } from "react";
import "./App.css";
import { FaArrowUp, FaWhatsapp, FaPhoneAlt } from "react-icons/fa"; // Import icons
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import Accordion from "./components/Faq";
import Services from "./components/services";
import About from "./components/about";
import USP from "./components/usp";
import DentistSection from "./components/dentist";
import Testimonials from "./components/testimonials";
import Footer from "./components/footer";
import FooterOne from "./components/footerOne";
import { Routes, Route } from "react-router-dom";
import ThankYou from "./components/thankYou";
import PatientGallery from "./components/gallery";
import ContactSection from "./components/contact";
import DentalImplants from "./pages/services/dental_implant";
import ScrollToHash from './components/scrolltohash';



function App() {
  const [showScroll, setShowScroll] = useState(false); // State for scroll button

  useEffect(() => {
    // Show Scroll to Top Button when scrolled down
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScroll(true);
      } else {
        setShowScroll(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to Top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="App">
      {/* Main Content */}
      <ScrollToHash />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Hero />
              {/* <USP /> */}
              <About />
              <Services />
              <DentistSection />
              {/* <PatientGallery /> */}
              <Testimonials/>
              <Accordion />

              <ContactSection/>
              <Footer />
              {/* <FooterOne /> */}
            </>
          }
        />
        
        <Route path="/thankyou" element={<ThankYou />} />
        <Route
    path="/services/dental_implant"
    element={
      <>
        <Navbar />
        <DentalImplants />
        <Footer/>
        {/* <FooterOne /> */}
      </>
    }
  />
      </Routes>

      {/* Scroll to Top Button */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          className="fixed md:bottom-6 md:right-6 bottom-3 right-3 bg-[#0C283E] text-yellow-500 p-3 shadow-lg hover:bg-white/40 hover:text-[#154367] transition z-50 border-gradient"
        >
          <FaArrowUp size={20} />
        </button>
      )}

      {/* Floating Phone & WhatsApp Buttons */}
      <div className="fixed md:bottom-6 md:left-6 bottom-3 left-3 flex flex-col space-y-3 z-[999]">
        {/* Phone Button */}
        <a
          href="tel:+918097592505" // Replace with actual phone number
          className="bg-green-500 text-white p-3   shadow-lg hover:bg-green-700 transition border-gradient"
        >
          <FaPhoneAlt size={20} />
        </a>

        {/* WhatsApp Button */}
                    <a
              href="https://wa.me/918097592505" // Replace with actual WhatsApp number
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white p-3  shadow-lg hover:bg-green-800 transition border-gradient"
            >
              <FaWhatsapp size={20} />
            </a>
      </div>
    </div>
  );
}

export default App;
