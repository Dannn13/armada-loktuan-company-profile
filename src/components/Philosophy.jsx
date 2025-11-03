"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
const { fadeInUp, staggerContainer } = require("../styles/animation");

export default function Philosophy() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <motion.section
      id="philosophy"
      ref={ref}
      variants={staggerContainer}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className="py-14 max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center"
    >
      <motion.div variants={fadeInUp}>
        <img src="/images/logo_philosophy.jpg" alt="Philosophy" className="rounded-xl shadow-lg object-cover w-full" loading="lazy" />
      </motion.div>

      <motion.div variants={fadeInUp}>
        <h3 className="text-2xl font-bold text-[#0b3b5a] mb-3">Philosophy / Logo Philosophy</h3>
        <p className="text-slate-600 mb-3">
          The logo for "Armada Loktuan Mandiri" is a minimalist, symbolic monogram focused on the capital letter 'A'. It seamlessly integrates the company's dual services: trucking and maritime logistics.
        </p>
        <ul className="list-disc pl-5 text-slate-600">
          <li>Core Element ('A'): The solid, bold 'A' serves as the anchor, representing "Armada", Stability, and Reliability.</li>
          <li>Trucking Element (Land): The crossbar or top section of the 'A' subtly features dynamic speed lines or a minimalist truck silhouette, symbolizing forward momentum, speed, and efficient land transport</li>
          <li>Maritime Element (Sea): The base/feet of the 'A' are transformed into a flowing wave or dynamic current, representing the maritime fleet and sea freight capabilities.</li>
          <li>Unifying Theme: The entire design utilizes continuous, integrated lines to illustrate a seamless, integrated supply chain (multimodal logistics).</li>
          <li>Color Palette: Dominated by Navy Blue (for trust and professionalism) with Aqua Blue/Teal accents (for movement and dynamic flow).</li>
        </ul>
      </motion.div>
    </motion.section>
  );
}
