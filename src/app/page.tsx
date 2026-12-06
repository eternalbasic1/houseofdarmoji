import SectionMotion from "@/components/SectionMotion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/sections/Hero";
import WhatWeDo from "@/sections/WhatWeDo";
import Story from "@/sections/Story";
import Team from "@/sections/Team";
import Challenge from "@/sections/Challenge";
import Philosophy from "@/sections/Philosophy";
import Contact from "@/sections/Contact";

export default function Home() {
  return (
    <>
      <SectionMotion />
      <Navbar />
      <main id="main">
        <Hero />
        <WhatWeDo />
        <Story />
        <Team />
        <Challenge />
        <Philosophy />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
