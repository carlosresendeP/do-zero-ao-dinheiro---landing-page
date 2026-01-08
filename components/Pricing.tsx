import React from "react";
import { Check, ShieldCheck } from "lucide-react";

export const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-slate-900 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-5 bg-slate-800 rounded-3xl overflow-hidden border border-slate-700 shadow-2xl">
            {/* Left Side: Summary */}
            <div className="md:col-span-3 p-8 md:p-12 flex flex-col justify-center">
              <h2 className="text-3xl font-bold text-white mb-6">
                Tudo o que você precisa para começar a faturar
              </h2>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-slate-300">
                  <div className="w-6 h-6 rounded-full bg-brand-green/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-brand-green" />
                  </div>
                  <span>Ebook Completo (14 Capítulos)</span>
                </li>
                <li className="flex items-center gap-3 text-slate-300">
                  <div className="w-6 h-6 rounded-full bg-brand-green/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-brand-green" />
                  </div>
                  <span>Pack de Contratos & Documentos</span>
                </li>
                <li className="flex items-center gap-3 text-slate-300">
                  <div className="w-6 h-6 rounded-full bg-brand-green/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-brand-green" />
                  </div>
                  <span>Scripts de Vendas (Copy & Paste)</span>
                </li>
                <li className="flex items-center gap-3 text-slate-300">
                  <div className="w-6 h-6 rounded-full bg-brand-green/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-brand-green" />
                  </div>
                  <span>Lista de Ferramentas de IA</span>
                </li>
                <li className="flex items-center gap-3 text-slate-300">
                  <div className="w-6 h-6 rounded-full bg-brand-green/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-brand-green" />
                  </div>
                  <span>Acesso Vitalício & Atualizações</span>
                </li>
              </ul>

              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <ShieldCheck className="w-5 h-5 text-brand-green" />
                <span>Garantia incondicional de 7 dias</span>
              </div>
            </div>

            {/* Right Side: Price */}
            <div className="md:col-span-2 bg-brand-green p-8 md:p-12 flex flex-col justify-center items-center text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-black/10 w-32 h-32 rounded-full -mr-10 -mt-10 blur-2xl"></div>

              <p className="text-brand-dark/70 font-semibold mb-2 uppercase tracking-widest text-sm">
                Oferta de Lançamento
              </p>
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-brand-dark/50 text-xl line-through font-bold">
                  R$ 97,00
                </span>
              </div>

              <div className="flex items-center justify-center text-brand-dark mb-2">
                <span className="text-2xl font-bold self-start mt-2 mr-1">
                  R$
                </span>
                <span className="text-6xl font-black">17</span>
                <span className="text-3xl font-bold self-start mt-2">,89</span>
              </div>

              <p className="text-brand-dark font-medium mb-8">
                pagamento único
              </p>

              <button
                onClick={() =>
                  window.open("https://pay.kiwify.com.br/Tejbeyj", "_blank")
                }
                className="group relative w-full py-4 bg-brand-dark text-white font-bold rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 active:translate-y-0"
              >
                {/* Neon Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-brand-green via-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300" />
                <div className="absolute inset-0 bg-gradient-to-r from-brand-green via-cyan-400 to-blue-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />

                {/* Button Content */}
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <span className="group-hover:scale-110 transition-transform duration-300">
                    ⚡
                  </span>
                  COMPRAR AGORA
                  <span className="group-hover:scale-110 transition-transform duration-300">
                    ⚡
                  </span>
                </span>

                {/* Animated Border */}
                <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-brand-green/50 transition-colors duration-300" />
              </button>
              <p className="text-xs text-brand-dark/60 mt-4">
                Acesso imediato via e-mail
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
