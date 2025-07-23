import React, { useState, useRef, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '/public/img/logo.png';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// Nav items
const navItems = [
  { label: 'About', link: '#about' },
  { label: 'Services', link: '#services' },
  { label: 'Dentist', link: '#dentist' },
  { label: 'Gallery', link: '#gallery' },
  { label: 'Testimonials', link: '#testimonials' },
  { label: 'FAQs', link: '#faqs' },
  { label: 'Contact', link: '#contact' },
];

// Submenu for Services
const servicesSubmenu = [
  { label: 'Dental Implants', link: '/services/dental_implant' },
  { label: 'Root Canal Treatment', link: '/root-canal-treatment' },
  { label: 'Braces & Aligners', link: '/braces-and-aligners' },
  { label: 'Teeth Whitening', link: '/teeth-whitening' },
];

const Navbar = () => {
  const [lineStyle, setLineStyle] = useState({});
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const navRef = useRef(null);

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
    setLineStyle({ left: `${left}px`, width: `${width}px`, opacity: 1 });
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
          {/* Hover underline */}
          <div
            className="absolute h-[2px] bg-[#F5BF03] bottom-0 transition-all duration-300 ease-in-out pointer-events-none z-0"
            style={lineStyle}
          />

          {navItems.map((item, index) => {
            if (item.label === 'Services') {
              return (
                <div key={index} className="relative">
                  <button
                    onClick={() => setIsServicesOpen(!isServicesOpen)}
                    className="flex items-center space-x-1 text-[#154367] text-lg font-semibold hover:text-[#F5BF03] transition duration-200 transform hover:scale-105 relative z-10 focus:outline-none"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <span>{item.label}</span>
                    <motion.span
                      animate={{ rotate: isServicesOpen ? 180 : 0 }}
                      className="text-sm"
                    >
                      ⌄
                    </motion.span>
                  </button>
                  {isServicesOpen && (
                    <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-md overflow-hidden z-20">
                      {servicesSubmenu.map((subItem, subIndex) => (
                        <Link
                        key={subIndex}
                        to={subItem.link}
                        onClick={() => setIsServicesOpen(false)}
                        className="block px-4 py-2 text-[#154367] hover:bg-[#154367] hover:text-[#F5BF03] transition duration-200"
                      >
                        {subItem.label}
                      </Link>
                      
                      
                      ))}
                    </div>
                  )}
                </div>
              );
            } else {
              return (
                <a
                  key={index}
                  href={item.link}
                  className="text-[#154367] text-lg font-semibold hover:text-[#F5BF03] transition duration-200 transform hover:scale-105 relative z-10"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  {item.label}
                </a>
              );
            }
          })}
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
          {navItems.map((item, index) => {
            if (item.label === 'Services') {
              return (
                <div key={index} className="space-y-1">
                  <button
                    onClick={() => setIsServicesOpen(!isServicesOpen)}
                    className="w-full flex items-center justify-between py-2 px-3 rounded-md text-[#0C072D] font-medium hover:bg-yellow-100 hover:text-[#F5BF03] transition duration-200"
                  >
                    <span>Services</span>
                    <motion.span
                      animate={{ rotate: isServicesOpen ? 180 : 0 }}
                      className="text-sm"
                    >
                      ⌄
                    </motion.span>
                  </button>
                  {isServicesOpen && (
                    <div className="pl-4 space-y-1">
                      {servicesSubmenu.map((subItem, subIndex) => (
                        <Link
                        key={subIndex}
                        to={subItem.link}
                        onClick={() => {
                          setIsOpen(false);
                          setIsServicesOpen(false);
                        }}
                        className="block py-2 px-3 rounded-md text-[#154367] font-medium hover:bg-[#154367] hover:text-[#F5BF03] transition duration-200"
                      >
                        {subItem.label}
                      </Link>
                      
                      
                      ))}
                    </div>
                  )}
                </div>
              );
            } else {
              return (
                <a
                  key={index}
                  href={item.link}
                  className="block py-2 px-3 rounded-md text-[#0C072D] font-medium hover:bg-yellow-100 hover:text-[#F5BF03] transition duration-200"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              );
            }
          })}
        </div>
      )}
    </motion.div>
  );
};

export default Navbar;
