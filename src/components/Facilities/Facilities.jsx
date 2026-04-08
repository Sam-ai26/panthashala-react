import React from "react";
import { motion } from "framer-motion";
import {
  Wifi,
  Car,
  Utensils,
  ShieldCheck,
  Trees,
  BedDouble,
  Fan,
  Bath,
  Coffee,
  Tv,
  MapPin,
  Phone,
} from "lucide-react";

const facilities = [
  { icon: <Wifi size={28} />, title: "Free Wi-Fi" },
  { icon: <Car size={28} />, title: "Parking" },
  { icon: <Utensils size={28} />, title: "Dining" },
  { icon: <ShieldCheck size={28} />, title: "Security" },
  { icon: <Trees size={28} />, title: "Nature" },
  { icon: <BedDouble size={28} />, title: "Rooms" },
  { icon: <Fan size={28} />, title: "Air Cooling" },
  { icon: <Bath size={28} />, title: "Bathrooms" },
  { icon: <Coffee size={28} />, title: "Tea/Coffee" },
  { icon: <Tv size={28} />, title: "Television" },
  { icon: <MapPin size={28} />, title: "Prime Location" },
  { icon: <Phone size={28} />, title: "Room Service" },
];

const Facilities = () => {
  return (
    <section className="facilities-wrapper py-23 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <h2 className="text-3xl md:text-4xl font-semibold mb-3">
            Facilities at Panthashala
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {facilities.map((item, index) => (
            <motion.div
              key={index}
              className="facility-card bg-white rounded-2xl p-6 flex flex-col items-center justify-center text-center"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <div className="icon mb-3 text-teal-700">
                {item.icon}
              </div>
              <h4 className="text-sm font-medium">
                {item.title}
              </h4>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Facilities;