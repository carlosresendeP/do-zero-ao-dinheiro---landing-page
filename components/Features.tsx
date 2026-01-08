import React from 'react';
import { FEATURES } from '../constants';

export const Features: React.FC = () => {
  return (
    <section className="py-24 bg-brand-dark">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-green font-mono font-bold tracking-wider uppercase text-sm">O Novo Método</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-2 mb-6">
            Programe Menos, <br />Fature Mais
          </h2>
          <p className="text-slate-400">
            Descubra como a Inteligência Artificial nivelou o jogo. Hoje, um iniciante com as ferramentas certas produz como um sênior.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, idx) => (
            <div key={idx} className="group p-6 bg-slate-800 rounded-2xl border border-slate-700 hover:border-brand-green transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 bg-brand-green/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-green text-brand-green group-hover:text-black transition-colors">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};