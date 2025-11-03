"use client";
import Image from "next/image";
import { motion } from "framer-motion";
const { fadeInUp } = require("../styles/animation");

export default function OurPartner() {
  return (
    <motion.section
      id="our-partner"
      variants={fadeInUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="py-20 bg-white"
    >
      <div className="max-w-6xl mx-auto px-6 text-center space-y-8">
        {/* <h2 className="text-4xl font-bold text-[#0b3b5a]">Our Partner</h2> */}
        <p className="text-gray-600">
          <b>Kami bekerja sama dengan berbagai mitra strategis untuk memberikan layanan terbaik.</b>
        </p>

        <div className="relative w-full h-56 sm:h-72 md:h-96 lg:h-[550px]">
          <Image
            src="/images/our-patner.png" // ganti sesuai file kamu
            alt="Our Partner Banner"
            fill
            priority
            className="object-contain md:object-cover object-center rounded-xl"
          />
        </div>
      </div>
    </motion.section>
  );
}
