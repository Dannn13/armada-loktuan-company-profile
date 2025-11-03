"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
const { fadeInUp, staggerContainer } = require("../styles/animation");

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <motion.section
      id="about"
      ref={ref}
      variants={staggerContainer}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className="py-14 max-w-7xl mx-auto px-4"
    >
      <motion.h2 variants={fadeInUp} className="text-2xl font-bold text-[#0b3b5a] mb-3 text-center">
        About
      </motion.h2>
      <motion.p variants={fadeInUp} className="text-slate-600 leading-relaxed text-center">
        PT Armada Loktuan Mandiri is a reputable local enterprise specializing in forwarding and trucking services, established in 2019 and headquartered in Bontang, East Kalimantan. Founded by Bontang-born entrepreneur with a strong vision to elevate the city’s presence on both national and international stages, the company was built upon the spirit of growth and industrial advancement surrounding the Bontang Pier area. With the support of a team of skilled and professional personnel, PT Armada Loktuan Mandiri is dedicated to providing integrated, reliable, and efficient logistics solutions, ensuring that every client receives services of the highest standard and operational excellence.
      </motion.p>

      <motion.div variants={fadeInUp} className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <h4 className="font-semibold mb-2">Legal & Permits</h4>
          <ul className="text-slate-600 text-sm list-disc pl-5">
            <li>SIUJPT Number : 503/6350/SIUJPT-HUB/DPMPTSP/XI/2019</li>
            <li>Company’s Deed : No. 22 Tanggal 28-03-2019 Notaris: Juliansyah, S.H</li>
            <li>SK MenKumHam : AHU-0098743.AH.010.02.TAHUN 2019</li>
            <li>SK Domisili : 470/12/KEL-LT</li>
            <li>NPWP : 0912 66921572 400</li>
            <li>NIB : 9120206662443</li>
            <li>Business Activity : Peraturan Menteri Perhubungan No. 49 Tahun 2017 Tentang Penyelenggaraan dan pengusahaan jasa pengurusan transportasi</li>
          </ul>
        </div>

        <motion.div variants={fadeInUp} className="bg-gradient-to-b from-[#17a2b8]/10 to-[#0b3b5a]/5 p-4 rounded-lg">
          <h4 className="font-semibold mb-2">Our Promise</h4>
          <p className="text-slate-600 text-sm">Memberikan solusi logistik yang praktis, aman, dan tepat waktu. Menjalin kemitraan jangka panjang melalui layanan yang dapat diandalkan.</p>
        </motion.div>
        </motion.div>
    </motion.section>
  );
}
