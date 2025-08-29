import React from "react";
import {
  FaPhone,
  FaEnvelope,
  FaClock,
  FaFacebook,
  FaYoutube,
  FaTwitter,
  FaInstagram,
  FaPinterest,
  FaSearchLocation,
  FaLinkedin,
  FaHome,
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6"; // Correct way
import { BiLinkAlt } from "react-icons/bi"; // For Linktree
import { BsThreads } from "react-icons/bs"; // Threads icon
import logo from "/public/img/logo1.png";
import styled from "styled-components";


const StyledWrapper = styled.div`
  ul {
    list-style: none;
  }

  .example-2 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  justify-items: center;
  margin-top:30px;
  margin-right:65px;
}

  .example-2 .icon-content {
    margin: 0 10px;
    position: relative;
  }
  .example-2 .icon-content .tooltip {
    position: absolute;
    top: 20px;
    left: 40%;
    transform: translateX(50%);
    color: #fff;
    padding: 4px 8px;
    border-radius: 5px;
    opacity: 0;
    visibility: hidden;
    font-size: 12px;
    transition: all 0.3s ease;
    z-index: 10; 
    white-space: nowrap; 
  }
  .example-2 .icon-content:hover .tooltip {
    opacity: 1;
    visibility: visible;
    top: 5px;
  }
  .example-2 .icon-content a {
    position: relative;
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    color: #4d4d4d;
    background-color: #fff;
    transition: all 0.3s ease-in-out;
  }
  .example-2 .icon-content a:hover {
    box-shadow: 3px 2px 45px 0px rgb(0 0 0 / 12%);
  }
  .example-2 .icon-content a svg {
    position: relative;
    z-index: 1;
    width: 30px;
    height: 30px;
  }
  .example-2 .icon-content a:hover {
    color: white;
  }
  .example-2 .icon-content a .filled {
    position: absolute;
    top: auto;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 0;
    background-color: #000;
    transition: all 0.3s ease-in-out;
  }
  .example-2 .icon-content a:hover .filled {
    height: 100%;
  }

  .example-2 .icon-content a[data-social="linkedin"] .filled,
  .example-2 .icon-content a[data-social="linkedin"] ~ .tooltip {
    background-color: #0274b3;
  }

  .example-2 .icon-content a[data-social="github"] .filled,
  .example-2 .icon-content a[data-social="github"] ~ .tooltip {
    background-color: #24262a;
  }
  .example-2 .icon-content a[data-social="instagram"] .filled,
  .example-2 .icon-content a[data-social="instagram"] ~ .tooltip {
    background: linear-gradient(
      45deg,
      #405de6,
      #5b51db,
      #b33ab4,
      #c135b4,
      #e1306c,
      #fd1f1f
    );
  }
  .example-2 .icon-content a[data-social="youtube"] .filled,
  .example-2 .icon-content a[data-social="youtube"] ~ .tooltip {
    background-color: #ff0000;
  }

  .example-2 .icon-content a[data-social="facebook"] .filled,
.example-2 .icon-content a[data-social="facebook"] ~ .tooltip {
  background-color: #1877f2;
}

.example-2 .icon-content a[data-social="x"] .filled,
.example-2 .icon-content a[data-social="x"] ~ .tooltip {
  background-color: #000;
}

.example-2 .icon-content a[data-social="pinterest"] .filled,
.example-2 .icon-content a[data-social="pinterest"] ~ .tooltip {
  background-color: #e60023;
}

.example-2 .icon-content a[data-social="threads"] .filled,
.example-2 .icon-content a[data-social="threads"] ~ .tooltip {
  background-color: #000;
}

.example-2 .icon-content a[data-social="linktree"] .filled,
.example-2 .icon-content a[data-social="linktree"] ~ .tooltip {
  background-color: #39e09b;
}

.example-2 .icon-content a[data-social="justdial"] .filled,
.example-2 .icon-content a[data-social="justdial"] ~ .tooltip {
  background-color: #fd7e14;
}

    `;


const Footer = () => {
    return (
        <footer className="block relative bg-[#0c283e] text-white pt-5 pb-6">
            {/* Triangle Shape */}
            <div className="container mx-auto px-6 text-center md:text-center">
                {/* Top Contact Info */}
                <div className="flex flex-col md:flex-row justify-around items-center text-center md:text-center mb-6 border-b border-gray-700 pb-6">

                    <div className="flex flex-col items-center mb-2 ">
                    <img src={logo} alt="Logo" className="h-16 md:h-20 w-auto" />
                    </div>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-1 text-center md:text-left md:ml-20">
                    {/* Logo Section */}
                    <StyledWrapper className="hidden md:block">
                    <h3 className="text-xl font-semibold mt-4 md:mt-0 text-left mb-2 ml-4">Social Links</h3>
                    <ul className="example-2">
                      <li className="icon-content">
                        <a data-social="linktree" aria-label="Linktree" href="https://linktr.ee/ardentsmiles" target="_blank">
                          <div className="filled" />
                          <BiLinkAlt size={20} />
                        </a>
                        <div className="tooltip">Linktree</div>
                      </li>
                      <li className="icon-content">
                        <a data-social="facebook" aria-label="Facebook" href="https://www.facebook.com/ardentsmiles/" target="_blank">
                          <div className="filled" />
                          <FaFacebook />
                        </a>
                        <div className="tooltip">Facebook</div>
                      </li>
                      <li className="icon-content">
                        <a data-social="instagram" aria-label="Instagram" href="https://www.instagram.com/ardentsmiles/" target="_blank">
                          <div className="filled" />
                          <FaInstagram />
                        </a>
                        <div className="tooltip">Instagram</div>
                      </li>
                      <li className="icon-content">
                        <a data-social="youtube" aria-label="YouTube" href="https://www.youtube.com/@vjardentsmiles" target="_blank">
                          <div className="filled" />
                          <FaYoutube />
                        </a>
                        <div className="tooltip">YouTube</div>
                      </li>
                      <li className="icon-content">
                        <a data-social="threads" aria-label="Threads" href="https://www.threads.net/@ardentsmiles" target="_blank">
                          <div className="filled" />
                          <BsThreads />
                        </a>
                        <div className="tooltip">Threads</div>
                      </li>
                      <li className="icon-content">
                        <a data-social="x" aria-label="X" href="https://x.com/ArdentSmiles" target="_blank">
                          <div className="filled" />
                          <FaXTwitter />
                        </a>
                        <div className="tooltip">X (Twitter)</div>
                      </li>
                      <li className="icon-content">
                        <a data-social="pinterest" aria-label="Pinterest" href="https://www.pinterest.com/ardentsmiles/" target="_blank">
                          <div className="filled" />
                          <FaPinterest />
                        </a>
                        <div className="tooltip">Pinterest</div>
                      </li>
                      <li className="icon-content">
                        <a data-social="justdial" aria-label="Justdial" href="https://www.justdial.com/Navi-Mumbai/Ardent-Smiles-Plot-No-220-221-Nerul/022PXX22-XX22-250619081353-N1V6_BZDET" target="_blank">
                          <div className="filled" />
                          <FaSearchLocation />
                        </a>
                        <div className="tooltip">Justdial</div>
                      </li>
                      <li className="icon-content">
                        <a data-social="linkedin" aria-label="LinkedIn" href="https://www.linkedin.com/in/ardent-smiles-nerul/" target="_blank">
                          <div className="filled" />
                          <FaLinkedin />
                        </a>
                        <div className="tooltip">LinkedIn</div>
                      </li>

                      <li className="icon-content">
                        <a data-social="clinicspot" aria-label="ClinicSpot" href="https://www.clinicspots.com/dentist/navi-mumbai" target="_blank">
                          <div className="filled" />
                          <FaHome />
                        </a>
                        <div className="tooltip">ClinicSpot</div>
                      </li>
                      
                    </ul>
    </StyledWrapper>
                    {/* Quick Links */}
                    <div className="md:max-w-[60%]">
                        <h3 className="text-xl font-semibold mt-4 md:mt-0">Quick Links</h3>
                        <ul className="text-gray-400 mt-2 space-y-2">
                            {[
                                { name: "Home", id: "home" },
                                { name: "About Clinic", id: "about" },
                                { name: "Services", id: "services" },
                                { name: "Dentist", id: "dentist" },
                                { name: "Gallery", id: "gallery" },
                                { name: "Testimonials", id: "testimonials" },
                                { name: "Contact Us", id: "contact" }

                            ].map((item) => (
                                <li
                                    key={item.id}
                                    className="hover:text-yellow-500 rounded-2xl transition cursor-pointer"
                                    onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" })}
                                >
                                    {item.name}
                                </li>
                            ))}
                        </ul>
                    </div>
                    {/* Open Hours */}
                    <div>
                      <h3 className="text-xl font-semibold mt-4 md:mt-0">Open Hours :</h3>
                      <p className="text-gray-400 mt-2 md:max-w-[100%] text-center md:text-left">Mon to Sat - 10 AM - 08 PM</p>
                      <p className="text-gray-400 mt-2 md:max-w-[100%] text-center md:text-left"><span>Sunday - 10 AM - 02 PM</span></p>

                      {/* Contact */}
                      <div className="mt-4">
                        <h3 className="text-xl font-semibold">Contact :</h3>
                        <p className="text-gray-400 mt-2 text-center md:text-left">
                          Phone:{" "}
                          <a href="tel:+918097592505" className="text-gray-400 hover:underline">
                            +91 80975 92505
                          </a>
                        </p>
                        <p className="text-gray-400 mt-1 text-center md:text-left">
                          Email:{" "}
                          <a href="mailto:ardentsmile2025@gmail.com" className="text-gray-400 hover:underline">
                            ardentsmile2025@gmail.com
                          </a>
                        </p>
                      </div>
                    </div>

                    <div>
                        <h3 className="text-xl font-semibold mt-4 md:mt-0">Address :</h3>
                        <p className="text-gray-400 mt-2 md:max-w-[60%] text-center md:text-left">Shop No. 02, Gr. Floor, Shivalik Apartment, Plot No. 220-221,
                        Sector 6, Nerul, Navi Mumbai, Maharashtra 400706</p>

                    </div>
                    {/* Location with Map */}
                    {/* <div>
                        <h3 className="text-xl font-semibold mt-4 md:mt-0">Location :</h3>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d30171.95363241192!2d73.066225!3d19.041997!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c217eaaaaaab%3A0xbe6a5da08409ee3!2sPerfect%2032%20Dentist%20Kharghar!5e0!3m2!1sen!2sin!4v1742559477921!5m2!1sen!2sin"
                            className="w-full h-54 mt-2 border-yellow-500 border-4 "
                            loading="lazy"
                        ></iframe>
                    </div> */}
                </div>
                <div className="md:hidden flex flex-wrap justify-center mt-6 gap-y-4 text-gray-400">
  {/* Row 1 - 5 icons */}
  <a href="https://linktr.ee/ardentsmiles" target="_blank" aria-label="Linktree" className="w-[18%] text-center ml-[9%]">
    <BiLinkAlt className="hover:text-white text-xl" />
  </a>
  <a href="https://www.facebook.com/ardentsmiles/" target="_blank" aria-label="Facebook" className="w-[18%] text-center">
    <FaFacebook className="hover:text-white text-xl" />
  </a>
  <a href="https://www.instagram.com/ardentsmiles/" target="_blank" aria-label="Instagram" className="w-[18%] text-center">
    <FaInstagram className="hover:text-white text-xl" />
  </a>
  <a href="https://www.youtube.com/@vjardentsmiles" target="_blank" aria-label="YouTube" className="w-[18%] text-center">
    <FaYoutube className="hover:text-white text-xl" />
  </a>
  <a href="https://www.threads.net/@ardentsmiles" target="_blank" aria-label="Threads" className="w-[18%] text-center">
    <BsThreads className="hover:text-white text-xl" />
  </a>

  {/* Row 2 - 4 icons, staggered using ml-[9%] to offset by half-icon width */}
  <a href="https://x.com/ArdentSmiles" target="_blank" aria-label="X" className="w-[18%] text-center ml-[9%]">
    <FaXTwitter className="hover:text-white text-xl" />
  </a>
  <a href="https://www.pinterest.com/ardentsmiles/" target="_blank" aria-label="Pinterest" className="w-[18%] text-center">
    <FaPinterest className="hover:text-white text-xl" />
  </a>
  <a href="#" target="_blank" aria-label="Justdial" className="w-[18%] text-center">
    <FaSearchLocation className="hover:text-white text-xl" />
  </a>
  <a href="https://www.linkedin.com/" target="_blank" aria-label="LinkedIn" className="w-[18%] text-center">
    <FaLinkedin className="hover:text-white text-xl" />
  </a>
</div>


                {/* Social Icons */}
                
                {/* Footer Bottom */}
                <p className="text-center text-gray-500 mt-6 text-lg">© 2025<span className="font-bold"> Ardent Smiles</span>  All Rights Reserved. </p>
               
            </div>
            
        </footer>
    );
};

export default Footer;
