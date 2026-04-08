import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { User, Phone, MessageSquare, ChevronDown } from "lucide-react";
import "./ContactForm.css"; // only for ::before

const CustomSelect = ({ value, onChange }) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();

  const options = [
    { label: "Panthashala Shantiniketan", value: "Shantiniketan" },
    { label: "Panthashala Dooars", value: "Dooars" },
  ];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!dropdownRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative mb-4" ref={dropdownRef}>
      <div
        onClick={() => setOpen(!open)}
        className="w-full px-4 py-3 border border-gray-300 rounded-full cursor-pointer flex justify-between items-center bg-white hover:border-green-700 transition outline-none focus:border-green-700"
      >
        <span className={value ? "text-black" : "text-gray-400"}>
          {value || "Enquire For"}
        </span>
        <ChevronDown size={18} className={`transition duration-300 ${open ? "rotate-180" : ""}`} />
      </div>

      {open && (
        <div className="absolute w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-20 overflow-hidden animate-fadeIn">
          {options.map((item, index) => (
            <div
              key={index}
              onClick={() => {
                onChange(item.value);
                setOpen(false);
              }}
              className="px-4 py-3 hover:bg-green-50 cursor-pointer text-sm transition"
            >
              {item.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    enquiry: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    setFormData({ name: "", phone: "", enquiry: "", message: "" });
  };

  return (
    <section className="relative w-full min-h-[85vh] contact-section flex items-center p-0">
      <div className="container mx-auto flex flex-col md:flex-row relative px-4 z-10">
        {/* LEFT TEXT */}
        <div className="w-full md:w-1/2 flex items-center text-white pr-30 py-10">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: false }}
          >
            <h2 className="text-3xl md:text-4xl font-semibold mb-4">Enquire Now</h2>
            <p className="text-lg md:text-xl leading-relaxed">
              Plan your perfect stay with Panthashala. Whether it's a peaceful retreat or a nature escape, we are here to assist you.
            </p>
          </motion.div>
        </div>

        {/* RIGHT FORM */}
        <div className="w-full md:w-1/2 flex justify-end md:justify-start relative">
          <motion.form
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-lg -mt-20 md:mt-0 md:-ml-16"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: false }}
          >
            {/* Name */}
            <div className="mb-4 relative">
              <User size={18} className="absolute left-4 top-4 text-gray-400" />
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full outline-none focus:border-green-700 focus:ring-0"
              />
            </div>

            {/* Phone */}
            <div className="mb-4 relative">
              <Phone size={18} className="absolute left-4 top-4 text-gray-400" />
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full outline-none focus:border-green-700 focus:ring-0"
              />
            </div>

            {/* Custom Select */}
            <CustomSelect
              value={formData.enquiry}
              onChange={(val) => setFormData({ ...formData, enquiry: val })}
            />

            {/* Message */}
            <div className="mb-6 relative">
              <MessageSquare size={18} className="absolute left-4 top-4 text-gray-400" />
              <textarea
                rows="4"
                placeholder="Your Message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-2xl outline-none focus:border-green-700 focus:ring-0"
              ></textarea>
            </div>

            {/* Button */}
<button
  type="submit"
  className="w-full bg-green-700 text-white py-3 rounded-full font-medium hover:bg-green-800 transition cursor-pointer"
>
  Submit Enquiry
</button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;