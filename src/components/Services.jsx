"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
const { fadeInUp, staggerContainer } = require("../styles/animation");

export default function Services() {
  const services = [
    { src: "/images/services-kapal.png", title: "Freight Forwarding (FCL & LCL)", desc: "Shipping management, documentation, and coordination of sea freight." },
    { src: "/images/services-truck.png", title: "Trucking", desc: "A fleet of trucks for land transportation and regional distribution." },
    { src: "/images/services_pom.png", title: "Fuel Industry Agents", desc: "Specialized services for the fuel industry in Kalimantan" },
  ];
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <motion.section
      id="services"
      ref={ref}
      variants={staggerContainer}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className="py-14 max-w-7xl mx-auto px-4"
    >
      <motion.h3 variants={fadeInUp} className="text-2xl font-bold text-[#0b3b5a] mb-4">Services</motion.h3>

      <motion.div variants={fadeInUp} className="grid md:grid-cols-3 gap-6">
        {services.map((s) => (
          <div key={s.title} className="bg-white rounded-xl shadow overflow-hidden">
            <img src={s.src} alt={s.title} className="h-44 w-full object-cover" loading="lazy" />
            <div className="p-4">
              <h4 className="font-semibold">{s.title}</h4>
              <p className="text-slate-600 text-sm mt-1">{s.desc}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </motion.section>
  );
}
