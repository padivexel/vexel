import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PainPoints from "@/components/PainPoints";
import ServicesBento from "@/components/ServicesBento";
import Portfolio from "@/components/Portfolio";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#050816]">
      {/* Subtle low-opacity dot grid overlay */}
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none fixed inset-0 opacity-20"
      />

      {/* Ambient radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-48 right-1/4 h-[520px] w-[520px] rounded-full bg-cyan-500/[0.12] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/3 -left-32 h-[460px] w-[460px] rounded-full bg-indigo-500/[0.13] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 right-1/3 h-[380px] w-[380px] rounded-full bg-emerald-500/[0.07] blur-[140px]"
      />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <PainPoints />
        <ServicesBento />
        <Portfolio />
        <Process />
        <Pricing />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
