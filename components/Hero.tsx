import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { HERO_HEADLINE, HERO_SUBHEADLINE } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-brand-green/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green/10 border border-brand-green/20 text-brand-green text-sm font-medium mb-8 animate-fade-in-up">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-green"></span>
          </span>
          Atualizado para 2026: Era da IA
        </div>

        <span className="text-brand-red text-lg font-medium mb-8 animate-fade-in-up text-center bg-brand-red/10 border border-brand-red/20 px-3 py-1 rounded-full">
          E-book
        </span>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
          <span className="block text-white">Do Zero ao Dinheiro</span>
          <span className="gradient-text">Com Programação</span>
        </h1>

        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          {HERO_SUBHEADLINE}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a href="#pricing" className="w-full sm:w-auto px-8 py-4 bg-brand-green hover:bg-[#00c985] text-brand-dark font-bold rounded-lg transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(0,229,153,0.4)] flex items-center justify-center gap-2">
            Quero Acessar Agora
            <ArrowRight className="w-5 h-5" />
          </a>
          <a href="#curriculum" className="w-full sm:w-auto px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg border border-slate-700 transition-colors">
            Ver Conteúdo
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-brand-green" />
            <span>Sem experiência necessária</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-brand-green" />
            <span>Focado em dinheiro rápido</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-brand-green" />
            <span>Ferramentas de IA Inclusas</span>
          </div>
        </div>
        
        {/* Mockup Placeholder */}
        <div className="mt-16 relative max-w-4xl mx-auto">
             <div className="absolute -inset-1 bg-gradient-to-r from-brand-green to-blue-600 rounded-2xl blur opacity-20"></div>
             <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-8 shadow-2xl">
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <div className="ml-4 px-3 py-1 bg-slate-800 rounded text-xs text-slate-400 font-mono">ebook-viewer.tsx</div>
                </div>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="space-y-4 text-left">
                        <h3 className="text-2xl font-bold text-white">O Guia de Bolso do Desenvolvedor Rico</h3>
                        <p className="text-slate-400">Transforme linhas de código em depósitos bancários. Este não é um livro acadêmico. É um manual de guerra para o mercado digital.</p>
                        <div className="flex items-center gap-4 pt-4">
                           <div className="text-center">
                               <p className="text-2xl font-bold text-brand-green">14+</p>
                               <p className="text-xs text-slate-500 uppercase">Capítulos</p>
                           </div>
                           <div className="w-px h-8 bg-slate-700"></div>
                           <div className="text-center">
                               <p className="text-2xl font-bold text-brand-green">5</p>
                               <p className="text-xs text-slate-500 uppercase">Bônus</p>
                           </div>
                           <div className="w-px h-8 bg-slate-700"></div>
                           <div className="text-center">
                               <p className="text-2xl font-bold text-brand-green">100%</p>
                               <p className="text-xs text-slate-500 uppercase">Prático</p>
                           </div>
                        </div>
                    </div>
                    <div className="relative h-64 md:h-80 w-full rounded-lg overflow-hidden border border-slate-700 shadow-inner group">
                         <img 
                            src="https://picsum.photos/600/800?grayscale" 
                            alt="Book Cover Mockup" 
                            className="object-cover w-full h-full opacity-60 group-hover:opacity-80 transition-opacity duration-500"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="bg-black/70 backdrop-blur-sm px-6 py-3 border border-brand-green/50 rounded text-brand-green font-mono font-bold text-xl tracking-widest">
                                &lt;COVER_MOCKUP /&gt;
                            </span>
                        </div>
                    </div>
                </div>
             </div>
        </div>
      </div>
    </section>
  );
};