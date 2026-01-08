import React from "react";
import {
  FileText,
  Rocket,
  Building2,
  DollarSign,
  Clock,
  TrendingUp,
} from "lucide-react";

export const SiteTypes: React.FC = () => {
  const siteTypes = [
    {
      icon: FileText,
      title: "Página Simples",
      subtitle: "One Page",
      description:
        "Um site de página única com todas as informações rolando verticalmente. Perfeito para profissionais liberais e pequenos negócios.",
      time: "2-3 dias",
      price: "R$ 500-800",
      ideal: ["Profissionais liberais", "Pequenos negócios", "Eventos"],
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Rocket,
      title: "Landing Page",
      subtitle: "Com CTA",
      description:
        "Página focada em conversão com um objetivo claro: capturar e-mails, gerar ligações ou vender produto.",
      time: "3-5 dias",
      price: "R$ 800-1.500",
      ideal: ["Captura de leads", "Vendas diretas", "Campanhas"],
      gradient: "from-brand-green to-emerald-500",
      featured: true,
    },
    {
      icon: Building2,
      title: "Site Institucional",
      subtitle: "Completo",
      description:
        "Site com múltiplas páginas (Home, Sobre, Serviços, Contato). Para empresas que querem presença digital completa.",
      time: "5-10 dias",
      price: "R$ 1.500-3.000",
      ideal: ["Empresas estabelecidas", "Portfólios", "Corporativo"],
      gradient: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0, 229, 153, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 229, 153, 0.1) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Tipos de Sites que{" "}
            <span className="gradient-text">Você Pode Vender</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Comece com projetos simples e evolua para trabalhos maiores e mais
            lucrativos
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
          {siteTypes.map((type, index) => (
            <div
              key={index}
              className={`relative group animate-fade-in-up ${
                type.featured ? "md:-mt-4" : ""
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {type.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                  <div className="bg-brand-green text-brand-dark px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                    MAIS VENDIDO
                  </div>
                </div>
              )}

              <div
                className={`relative h-full bg-slate-800 border ${
                  type.featured ? "border-brand-green" : "border-slate-700"
                } rounded-2xl p-8 hover:border-brand-green/50 transition-all duration-500 hover:-translate-y-2`}
              >
                {/* Glow Effect */}
                <div
                  className={`absolute -inset-0.5 bg-gradient-to-br ${type.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 rounded-2xl`}
                />

                <div className="relative">
                  {/* Icon */}
                  <div
                    className={`w-16 h-16 rounded-xl bg-gradient-to-br ${type.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <type.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Title */}
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-white mb-1">
                      {type.title}
                    </h3>
                    <p className="text-brand-green font-semibold">
                      {type.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-slate-400 mb-6 leading-relaxed">
                    {type.description}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-slate-700">
                    <div>
                      <div className="flex items-center gap-2 text-slate-400 text-sm mb-1">
                        <Clock className="w-4 h-4" />
                        <span>Tempo</span>
                      </div>
                      <p className="text-white font-semibold">{type.time}</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-slate-400 text-sm mb-1">
                        <DollarSign className="w-4 h-4" />
                        <span>Preço</span>
                      </div>
                      <p className="text-brand-green font-bold">{type.price}</p>
                    </div>
                  </div>

                  {/* Ideal For */}
                  <div>
                    <p className="text-slate-400 text-sm mb-3 font-semibold">
                      Ideal para:
                    </p>
                    <ul className="space-y-2">
                      {type.ideal.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-center gap-2 text-sm text-slate-300"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-brand-green/10 to-blue-500/10 border border-brand-green/20 rounded-2xl p-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <TrendingUp className="w-6 h-6 text-brand-green" />
            <h3 className="text-2xl font-bold text-white">
              Evolução Estratégica
            </h3>
          </div>
          <p className="text-slate-300 mb-6 leading-relaxed">
            <strong className="text-white">Semana 1:</strong> Venda sua primeira
            página simples (one page) para ganhar confiança.
            <br />
            <strong className="text-white">Semana 2-3:</strong> Evolua para
            landing pages com CTA. Cobre mais e entregue mais valor.
            <br />
            <strong className="text-white">Mês 2+:</strong> Comece a oferecer
            sites institucionais completos e planos de manutenção recorrente.
          </p>
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-green hover:bg-[#00c985] text-brand-dark font-bold rounded-lg transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(0,229,153,0.5)] hover:shadow-[0_0_50px_rgba(0,229,153,0.7)]"
          >
            Começar Minha Jornada Agora
          </a>
        </div>
      </div>
    </section>
  );
};
