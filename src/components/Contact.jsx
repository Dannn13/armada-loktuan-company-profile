"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
const { fadeInUp, staggerContainer } = require("../styles/animation");

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <motion.section
      id="contact"
      ref={ref}
      variants={staggerContainer}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className="py-14 max-w-7xl mx-auto px-4"
    >
      <motion.h3 variants={fadeInUp} className="text-2xl font-bold text-[#0b3b5a] mb-4">Contact</motion.h3>

      <motion.div variants={fadeInUp} className="grid md:grid-cols-2 gap-6">
        <form onSubmit={(e)=>{ e.preventDefault(); alert('Pesan terkirim (simulasi).'); }} className="flex flex-col gap-3">
          <input className="p-3 rounded border" placeholder="Name" required />
          <input type="email" className="p-3 rounded border" placeholder="Email" required />
          <input className="p-3 rounded border" placeholder="Company (opsional)" />
          <textarea className="p-3 rounded border" rows="5" placeholder="Message" required />
          <button className="bg-[#0b3b5a] text-white py-2 rounded-md font-semibold">Send</button>
        </form>

        <aside className="bg-white p-4 rounded-lg shadow">
          <h4 className="font-semibold mb-2">Contact Us</h4>
          <p className="text-slate-600 text-sm mb-3">
            +62 81295020693/+62 87805670172<br />
            marketing@armadaloktuanmandiri.com<br />
            www.armadaloktuanmandiri.com
          </p>
          <div className="border-t pt-3 text-slate-600 text-sm">Kantor 1: Bontang, East Kalimantan, Indonesia<br />Kantor 2: Curug, Kab. Tangerang, Indonsia</div>
        </aside>
      </motion.div>
    </motion.section>
  );
}
