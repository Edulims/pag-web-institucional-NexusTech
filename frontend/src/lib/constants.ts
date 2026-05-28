import type { Testimonial } from "@/types";

export const SITE_NAME = "Nexus Tech";
export const SITE_TAGLINE = "Transformando ideias em soluções digitais";
export const SITE_DESCRIPTION =
  "Somos uma empresa de tecnologia focada em criar experiências digitais excepcionais com inovação, segurança e performance.";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Quem Somos", href: "/quem-somos" },
  { label: "Cases", href: "/cases" },
  { label: "Contato", href: "/contato" },
];

export const STATS = [
  { value: 150, suffix: "+", label: "Projetos entregues" },
  { value: 98, suffix: "%", label: "Satisfação dos clientes" },
  { value: 8, suffix: "+", label: "Anos de experiência" },
  { value: 40, suffix: "+", label: "Especialistas" },
];

export const TEAM = [
  {
    name: "Eduardo Lima",
    role: "CEO & Fundador",
    bio: "Visionário em tecnologia com mais de 10 anos transformando negócios através da inovação digital.",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80&fm=webp&auto=format",
    linkedin: "#",
  },
  {
    name: "Ana Costa",
    role: "CTO",
    bio: "Especialista em arquitetura de sistemas e segurança, ex-engenheira de grandes empresas de tecnologia.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80&fm=webp&auto=format",
    linkedin: "#",
  },
  {
    name: "Carlos Mendes",
    role: "Head de Design",
    bio: "Designer premiado com foco em experiências que unem beleza e funcionalidade.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80&fm=webp&auto=format",
    linkedin: "#",
  },
  {
    name: "Lucia Ferreira",
    role: "Head de Projetos",
    bio: "PMP certificada com histórico comprovado de entrega de projetos complexos no prazo.",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80&fm=webp&auto=format",
    linkedin: "#",
  },
];

export const VALUES = [
  {
    icon: "Sparkles",
    title: "Inovação",
    description: "Buscamos constantemente novas tecnologias e abordagens para entregar soluções à frente do mercado.",
  },
  {
    icon: "Shield",
    title: "Segurança",
    description: "Segurança não é um recurso opcional — é a base de cada linha de código que escrevemos.",
  },
  {
    icon: "Zap",
    title: "Performance",
    description: "Aplicações rápidas e escaláveis que crescem junto com o seu negócio.",
  },
  {
    icon: "Users",
    title: "Parceria",
    description: "Não somos apenas fornecedores — somos parceiros comprometidos com o seu sucesso.",
  },
];

export const CASES = [
  {
    id: 1,
    title: "Plataforma E-commerce B2B",
    client: "Distribuidora Nacional",
    category: "E-commerce",
    description:
      "Desenvolvimento de plataforma completa de vendas B2B com integração a ERP, processamento de pedidos em tempo real e painel analítico avançado.",
    result: "340% aumento no volume de pedidos online",
    tags: ["Next.js", "FastAPI", "PostgreSQL", "Redis"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80&fm=webp&auto=format",
  },
  {
    id: 2,
    title: "App de Gestão Logística",
    client: "TransLog Brasil",
    category: "Mobile & Web",
    description:
      "Aplicativo móvel e web para rastreamento em tempo real de frotas, otimização de rotas com IA e gestão de motoristas.",
    result: "28% redução nos custos de combustível",
    tags: ["React Native", "Python", "ML", "Maps API"],
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80&fm=webp&auto=format",
  },
  {
    id: 3,
    title: "Portal Financeiro Digital",
    client: "FinanceiroX",
    category: "Fintech",
    description:
      "Portal seguro para gestão de investimentos com autenticação multi-fator, dashboard analítico e relatórios automatizados.",
    result: "ISO 27001 certificado em 6 meses",
    tags: ["React", "FastAPI", "PostgreSQL", "OAuth2"],
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=80&fm=webp&auto=format",
  },
  {
    id: 4,
    title: "Sistema de Saúde Integrado",
    client: "MedGroup",
    category: "HealthTech",
    description:
      "Prontuário eletrônico integrado com telemedicina, agendamento online e gestão de laudos com conformidade LGPD total.",
    result: "15.000 consultas/mês gerenciadas",
    tags: ["Vue.js", "Django", "FHIR", "WebRTC"],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80&fm=webp&auto=format",
  },
  {
    id: 5,
    title: "Automação Industrial IoT",
    client: "IndusTech",
    category: "IoT",
    description:
      "Plataforma de monitoramento e controle de equipamentos industriais com alertas inteligentes e manutenção preditiva.",
    result: "60% menos paradas não planejadas",
    tags: ["Python", "MQTT", "InfluxDB", "Grafana"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80&fm=webp&auto=format",
  },
  {
    id: 6,
    title: "Marketplace de Educação",
    client: "EduConnect",
    category: "EdTech",
    description:
      "Plataforma de cursos online com sistema de gamificação, certificados em blockchain e streaming de vídeo adaptativo.",
    result: "50.000 alunos ativos em 12 meses",
    tags: ["Next.js", "Node.js", "Web3", "Cloudflare"],
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80&fm=webp&auto=format",
  },
];

export const PARTNERS = [
  { name: "AWS", logo: "/partners/aws.svg" },
  { name: "Google Cloud", logo: "/partners/gcp.svg" },
  { name: "Microsoft Azure", logo: "/partners/azure.svg" },
  { name: "Databricks", logo: "/partners/databricks.svg" },
  { name: "Stripe", logo: "/partners/stripe.svg" },
];

export const CONTACT_INFO = {
  email: "contato@nexustech.com.br",
  phone: "+55 (11) 99999-0000",
  whatsapp: "+5511999990000",
  whatsappDisplay: "+55 11 99999-9999",
  address: "Av. Paulista, 1000 — São Paulo, SP",
  linkedin: "https://linkedin.com/company/nexustech",
  github: "https://github.com/nexustech",
  instagram: "https://instagram.com/nexustech",
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "A Nexus entregou uma plataforma que triplicou nossos pedidos online. Em 3 meses já tínhamos ROI positivo.",
    author: "João Silva",
    role: "CEO",
    company: "Distribuidora Nacional",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80&fm=webp&auto=format",
    result: "340% pedidos",
  },
  {
    quote: "Reduzimos 28% nos custos de combustível em 90 dias. A equipe da Nexus entendeu nosso negócio desde o primeiro dia.",
    author: "Maria Torres",
    role: "CTO",
    company: "TransLog Brasil",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=100&q=80&fm=webp&auto=format",
    result: "28% redução",
  },
  {
    quote: "Certificamos ISO 27001 em tempo recorde. A Nexus foi fundamental em cada etapa do processo de conformidade.",
    author: "Pedro Alves",
    role: "CTO",
    company: "FinanceiroX",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80&fm=webp&auto=format",
    result: "ISO 27001",
  },
];

export const TECH_MARQUEE = [
  "Next.js",
  "TypeScript",
  "React",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "Redis",
  "Docker",
];
