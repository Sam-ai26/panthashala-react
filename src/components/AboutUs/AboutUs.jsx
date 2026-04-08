import React from "react";
import { motion } from "framer-motion";
import aboutImg from "../../assets/images/about-panthashala.jpg";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const AboutUs = () => {
  return (
    <section className="relative py-28 overflow-hidden">

      {/* ===== BACKGROUND IMAGE ===== */}
      <div className="absolute inset-0">
        <img
          src={aboutImg}
          alt="About Panthashala"
          className="w-full h-full object-cover scale-105"
        />
      </div>

      <div className="relative container mx-auto px-4">

        {/* ===== FLOATING CARD ===== */}
        <motion.div
          className="max-w-xl bg-black/35 backdrop-blur-xl border border-white/20 rounded-3xl p-10 md:p-12 text-white shadow-2xl ml-auto"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >

          {/* SMALL LABEL */}
          <span className="uppercase text-xs tracking-widest text-gray-200">
            About Us
          </span>

          {/* TITLE */}
          <h2 className="text-3xl md:text-5xl font-semibold mt-3 mb-6 leading-tight">
            A Peaceful Stay <br /> in Nature
          </h2>

          {/* TEXT */}
          <p className="text-sm md:text-base mb-4 text-gray-200 leading-relaxed">
            Welcome to Panthashala, your home away from home in Shantiniketan
            and the serene Dooars. Surrounded by lush greenery and calm
            landscapes, we offer a retreat that reconnects you with nature.
          </p>

          <p className="text-sm md:text-base mb-8 text-gray-200 leading-relaxed">
            With modern comforts and a warm, homely touch, every stay is crafted
            to be peaceful, memorable, and deeply relaxing.
          </p>

          {/* CTA */}
          <Link
            to="/about"
            className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 hover:gap-3"
          >
            Know More
            <ArrowRight size={18} />
          </Link>

        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;