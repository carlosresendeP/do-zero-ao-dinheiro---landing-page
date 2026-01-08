import React from "react";
import { Sparkles, Code2, Zap, Brain } from "lucide-react";

export const AITools: React.FC = () => {
  const tools = [
    {
      icon: Brain,
      name: "Google AI Studio",
      description:
        "Gratuito, poderoso e em português. Perfeito para gerar código HTML/CSS/JS completo.",
      color: "from-blue-500 to-cyan-500",
      features: [
        "Geração de código completo",
        "Interface em português",
        "100% gratuito",
      ],
    },
    {
      icon: Sparkles,
      name: "Lovable",
      description:
        "Cria sites responsivos com design moderno automaticamente. Interface visual e intuitiva.",
      color: "from-purple-500 to-pink-500",
      features: ["Design automático", "Responsivo", "Interface visual"],
    },
    {
      icon: Code2,
      name: "VS Code + Copilot",
      description:
        "Editor profissional com IA que sugere código completo enquanto você digita.",
      color: "from-brand-green to-emerald-500",
      features: [
        "Autocomplete inteligente",
        "Correção de erros",
        "Boas práticas",
      ],
    },
    {
      icon: Zap,
      name: "Cursor",
      description:
        "Editor construído especificamente para trabalhar com IA. Mais simples para iniciantes.",
      color: "from-orange-500 to-yellow-500",
      features: ["IA integrada", "Interface amigável", "Ótimo para aprender"],
    },
  ];

  return (
    <section className="py-24 bg-brand-dark relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-green/20 rounded-full blur-[120px] animate-pulse" />
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px] animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-green/10 border border-brand-green/20 text-brand-green text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Ferramentas Profissionais</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Crie Sites com{" "}
            <span className="gradient-text">Inteligência Artificial</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Você não precisa ser um programador sênior. Com essas ferramentas de
            IA, você cria sites profissionais em minutos.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {tools.map((tool, index) => (
            <div
              key={index}
              className="group relative bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-brand-green/50 transition-all duration-500 hover:-translate-y-2 animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Glow Effect on Hover */}
              <div
                className="absolute -inset-0.5 bg-gradient-to-r opacity-0 group-hover:opacity-20 blur transition-opacity duration-500 rounded-2xl"
                style={{
                  background: `linear-gradient(to right, ${tool.color})`,
                }}
              />

              <div className="relative">
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <tool.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-brand-green transition-colors">
                  {tool.name}
                </h3>
                <p className="text-slate-400 mb-6 leading-relaxed">
                  {tool.description}
                </p>

                <ul className="space-y-3">
                  {tool.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-3 text-sm text-slate-300"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-slate-400 text-lg mb-6">
            Todas essas ferramentas estão detalhadas no e-book com tutoriais
            passo a passo
          </p>
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-green hover:bg-[#00c985] text-brand-dark font-bold rounded-lg transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(0,229,153,0.5)] hover:shadow-[0_0_50px_rgba(0,229,153,0.7)]"
          >
            <Sparkles className="w-5 h-5" />
            Quero Dominar Essas Ferramentas
          </a>
        </div>
      </div>
    </section>
  );
};
