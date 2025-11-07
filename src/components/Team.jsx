"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
const { fadeInUp, staggerContainer } = require("../styles/animation");

export default function Team() {
  const values = [
    { title: "Commitment", desc: "Keeping promises, consistent, dependable." },
    { title: "Integrity", desc: "Be honest, transparent, and responsible." },
    { title: "Innovation", desc: "Always seeking new solutions for efficiency." },
    { title: "Professionalism", desc: "A professional team that prioritizes quality." },
    { title: "Collaboration", desc: "Strong partnerships for mutual growth." },
  ];
  const members = [
    { src: "/images/team-1.jpg", name: "H. Musriadi", role: "Commissioner" },
    { src: "/images/team-2.jpg", name: "Muhammad Jainuddin", role: "President Director" },
    { src: "/images/team-3.jpg", name: "Fuad Yamani", role: "Operation Manager" },
    { src: "/images/team-4.jpg", name: "Abdul Aziz Kusuma", role: "Logistic Manager" },
  ];
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <motion.section
      id="team"
      ref={ref}
      variants={staggerContainer}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className="py-14 max-w-7xl mx-auto px-4"
    >
      <motion.h3 variants={fadeInUp} className="text-2xl font-bold text-[#0b3b5a] mb-4">Team</motion.h3>
      <motion.div variants={fadeInUp} className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
        {members.map((m) => (
          <div key={m.name} className="bg-white p-4 rounded-xl shadow text-center">
            <img src={m.src} alt={m.name} className="w-24 h-24 mx-auto rounded-full object-cover mb-3" loading="lazy" />
            <div className="font-semibold">{m.name}</div>
            <div className="text-slate-500 text-sm">{m.role}</div>
          </div>
        ))}
      </motion.div>
      
      <div className="mt-6">
        <h4 className="font-semibold mb-3">Our Values</h4>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {values.map((v) => (
            <div key={v.title} className="bg-white p-4 rounded-lg shadow">
              <h5 className="font-semibold mb-1">{v.title}</h5>
              <p className="text-slate-600 text-sm">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
