import React from "react";
import { Hero } from "./components/Hero";
import { PainPoints } from "./components/PainPoints";
import { Features } from "./components/Features";
import { AITools } from "./components/AITools";
import { SiteTypes } from "./components/SiteTypes";
import { Curriculum } from "./components/Curriculum";
import { Bonuses } from "./components/Bonuses";
import { Testimonials } from "./components/Testimonials";
import { FAQ } from "./components/FAQ";
import { Pricing } from "./components/Pricing";
import { Footer } from "./components/Footer";
import { StickyCTA } from "./components/StickyCTA";

function App() {
  return (
    <div className="min-h-screen bg-brand-dark text-slate-100 font-sans">
      <nav className="fixed w-full z-50 bg-brand-dark/80 backdrop-blur border-b border-slate-800">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tighter text-white flex flex-col items-left">
            <div>
              <span className="text-brand-green">&lt;</span>
              Do Zero ao Dinheiro
              <span className="text-brand-green">&gt;</span>
            </div>
            <span className="text-sm text-gray-400 font-light leading-none">
              dev.carlosresende
            </span>
          </div>
          <a
            href="#pricing"
            className="text-sm font-semibold bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors border border-white/10"
          >
            Garantir Vaga
          </a>
        </div>
      </nav>

      <main>
        <Hero />
        <PainPoints />
        <Features />
        <AITools />
        <SiteTypes />
        <Curriculum />
        <Bonuses />
        {/* <Testimonials /> */}
        <FAQ />
        <Pricing />
      </main>

      <Footer />
      <StickyCTA />
    </div>
  );
}

export default App;
