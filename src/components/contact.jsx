import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import countryCodes from '../../countryCodes.json';

const ContactSection = () => {
  const navigate = useNavigate();
  const isMobile = window.innerWidth < 768;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
    appointmentDate: '',
    countryCode: '+91', // ✅ Set default to India
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    const { name, phone, email, service, message, countryCode, appointmentDate } = formData;
  
    if (!name.trim() || !phone.trim()) {
      alert('Please fill mandatory information.');
      return;
    }
  
    const fullPhone = `${countryCode} ${phone.trim()}`; // ← ✅ Added space here
  
    try {
      const res = await fetch('/api/sendEmail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone: fullPhone,
          email,
          service,
          message,
          appointmentDate,
        }),
      });
  
      if (res.ok) {
        navigate('/thankyou');
      } else {
        alert('Failed to send. Please try again.');
      }
    } catch (err) {
      console.error(err);
      alert('Something went wrong.');
    }
  };
  

  const [today, setToday] = useState('');

  useEffect(() => {
    const now = new Date();
    const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
      .toISOString()
      .split('T')[0];
    setToday(localDate);
  }, []);
  



  return (
    <section id="contact" className="bg-gray-200 py-16 md:px-10 px-2">
      <div className="relative z-10">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <h3 className="text-[#154367] text-2xl md:text-4xl font-semibold uppercase text-center">
            <span className="bg-gradient-to-r from-[#DAA520] via-[#FFD700] to-[#B8860B] bg-clip-text text-transparent font-bold tracking-wider">
              Let’s Bring Out Your Best Smile
            </span>
          </h3>
          <div className="mt-2 mb-10">
            <h2 className="text-lg md:text-xl font-bold text-center text-[#154367] leading-snug hidden md:block">
              Book a consultation or ask us anything—we’re here to help!
            </h2>
          </div>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-10">
          <div className="flex-1 text-white flex flex-col gap-6 text-center">
            <motion.div
              initial={isMobile ? { opacity: 0 } : { x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              viewport={{ once: true }}
              className="bg-black/5 p-5 border-l-4 border-gradient shadow-lg shadow-black/40"
            >
              <h3 className="text-[#154367] text-xl font-semibold mb-2">📍 Our Clinic</h3>
              <p className="text-black">Ardent Dental Care</p>
              <p className="text-black">
                Shop No. 02, Gr. Floor, Shivalik Apartment, Plot No. 220-221,
                Sector 6, Nerul, Navi Mumbai, Maharashtra 400706
              </p>
            </motion.div>

            <motion.div
              initial={isMobile ? { opacity: 0 } : { x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
              viewport={{ once: true }}
              className="bg-black/5 p-5 border-l-4 border-gradient shadow-lg shadow-black/40"
            >
              <h3 className="text-[#154367] text-xl font-semibold mb-2">📞 Contact</h3>
              <p className="text-black">
                Phone:{' '}
                <a href="tel:+918097592505" className="text-black hover:underline">
                  +91 80975 92505
                </a>
              </p>
              <p className="text-black">
                Email:{' '}
                <a href="mailto:ardentsmile2025@gmail.com" className="text-black hover:underline">
                  ardentsmile2025@gmail.com
                </a>
              </p>
            </motion.div>

            <motion.div
              initial={isMobile ? { opacity: 0 } : { x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
              viewport={{ once: true }}
              className="border-l-4 border-gradient bg-[#002733] shadow-lg shadow-black/40"
            >
              <iframe
                title="Clinic Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.510848340812!2d73.00687727536842!3d19.041264382156164!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c34c01be21c7%3A0xd0d31b4ea7a71b99!2sArdent%20Smiles!5e0!3m2!1sen!2sin!4v1750270587657!5m2!1sen!2sin"
                width="100%"
                height="250"
                allowFullScreen=""
                loading="lazy"
                className="w-full"
              ></iframe>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={isMobile ? { opacity: 0 } : { x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            viewport={{ once: true }}
            className="flex-1 bg-[#154367] md:px-12 px-6 py-6 border-gradient-left relative [clip-path:polygon(0_0,_100%_0,_100%_calc(100%-20px),_calc(100%-20px)_100%,_0_100%)]"
          >
            <div className="flex flex-col">
              <h3 className="text-[#154367] text-3xl font-semibold uppercase text-center mb-5">
                <span className="bg-gradient-to-r from-[#DAA520] via-[#FFD700] to-[#B8860B] bg-clip-text text-transparent font-bold">
                  Book Appointment
                </span>
              </h3>

              <input
                name="name"
                placeholder="Name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-black/30 text-white font-bold p-3 mb-4 outline-none border-l-2 border-transparent focus:border-l-4 focus:border-[#ffCC00] transition-all"
              />

              <div className="flex flex-wrap gap-2 mb-4">
                {/* Country Code Dropdown with custom display */}
                <div className="relative w-[28%] sm:w-[120px] md:w-[100px]">
                {/* Custom Display for Selected Code */}
                <div className="absolute inset-0 z-10 flex items-center px-3 bg-black/30 text-white font-bold border-l-2 border-transparent pointer-events-none">
                  {formData.countryCode}
                </div>

                {/* Actual Select */}
                  <select
                    name="countryCode"
                    value={formData.countryCode}
                    onChange={handleChange}
                    className="w-full bg-transparent text-transparent appearance-none font-bold p-3 border-l-2 border-transparent focus:border-l-4 focus:border-[#ffcc00] transition-all z-20 relative"
                  >
                    {/* India First */}
                    <option value="+91">
                      🇮🇳 (+91) India
                    </option>

                    {/* Rest of the countries excluding India */}
                    {countryCodes
                      .filter((country) => country.code !== '+91')
                      .map((country, index) => (
                        <option key={index} value={country.code}>
                          {country.flag} ({country.code}) {country.name}
                        </option>
                      ))}
                  </select>

              </div>


                {/* Phone Input */}
                <input
                  name="phone"
                  placeholder="Mobile No."
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  className="flex-1 min-w-[50%] bg-black/30 text-white font-bold p-3 outline-none border-l-2 border-transparent focus:border-l-4 focus:border-[#ffcc00] transition-all"
                />
              </div>


              <input
                name="email"
                placeholder="Email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-black/30 text-white font-bold p-3 mb-4 outline-none border-l-2 border-transparent focus:border-l-4 focus:border-[#ffcc00] transition-all"
              />

                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={`custom-select w-full h-12 px-3 bg-black/30 font-bold mb-4 outline-none border-l-2 border-transparent focus:border-l-4 focus:border-[#ffcc00] transition-all
                    ${formData.service ? 'text-white' : 'text-[#87a4b6]'}`}
                >
                <option className="bg-[#0F2F48] text-[#87a4b6]" value="" disabled>
                  Select an interest
                </option>
                <option className="bg-[#0F2F48] text-white" value="Teeth Cleaning and Whitening ">
                Teeth Cleaning and Whitening 
                </option>
                <option className="bg-[#0F2F48] text-white" value="Root Canal Treatment ">
                Root Canal Treatment 
                </option>
                <option className="bg-[#0F2F48] text-white" value="Tooth Fillings">
                Tooth Fillings 
                </option>
                <option className="bg-[#0F2F48] text-white" value="Smile Designing">
                Smile Designing 
                </option>
                <option className="bg-[#0F2F48] text-white" value="Veneers">
                Veneers
                </option>

                <option className="bg-[#0F2F48] text-white" value="Implants">Implants</option>
                <option className="bg-[#0F2F48] text-white" value="Extraction">Extraction</option>
                <option className="bg-[#0F2F48] text-white" value="Other">Other</option>
              </select>

                <div className="relative w-full mb-4">
                  {/* Simulated Placeholder — Only on Mobile */}
                  {!formData.appointmentDate && (
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#87a4b6] font-bold z-10 pointer-events-none block md:hidden">
                      dd/mm/yyyy
                    </span>
                  )}

                  <input
                    name="appointmentDate"
                    type="date"
                    min={today}
                    value={formData.appointmentDate}
                    onChange={handleChange}
                    onKeyDown={(e) => e.preventDefault()} // disable typing
                    className={`block w-full h-12 px-3 bg-black/30 font-bold text-white outline-none border-l-2 border-transparent focus:border-l-4 focus:border-[#ffcc00] transition-all`}
                    style={{
                      colorScheme: 'dark',
                      WebkitAppearance: 'none',
                      appearance: 'none',
                      position: 'relative',
                      zIndex: 20,
                    }}
                  />
                </div>




              <textarea
                name="message"
                placeholder="Say Hello"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-black/30 text-white font-bold p-3 mb-4 resize-none outline-none border-l-2 border-transparent focus:border-l-4 focus:border-[#ffcc00] transition-all"
              ></textarea>

              <div className="flex gap-4">
                <div
                  className="flex-1 filter drop-shadow-[1px_1px_0px_#ffcc00]"
                  onClick={handleSubmit}
                >
                  <div className="text-center font-bold text-yellow-500 bg-[#001925] py-2 clip-polygon transition-all hover:bg-yellow-500 hover:text-[#001925] cursor-pointer [clip-path:polygon(0_0,_100%_0,_100%_calc(100%-20px),_calc(100%-20px)_100%,_0_100%)]">
                    Book An Appointment
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
