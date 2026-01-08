import React, { useState, useEffect } from "react";

export const StickyCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling past hero (approx 600px)
      if (window.scrollY > 600) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full p-4 bg-slate-900/90 backdrop-blur border-t border-slate-700 z-50 md:hidden animate-fade-in-up">
      <div className="flex justify-between items-center gap-4">
        <div>
          <p className="text-xs text-slate-400">Oferta Especial</p>
          <p className="text-xl font-bold text-white">R$ 17,89</p>
        </div>
        <button
          onClick={() =>
            window.open("https://pay.kiwify.com.br/cPJpY3J", "_blank")
          }
          className="group relative flex-1 bg-brand-green text-brand-dark font-bold py-3 px-6 rounded-lg text-center overflow-hidden"
        >
          {/* Neon Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-green via-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 blur-lg transition-opacity duration-300" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-green via-cyan-400 to-blue-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />

          <span className="relative z-10 flex items-center justify-center gap-2">
            <span className="group-hover:scale-110 transition-transform duration-300">
              ⚡
            </span>
            Quero Comprar
          </span>
        </button>
      </div>
    </div>
  );
};
