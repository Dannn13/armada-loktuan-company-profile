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
            <h2 className="text-4xl font-bold text-[#0b3b5a]">Vision</h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              To be a leading transportation and logistics service company committed to providing the best, safe, and timely service to all customers throughout Indonesia.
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
            <h2 className="text-4xl font-bold text-[#0b3b5a]">Mission</h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              1. Providing efficient and reliable transportation and logistics services. <br />
              2. Prioritizing customer safety and satisfaction. <br />
              3. Developing professional and ethical human resources. <br />
              4. Implementing the latest technology to improve performance and competitiveness.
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
