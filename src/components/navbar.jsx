import React, { useState, useRef, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '/public/img/logo.png'; // Update if needed
import { motion } from 'framer-motion';

const navItems = [
  { label: 'About', link: '#about' },
  { label: 'Services', link: '#services' },
  { label: 'Dentist', link: '#dentist' },
  { label: 'Gallery', link: '#gallery' },
  { label: 'Testimonials', link: '#testimonials' },
  { label: 'FAQs', link: '#faqs' },
  { label: 'Contact', link: '#contact' },
];

const Navbar = () => {
  const [lineStyle, setLineStyle] = useState({});
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);

  // Sticky shadow effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseEnter = (e) => {
    const textEl = e.target;
    const containerRect = navRef.current.getBoundingClientRect();
    const textRect = textEl.getBoundingClientRect();
    const left = textRect.left - containerRect.left;
    const width = textRect.width;

    setLineStyle({
      left: `${left}px`,
      width: `${width}px`,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setLineStyle({ opacity: 0 });
  };

  return (
    <motion.div
    initial={{ y: -80, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.6, ease: 'easeOut' }}
    className={`w-full sticky top-0 z-50 transition-shadow duration-300 ${
      isScrolled ? 'shadow-md' : ''
    } backdrop-blur-lg bg-white/70`}
  >
      <div className="max-w-screen-xl mx-auto flex items-center justify-between px-4 py-3 relative">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img src={logo} alt="Logo" className="h-12 w-auto" />
        </div>

        {/* Desktop Menu */}
        <div
          className="hidden md:flex relative items-center space-x-6 h-[60px]"
          ref={navRef}
        >
          {/* Hover Line */}
          <div
            className="absolute h-[2px] bg-[#F5BF03] bottom-0 transition-all duration-300 ease-in-out pointer-events-none z-0"
            style={lineStyle}
          />
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.link}
              className="text-[#154367] text-lg font-semibold hover:text-[#F5BF03] transition duration-200 transform hover:scale-105 relative z-10"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-[#0C072D] focus:outline-none"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2 animate-fade-in">
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.link}
              className="block py-2 px-3 rounded-md text-[#0C072D] font-medium hover:bg-yellow-100 hover:text-[#F5BF03] transition duration-200"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default Navbar;
