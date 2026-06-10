import type { Testimonial, Plan, TeamMember } from "@/types";

export const SITE_NAME = "Simplifica.AI";
export const SITE_TAGLINE = "IA simples, tecnologia que cabe no bolso";
export const SITE_DESCRIPTION =
  "Simplificamos o uso da Inteligência Artificial para todo mundo: damos a PMEs e ao comércio local ferramentas, SaaS e automações de ponta — e cortamos o custo das grandes empresas que pagam caro por sistemas famosos.";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Soluções", href: "/solucoes" },
  { label: "Planos", href: "/planos" },
  { label: "Quem Somos", href: "/quem-somos" },
  { label: "Contato", href: "/contato" },
  // Cases temporariamente fora do menu até organizar os casos reais.
  // Para reativar: { label: "Cases", href: "/cases" },
];

export const STATS = [
  { value: 24, suffix: "/7", label: "Atendimento no automático" },
  { value: 5, suffix: "+", label: "Canais de atendimento integrados" },
  { value: 14, suffix: " dias", label: "Pra começar a funcionar" },
  { value: 100, suffix: "%", label: "Remoto, em todo o Brasil" },
];

// Pilares da Simplifica.AI — usados em MissionValues (icon = chave do iconMap)
export const VALUES = [
  {
    icon: "Sparkles",
    title: "IA simples",
    description:
      "Inteligência Artificial sem complicação. Você usa pelo WhatsApp e pelo celular que já tem — sem virar especialista em TI.",
  },
  {
    icon: "MessagesSquare",
    title: "Sem jargão",
    description:
      "Falamos a língua do seu negócio, não a do manual técnico. Treinamento em vídeos curtos e uma chamada de tirar dúvida — adeus manual de 80 páginas.",
  },
  {
    icon: "Wallet",
    title: "Custo justo",
    description:
      "Assinatura mensal que cabe no orçamento, sem fidelidade. O mesmo poder dos sistemas famosos por uma fração do custo que as grandes pagam.",
  },
  {
    icon: "Building2",
    title: "Do bairro à corporação",
    description:
      "Da padaria da esquina à rede de lojas: tecnologia robusta que cresce junto com você, no ritmo do seu negócio.",
  },
];

// Time da Simplifica.AI. avatar: "" usa o fallback de iniciais; quando houver
// foto, apontar para um arquivo em /public/team (ex.: "/team/eduardo.jpg").
export const TEAM: TeamMember[] = [
  {
    name: "Eduardo Lima",
    role: "Fundador",
    bio: "Idealizador da Simplifica.AI. Atua com arquitetura de software e de soluções, segurança da informação e nuvem, e desenvolvimento orientado por IA (vibe coding). Base em cibersegurança e certificações Microsoft Azure (AZ-900, SC-900).",
    avatar: "/team/eduardo.png",
    linkedin: "https://www.linkedin.com/in/eduardolimapublic/",
    tags: [
      "Arquitetura de Software",
      "Arquitetura de Soluções",
      "Segurança da Informação",
      "Cloud",
      "Dev orientado por IA",
    ],
  },
  {
    name: "Lucas Nunes",
    role: "Co-fundador",
    bio: "Cientista de dados e desenvolvedor, com foco em Inteligência Artificial e IA generativa. Transforma dados em soluções e automações orientadas por IA (vibe coding).",
    avatar: "/team/lucas.png",
    linkedin: "https://www.linkedin.com/in/lucas-nunes-75a028137/",
    tags: [
      "Cientista de Dados",
      "Desenvolvimento",
      "IA & IA Generativa",
      "Dev orientado por IA",
    ],
  },
];

