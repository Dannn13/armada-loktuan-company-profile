"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
const { fadeInUp, staggerContainer } = require("../styles/animation");

export default function Hero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <motion.section
      ref={ref}
      variants={staggerContainer}
      initial="hidden"
      animate={isInView ? "show" : "hidden"}
      className="grid md:grid-cols-2 gap-8 items-center py-20 max-w-7xl mx-auto px-4"
    >
      <motion.div variants={fadeInUp}>
        <div className="inline-block bg-[#17a2b8]/10 text-[#17a2b8] font-semibold px-3 py-1 rounded-full text-sm mb-3">
          PT Armada Loktuan Mandiri
        </div>
        <h1 className="text-4xl font-bold text-[#0b3b5a] mb-4">
          Solusi Logistik Terintegrasi — Freight Forwarding &amp; Trucking
        </h1>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Berbasis di Bontang sejak 2019. Kami menyediakan layanan forwarding, trucking, dan solusi logistik multimoda
          yang aman dan tepat waktu untuk klien korporat di Kalimantan dan sekitarnya.
        </p>
        <div className="flex gap-3">
          <a href="#contact" className="bg-[#17a2b8] text-white px-4 py-2 rounded-md font-semibold">
            Hubungi Kami
          </a>
          <a href="#services" className="border border-[#0b3b5a] px-4 py-2 rounded-md font-semibold text-[#0b3b5a]">
            Lihat Layanan
          </a>
        </div>
      </motion.div>

      <motion.div variants={fadeInUp}>
        <img
          src="/images/hero-page.png"
          alt="Armada Loktuan Mandiri"
          className="rounded-xl shadow-xl object-cover w-full"
          loading="lazy"
        />
      </motion.div>
    </motion.section>
  );
}
