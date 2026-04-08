import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

import { MapPin, Phone, Mail } from "lucide-react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

import logo from "../../assets/images/ftr-logo.png";

const Footer = () => {
  return (
    <footer className="footer-wrapper bg-white pt-16">

      {/* ===== TOP: CONTACT CARDS ===== */}
      <div className="container mx-auto px-4 grid md:grid-cols-3 gap-6 mb-14">

        {/* Card 1 */}
        <div className="footer-card">
          <h3>Corporate Office Kolkata</h3>
          <p>
            <MapPin size={16} />
            Kolkata 700095
          </p>
          <p>
            <Phone size={16} />
            <a href="tel:9874422294">98744 22294</a>
          </p>
          <p>
            <Mail size={16} />
            <a href="mailto:amarpanthashala@gmail.com">
              amarpanthashala@gmail.com
            </a>
          </p>
        </div>

        {/* Card 2 */}
        <div className="footer-card">
          <h3>Panthashala Shantiniketan</h3>
          <p>
            <MapPin size={16} />
            Bolpur, West Bengal
          </p>
          <p>
            <Phone size={16} />
            <a href="tel:8327371018">83273 71018</a>
          </p>
          <p>
            <Mail size={16} />
            <a href="mailto:amarpanthashala@gmail.com">
              amarpanthashala@gmail.com
            </a>
          </p>
        </div>

        {/* Card 3 */}
        <div className="footer-card">
          <h3>Panthashala Dooars</h3>
          <p>
            <MapPin size={16} />
            West Bengal
          </p>
          <p>
            <Phone size={16} />
            <a href="tel:7679568882">76795 68882</a>
          </p>
          <p>
            <Mail size={16} />
            <a href="mailto:amarpanthashala@gmail.com">
              amarpanthashala@gmail.com
            </a>
          </p>
        </div>

      </div>

      {/* ===== MIDDLE ===== */}
      <div className="border-t border-gray-200 py-8">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Logo */}
          <Link to="/">
            <img src={logo} alt="Panthashala Logo" className="h-16 object-contain" />
          </Link>

          {/* Navigation Links */}
          <div className="flex flex-wrap justify-center gap-5 text-sm">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/shantiniketan">Shantiniketan</Link>
            <Link to="/dooars">Dooars</Link>
            <Link to="/facilities">Facilities</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/faq">FAQ</Link>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4 text-green-700 text-lg">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <FaFacebookF className="social-icon" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <FaInstagram className="social-icon" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer">
              <FaYoutube className="social-icon" />
            </a>
          </div>

        </div>
      </div>

      {/* ===== BOTTOM ===== */}
      <div className="footer-bottom text-center py-4 text-sm">
        © 2026 Panthashala. All Rights Reserved
      </div>

    </footer>
  );
};

export default Footer;