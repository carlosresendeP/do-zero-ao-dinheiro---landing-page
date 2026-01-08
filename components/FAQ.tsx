import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Preciso saber programar para começar?",
      answer:
        "Não! O e-book ensina desde o absoluto zero. Você vai aprender a usar ferramentas de IA como Google AI Studio e Lovable que criam sites profissionais sem precisar escrever código. Depois, se quiser, pode evoluir para programação real com VS Code e Cursor.",
    },
    {
      question: "Quanto tempo leva para fazer o primeiro dinheiro?",
      answer:
        "Depende da sua dedicação, mas muitos alunos fecham o primeiro cliente em 7-15 dias. O método foca em ação rápida: você aprende o básico, cria um portfólio simples e já começa a prospectar clientes locais. Não é sobre estudar por meses, é sobre executar rápido.",
    },
    {
      question: "Quanto posso ganhar realmente?",
      answer:
        "Iniciantes cobram R$ 500-800 por páginas simples. Com experiência, você pode cobrar R$ 1.500-3.000 por sites completos. Além disso, planos de manutenção mensal (R$ 150-300/cliente) criam renda recorrente. Com 10 clientes de manutenção, são R$ 2.000/mês garantidos.",
    },
    {
      question: "As ferramentas de IA são pagas?",
      answer:
        "A maioria é gratuita! Google AI Studio é 100% gratuito, Lovable tem plano free, VS Code é grátis (Copilot tem trial), Cursor tem versão gratuita. Você pode começar sem investir nada em ferramentas.",
    },
    {
      question: "Como encontro clientes se sou iniciante?",
      answer:
        "O e-book traz scripts prontos e estratégias detalhadas: prospecção no Instagram (hashtags locais), Google Maps (negócios sem site), grupos do Facebook, LinkedIn para B2B, e até abordagem presencial. Você aprende exatamente o que falar e como abordar.",
    },
    {
      question: "E se o cliente pedir algo que não sei fazer?",
      answer:
        "Você aprende fazendo! Use as ferramentas de IA para resolver, pesquise no Google, peça ajuda em comunidades. O importante é entregar valor, não saber tudo de cabeça. Além disso, comece com projetos simples que você domina e evolua gradualmente.",
    },
    {
      question: "Preciso de CNPJ ou pode ser como pessoa física?",
      answer:
        "Pode começar como pessoa física tranquilamente. Quando estiver faturando consistentemente (R$ 3-5k/mês), aí vale considerar abrir MEI para pagar menos impostos. Mas no início, foque em fazer dinheiro, não em burocracia.",
    },
    {
      question: "O e-book tem garantia?",
      answer:
        "Sim! Garantia incondicional de 7 dias. Se por qualquer motivo você não gostar, é só pedir reembolso total. Sem perguntas, sem burocracia. Queremos que você teste sem risco.",
    },
    {
      question: "Vou receber atualizações do conteúdo?",
      answer:
        "Sim! O acesso é vitalício e você recebe todas as atualizações gratuitamente. Conforme novas ferramentas de IA surgirem e o mercado evoluir, o conteúdo é atualizado e você tem acesso automático.",
    },
    {
      question: "Funciona para qualquer cidade do Brasil?",
      answer:
        "Sim! Pequenos negócios em TODO o Brasil precisam de sites. Na verdade, cidades menores têm MENOS concorrência. Você pode atender clientes localmente (presencial) ou remotamente (WhatsApp, e-mail). O método funciona em qualquer lugar.",
    },
  ];

  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(0, 229, 153, 0.3) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-green/10 border border-brand-green/20 text-brand-green text-sm font-medium mb-6">
            <HelpCircle className="w-4 h-4" />
            <span>Perguntas Frequentes</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Dúvidas? <span className="gradient-text">Temos as Respostas</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Tudo o que você precisa saber antes de começar sua jornada
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="group bg-slate-800 border border-slate-700 rounded-xl overflow-hidden hover:border-brand-green/50 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-700/50 transition-colors"
              >
                <span className="text-lg font-semibold text-white pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-brand-green flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="px-6 pb-5 text-slate-300 leading-relaxed border-t border-slate-700 pt-4">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 max-w-3xl mx-auto bg-gradient-to-r from-brand-green/10 to-blue-500/10 border border-brand-green/20 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            Ainda tem dúvidas?
          </h3>
          <p className="text-slate-300 mb-6">
            Lembre-se: você tem 7 dias de garantia incondicional. Teste sem
            risco!
          </p>
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-green hover:bg-[#00c985] text-brand-dark font-bold rounded-lg transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(0,229,153,0.5)] hover:shadow-[0_0_50px_rgba(0,229,153,0.7)]"
          >
            Quero Começar Agora
          </a>
        </div>
      </div>
    </section>
  );
};
