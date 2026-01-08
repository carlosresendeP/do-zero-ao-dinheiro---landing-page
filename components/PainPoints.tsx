import React from 'react';
import { AlertTriangle, Clock, Frown } from 'lucide-react';

export const PainPoints: React.FC = () => {
  return (
    <section className="py-20 bg-slate-900 border-y border-slate-800">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Você está preso no <span className="text-red-500">"Tutorial Hell"</span>?
          </h2>
          <p className="text-slate-400 text-lg">
            A maioria dos iniciantes comete os mesmos erros e desiste antes de ganhar o primeiro real.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-slate-800/50 p-8 rounded-xl border border-slate-700 hover:border-red-500/50 transition-colors">
            <Clock className="w-12 h-12 text-red-500 mb-6" />
            <h3 className="text-xl font-bold text-white mb-3">Estuda por anos, não executa nada</h3>
            <p className="text-slate-400">
              Você acumula cursos e certificados, mas morre de medo de pegar um projeto real porque acha que "não está pronto".
            </p>
          </div>
          
          <div className="bg-slate-800/50 p-8 rounded-xl border border-slate-700 hover:border-red-500/50 transition-colors">
            <Frown className="w-12 h-12 text-red-500 mb-6" />
            <h3 className="text-xl font-bold text-white mb-3">Medo de Vender</h3>
            <p className="text-slate-400">
              Você acha que precisa ser um "vendedor chato". Na verdade, pequenos negócios estão desesperados pela sua ajuda e você não sabe.
            </p>
          </div>

          <div className="bg-slate-800/50 p-8 rounded-xl border border-slate-700 hover:border-red-500/50 transition-colors">
            <AlertTriangle className="w-12 h-12 text-red-500 mb-6" />
            <h3 className="text-xl font-bold text-white mb-3">Síndrome do Impostor</h3>
            <p className="text-slate-400">
              Acha que precisa saber C++, Java e Assembly para fazer um site de pizzaria. Spoiler: Eles só querem que o site funcione.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};