export const CASES = [
  {
    id: 1,
    title: "Padaria do Seu Zé",
    client: "Padaria · Zona Leste, SP",
    category: "Alimentação",
    description:
      "Robô de WhatsApp anota o pedido, manda pra cozinha e devolve o resumo ao cliente em 30 segundos. Antes, os pedidos só eram respondidos à noite, depois do expediente.",
    result: "−80% no tempo de atendimento pelo WhatsApp",
    tags: ["Robô WhatsApp", "Cozinha", "Cardápio digital"],
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80&fm=webp&auto=format",
  },
  {
    id: 2,
    title: "Boutique da Cris",
    client: "Moda · Loja de bairro",
    category: "Moda & Varejo",
    description:
      "A IA identificou 412 clientes que não compravam há mais de 90 dias e enviou uma mensagem personalizada para cada um. Um em cada quatro voltou a comprar.",
    result: "+34% em vendas recuperando clientes inativos",
    tags: ["Painel de IA", "Disparos", "Recuperação"],
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80&fm=webp&auto=format",
  },
  {
    id: 3,
    title: "Casa de Carnes Bom Corte",
    client: "Açougue · Interior de SP",
    category: "Alimentação",
    description:
      "O fechamento de caixa que tomava 2 horas por dia virou 5 minutos com um botão. Tempo que voltou para a família e para o atendimento no balcão.",
    result: "+12h por semana livres para o dono",
    tags: ["Caixa digital", "Fluxo de caixa", "Estoque"],
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80&fm=webp&auto=format",
  },
];

// Planos de assinatura — usados em Pricing
export const PLANS: Plan[] = [
  {
    name: "Essencial",
    price: "197",
    period: "/ mês",
    tagline: "Pra quem está começando a organizar a casa. Tira o caderninho da jogada.",
    features: [
      "Caixa + comanda digital",
      "Controle de estoque básico",
      "Relatório de vendas diário",
      "1 usuário · suporte WhatsApp",
    ],
  },
  {
    name: "Crescimento",
    price: "397",
    period: "/ mês",
    tagline: "Pro comércio que quer parar de perder cliente no WhatsApp e começar a usar IA.",
    badge: "Mais escolhido",
    highlight: true,
    features: [
      "Tudo do Essencial +",
      "Robô de atendimento 24/7 multicanal",
      "WhatsApp, Instagram, Facebook e Teams",
      "Painel de IA “o que mais vende”",
      "Disparos de promoção",
      "3 usuários · suporte prioritário",
    ],
  },
  {
    name: "Performance",
    price: "897",
    period: "/ mês",
    tagline: "Pra rede de lojas ou comércio que já vende muito e quer escalar com previsibilidade.",
    features: [
      "Tudo do Crescimento +",
      "Multi-unidade / multi-loja",
      "IA preditiva de demanda",
      "Integrações sob medida",
      "Gerente de conta dedicado",
    ],
  },
];

export const CONTACT_INFO = {
  email: "contato@simplifica.ai",
  phone: "(41) 98401-5888",
  whatsapp: "5541984015888",
  whatsappDisplay: "(41) 98401-5888",
  address: "Atendimento remoto · Todo o Brasil",
  hours: "Resposta em até 1 hora útil",
  site: "https://simplifica.ai",
  linkedin: "https://linkedin.com/company/simplifica-ai",
  instagram: "https://instagram.com/simplifica.ai",
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "O robô faz o pedido, manda pra cozinha e o cliente recebe o resumo em 30 segundos. Cliente perguntava o preço de noite e já comprava em outro lugar — isso acabou.",
    author: "Seu Zé",
    role: "Dono",
    company: "Padaria do Seu Zé",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80&fm=webp&auto=format",
    result: "−80% tempo",
  },
  {
    quote:
      "A IA achou 412 clientes que tinham sumido e mandou mensagem pra cada um. Um em cada quatro voltou a comprar. Eu nunca teria tempo de fazer isso na mão.",
    author: "Cris",
    role: "Proprietária",
    company: "Boutique da Cris",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&q=80&fm=webp&auto=format",
    result: "+34% vendas",
  },
  {
    quote:
      "Meu fechamento de caixa tomava 2 horas por dia. Agora é um botão, 5 minutos. Esse tempo voltou pra minha família e pro balcão.",
    author: "Sr. Antônio",
    role: "Dono",
    company: "Casa de Carnes Bom Corte",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80&fm=webp&auto=format",
    result: "+12h/semana",
  },
];

// Canais e ferramentas com os quais a IA da Simplifica.AI conversa.
// O atendimento é multicanal — não só WhatsApp.
export const INTEGRATIONS = [
  "WhatsApp",
  "Instagram",
  "Facebook / Messenger",
  "Telegram",
  "Microsoft Teams",
  "Planilha / Excel",
  "Impressora de cupom",
  "PIX & Maquininha",
  "Cardápio digital",
  "Agenda online",
];
