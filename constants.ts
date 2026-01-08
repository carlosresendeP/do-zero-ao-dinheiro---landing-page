import { Terminal, Zap, DollarSign, Target, BookOpen, Rocket, ShieldCheck, Code, Cpu } from 'lucide-react';
import { ChapterPreviewProps, BonusProps, FeatureProps } from './types';

export const HERO_HEADLINE = "Pare de Estudar, Comece a Lucrar";
export const HERO_SUBHEADLINE = "O guia definitivo para criar sites, vender serviços e automatizar processos usando Inteligência Artificial 4 mesmo sendo iniciante.";

export const FEATURES: FeatureProps[] = [
  {
    icon: Zap,
    title: "Resultados Imediatos",
    description: "Aprenda a vender landing pages e sites simples em dias, não meses. Esqueça a teoria infinita."
  },
  {
    icon: Cpu,
    title: "Poder da IA",
    description: "Use Google AI Studio e Lovable para gerar código profissional sem digitar uma linha sequer."
  },
  {
    icon: DollarSign,
    title: "Renda Recorrente",
    description: "Não venda apenas o site. Aprenda a fechar contratos de manutenção e automação mensal."
  },
  {
    icon: Target,
    title: "Clientes Reais",
    description: "Scripts de vendas copiados e colados para fechar com negócios locais que precisam de você."
  }
];

export const CHAPTERS: ChapterPreviewProps[] = [
  {
    number: "01",
    title: "Mentalidade Lucrativa",
    description: "Por que você não precisa ser sênior para ganhar dinheiro. Identifique clientes desesperados por soluções simples.",
    highlights: ["O mito do programador expert", "Tabela de preços: R$ 500 a R$ 2.000 por projeto simples"]
  },
  {
    number: "02 & 03",
    title: "A Revolução No-Code e AI",
    description: "Como criar sites inteiros usando apenas comandos de texto em português e ferramentas gratuitas.",
    highlights: ["Google AI Studio e Lovable na prática", "Live Coding com VS Code + Copilot", "Como entregar em 24h"]
  },
  {
    number: "04 & 05",
    title: "Design que Vende",
    description: "Crie layouts profissionais sem ser designer. Estruturas de alta conversão para negócios locais.",
    highlights: ["Landing Pages irresistíveis", "Segredos de tipografia e cores", "Sites responsivos (Mobile First)"]
  },
  {
    number: "06 - 09",
    title: "A Máquina de Vendas",
    description: "Onde encontrar clientes e exatamente o que dizer para fechar contratos. Sem medo de vender.",
    highlights: ["Prospecção no Google Maps & Instagram", "Scripts anti-vácuo", "Contratos e negociação"]
  },
  {
    number: "10 - 12",
    title: "Escala e Automação",
    description: "Trabalhe menos e ganhe mais. Fidelize clientes e venda automações que parecem mágica.",
    highlights: ["Renda recorrente com manutenção", "Vendendo automações (n8n, Chatbots)", "Fidelização pós-venda"]
  }
];

export const BONUSES: BonusProps[] = [
  {
    title: "Pack de Contratos Blindados",
    description: "Modelos editáveis para proteger seu trabalho e garantir o pagamento.",
    value: "R$ 197,00"
  },
  {
    title: "Scripts de Vendas Matadores",
    description: "Textos prontos para WhatsApp, Instagram e E-mail que convertem curiosos em clientes.",
    value: "R$ 297,00"
  },
  {
    title: "Checklist do Projeto Perfeito",
    description: "Do briefing à entrega: nunca mais esqueça uma etapa importante.",
    value: "R$ 97,00"
  }
];