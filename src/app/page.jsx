"use client";

import Header from "../components/Header";
import Hero from "../components/Hero";
import About from "../components/About";
import Philosophy from "../components/Philosophy";
import VisionMission from "../components/VisionMission";
import Services from "../components/Services";
import Team from "../components/Team";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";
import OurPatner from "../components/OurPatner";
// import "../styles/animations.css";

export default function Home() {
  return (
    <main className="font-inter bg-gradient-to-b from-sky-50 to-gray-50 text-slate-900 scroll-smooth">
      <Header />
      <Hero />
      <About />
      <Philosophy />
      <VisionMission />
      <Services />
      <Team />
      <OurPatner />
      <Contact />
      <Footer />
      <ScrollToTop className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-[#0b3b5a] text-white shadow-lg hover:bg-[#12689c] hover:shadow-[#0b3b5a]/40 transition-all duration-300" />
    </main>
  );
}
