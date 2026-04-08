import React from "react";
import { motion } from "framer-motion";
import award1 from "../../assets/images/awards-img.jpg";

const Awards = () => {
  return (
    <section className="awards-wrapper bg-[#F2F2F2] min-h-[85vh] flex items-center">
      
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-10 items-center">

        {/* ===== left: CONTENT ===== */}
        <motion.div
          className="award-content"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <p className="text-gray-600 leading-relaxed text-[22px]">
            Panthashala has been recognized for its excellence in hospitality,
            service quality, and guest satisfaction. Our journey reflects a
            commitment to creating memorable experiences.
          </p>
        </motion.div>

        {/* ===== right: IMAGE ===== */}
        <motion.div
          className="award-collage"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <img
            src={award1}
            alt="award"
            className="w-full h-full object-cover rounded-lg"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default Awards;