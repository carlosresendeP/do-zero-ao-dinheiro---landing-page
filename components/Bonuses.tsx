import React from 'react';
import { BONUSES } from '../constants';
import { Gift, Lock } from 'lucide-react';

export const Bonuses: React.FC = () => {
  return (
    <section className="py-20 bg-brand-dark">
      <div className="container mx-auto px-4">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl border border-slate-700 p-8 md:p-16 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <Gift className="w-64 h-64 text-white" />
          </div>

          <div className="relative z-10">
            <div className="mb-12">
              <span className="inline-block px-4 py-1 rounded bg-yellow-500/20 text-yellow-500 font-bold text-sm mb-4">
                SOMENTE HOJE
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Bônus Exclusivos Grátis
              </h2>
              <p className="text-slate-400 text-lg">
                Levando o ebook agora, você economiza <span className="text-brand-green font-bold">R$ 591,00</span> em materiais complementares.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {BONUSES.map((bonus, idx) => (
                <div key={idx} className="bg-slate-900/80 p-6 rounded-xl border border-slate-700 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <Lock className="w-8 h-8 text-yellow-500" />
                    <span className="text-xs font-mono text-slate-500 line-through">{bonus.value}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{bonus.title}</h3>
                  <p className="text-slate-400 text-sm mb-4 flex-grow">
                    {bonus.description}
                  </p>
                  <div className="mt-auto pt-4 border-t border-slate-800">
                    <span className="text-brand-green font-bold text-sm uppercase tracking-wider">
                      GRÁTIS NESSA OFERTA
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};