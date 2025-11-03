"use client";
import { motion } from "framer-motion";
import Image from "next/image";
const { fadeInUp, staggerContainer } = require("../styles/animation");

export default function VisionMission() {
  return (
    <motion.section
      id="vision"
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="py-20 bg-gray-50"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 space-y-20">
        {/* VISION */}
        <motion.div
          variants={fadeInUp}
          className="flex flex-col md:flex-row items-center gap-10"
        >
          {/* Text */}
          <div className="md:w-1/2 space-y-4">
            <h2 className="text-4xl font-bold text-[#0b3b5a]">Visi</h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              Menjadi perusahaan jasa transportasi dan logistik terkemuka yang
              berkomitmen untuk memberikan pelayanan terbaik, aman, dan tepat
              waktu kepada seluruh pelanggan di seluruh Indonesia.
            </p>
          </div>

          {/* Image */}
          <motion.div
            variants={fadeInUp}
            className="md:w-1/2 flex justify-center"
          >
            <Image
              src="/images/vission.jpg" // ganti dengan gambar visi kamu
              alt="Visi Perusahaan"
              width={500}
              height={350}
              className="rounded-2xl shadow-lg object-cover"
            />
          </motion.div>
        </motion.div>

        {/* MISSION */}
        <motion.div
          variants={fadeInUp}
          className="flex flex-col md:flex-row-reverse items-center gap-10"
        >
          {/* Text */}
          <div className="md:w-1/2 space-y-4">
            <h2 className="text-4xl font-bold text-[#0b3b5a]">Misi</h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              1. Menyediakan layanan transportasi dan logistik yang efisien dan andal. <br />
              2. Mengutamakan keselamatan dan kepuasan pelanggan. <br />
              3. Mengembangkan sumber daya manusia yang profesional dan berintegritas. <br />
              4. Menerapkan teknologi terkini untuk meningkatkan kinerja dan daya saing.
            </p>
          </div>

          {/* Image */}
          <motion.div
            variants={fadeInUp}
            className="md:w-1/2 flex justify-center"
          >
            <Image
              src="/images/mission.jpg" // ganti dengan gambar misi kamu
              alt="Misi Perusahaan"
              width={500}
              height={350}
              className="rounded-2xl shadow-lg object-cover"
            />
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
