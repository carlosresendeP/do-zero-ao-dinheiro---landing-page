import React from 'react';
import { CHAPTERS } from '../constants';
import { Check } from 'lucide-react';

export const Curriculum: React.FC = () => {
  return (
    <section id="curriculum" className="py-24 bg-slate-900 relative overflow-hidden">
       {/* Decorative Elements */}
       <div className="absolute right-0 top-1/4 w-64 h-64 bg-brand-green/5 rounded-full blur-[80px] pointer-events-none" />
       
      <div className="container mx-auto px-4 relative z-10">
        <div className="mb-16 md:text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">O Que Você Vai Dominar</h2>
          <p className="text-slate-400">
            Um roteiro passo-a-passo, sem enrolação. Do zero absoluto ao primeiro contrato assinado.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          <div className="flex flex-col gap-6">
            {CHAPTERS.slice(0, 3).map((chapter, idx) => (
              <div key={idx} className="flex gap-4 p-6 rounded-xl bg-slate-800/40 border border-slate-700/50 backdrop-blur-sm hover:bg-slate-800 transition-colors">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center font-mono font-bold text-brand-green border border-slate-600">
                  {chapter.number}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{chapter.title}</h3>
                  <p className="text-slate-400 mb-4 text-sm leading-relaxed">{chapter.description}</p>
                  <ul className="space-y-2">
                    {chapter.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                        <Check className="w-4 h-4 text-brand-green mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-6">
            {CHAPTERS.slice(3).map((chapter, idx) => (
              <div key={idx} className="flex gap-4 p-6 rounded-xl bg-slate-800/40 border border-slate-700/50 backdrop-blur-sm hover:bg-slate-800 transition-colors">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center font-mono font-bold text-brand-green border border-slate-600">
                  {chapter.number}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{chapter.title}</h3>
                  <p className="text-slate-400 mb-4 text-sm leading-relaxed">{chapter.description}</p>
                  <ul className="space-y-2">
                    {chapter.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                        <Check className="w-4 h-4 text-brand-green mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
            
            {/* CTA Box inside Curriculum - Flex 1 to fill remaining space if needed */}
             <div className="flex-1 p-8 rounded-xl bg-gradient-to-br from-brand-green/20 to-brand-green/5 border border-brand-green/30 flex flex-col justify-center items-center text-center min-h-[200px]">
                <h3 className="text-2xl font-bold text-white mb-2">E muito mais...</h3>
                <p className="text-slate-300 mb-6">Portfólio estratégico, LinkedIn para B2B e Parcerias.</p>
                <a href="#pricing" className="px-6 py-2 bg-brand-green text-brand-dark font-bold rounded hover:bg-white transition-colors shadow-lg shadow-brand-green/20">
                    Ver Oferta Especial
                </a>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};