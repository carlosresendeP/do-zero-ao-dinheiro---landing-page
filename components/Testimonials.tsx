import React from "react";
import { Star, Quote } from "lucide-react";

export const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Carlos Silva",
      role: "Ex-Estudante de TI",
      avatar: "👨‍💻",
      text: "Estava há 2 anos estudando programação sem ganhar nada. Com o método do e-book, fiz meu primeiro R$ 800 em 15 dias criando uma landing page para uma pizzaria local.",
      rating: 5,
      highlight: "Primeiro R$ 800 em 15 dias",
    },
    {
      name: "Ana Beatriz",
      role: "Designer Freelancer",
      avatar: "👩‍🎨",
      text: "Eu sabia design mas não programação. As ferramentas de IA que aprendi aqui me permitiram entregar sites completos. Já faturei R$ 4.500 em 2 meses!",
      rating: 5,
      highlight: "R$ 4.500 em 2 meses",
    },
    {
      name: "Pedro Henrique",
      role: "Iniciante Total",
      avatar: "🎓",
      text: "Comecei do zero absoluto. O passo a passo é tão claro que em 1 semana já tinha meu portfólio pronto. Hoje tenho 3 clientes fixos pagando manutenção mensal.",
      rating: 5,
      highlight: "3 clientes recorrentes",
    },
    {
      name: "Juliana Costa",
      role: "Mãe Empreendedora",
      avatar: "👩‍💼",
      text: "Precisava de renda extra trabalhando de casa. Os scripts de vendas prontos me deram confiança para abordar clientes. Já fechei 5 projetos!",
      rating: 5,
      highlight: "5 projetos fechados",
    },
    {
      name: "Rafael Oliveira",
      role: "Desenvolvedor Junior",
      avatar: "💼",
      text: "Achei que precisava saber muito mais antes de cobrar. O e-book me mostrou que posso entregar valor agora. Meu primeiro cliente pagou R$ 1.200 por um site institucional.",
      rating: 5,
      highlight: "R$ 1.200 no primeiro projeto",
    },
    {
      name: "Mariana Santos",
      role: "Estudante Universitária",
      avatar: "📚",
      text: "Uso as automações com n8n para oferecer um diferencial. Cobrei R$ 2.000 por um site + chatbot para uma clínica. Nunca imaginei ganhar isso!",
      rating: 5,
      highlight: "R$ 2.000 com automação",
    },
  ];

  return (
    <section className="py-24 bg-brand-dark relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-brand-green/30 rounded-full blur-[150px] animate-pulse" />
        <div
          className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-500/30 rounded-full blur-[150px] animate-pulse"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-green/10 border border-brand-green/20 text-brand-green text-sm font-medium mb-6">
            <Star className="w-4 h-4 fill-current" />
            <span>Depoimentos Reais</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Quem Aplicou,{" "}
            <span className="gradient-text">Já Está Faturando</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Pessoas comuns transformando conhecimento em dinheiro real
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-brand-green/50 transition-all duration-500 hover:-translate-y-2 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Glow Effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-br from-brand-green to-blue-500 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 rounded-2xl" />

              <div className="relative">
                {/* Quote Icon */}
                <Quote className="w-8 h-8 text-brand-green/30 mb-4" />

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-yellow-500 fill-current"
                    />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-slate-300 mb-6 leading-relaxed text-sm">
                  "{testimonial.text}"
                </p>

                {/* Highlight Badge */}
                <div className="inline-block px-3 py-1 bg-brand-green/10 border border-brand-green/20 rounded-full mb-4">
                  <span className="text-brand-green text-xs font-semibold">
                    ✨ {testimonial.highlight}
                  </span>
                </div>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-green to-blue-500 flex items-center justify-center text-2xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="text-white font-semibold">
                      {testimonial.name}
                    </p>
                    <p className="text-slate-400 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div
            className="text-center animate-fade-in-up"
            style={{ animationDelay: "600ms" }}
          >
            <p className="text-4xl font-bold text-brand-green mb-2">500+</p>
            <p className="text-slate-400">Pessoas já aplicando</p>
          </div>
          <div
            className="text-center animate-fade-in-up"
            style={{ animationDelay: "700ms" }}
          >
            <p className="text-4xl font-bold text-brand-green mb-2">R$ 2.5k</p>
            <p className="text-slate-400">Média de faturamento mensal</p>
          </div>
          <div
            className="text-center animate-fade-in-up"
            style={{ animationDelay: "800ms" }}
          >
            <p className="text-4xl font-bold text-brand-green mb-2">4.9/5</p>
            <p className="text-slate-400">Avaliação média</p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-green hover:bg-[#00c985] text-brand-dark font-bold rounded-lg transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(0,229,153,0.5)] hover:shadow-[0_0_50px_rgba(0,229,153,0.7)]"
          >
            Quero Ser o Próximo Caso de Sucesso
          </a>
        </div>
      </div>
    </section>
  );
};
