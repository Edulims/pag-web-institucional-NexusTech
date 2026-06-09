import Link from "next/link";
import {
  MessagesSquare,
  Receipt,
  BarChart3,
  Layers,
  ShoppingCart,
  Smartphone,
  ShieldCheck,
  Server,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import type { LucideIcon } from "lucide-react";

interface Service {
  Icon: LucideIcon;
  title: string;
  description: string;
  accent: "primary" | "accent";
  tags: string[];
}

const SERVICES: Service[] = [
  {
    Icon: MessagesSquare,
    title: "Robôs de Atendimento Multicanal",
    description:
      "Sua loja respondendo na hora, 24/7, em qualquer canal: WhatsApp, Instagram, Facebook, Telegram ou Teams. O robô tira dúvidas, manda catálogo, agenda horário e só passa pro humano quando é necessário.",
    accent: "primary",
    tags: ["WhatsApp", "Instagram", "Facebook", "Teams"],
  },
  {
    Icon: Receipt,
    title: "Gestão & Caixa Simplificado",
    description:
      "Comanda no tablet ou celular, controle de estoque, fluxo de caixa e fechamento do dia em um botão. Adeus caderninho — olá relatório de verdade.",
    accent: "accent",
    tags: ["Comanda digital", "Estoque", "Fluxo de caixa"],
  },
  {
    Icon: BarChart3,
    title: "Painéis de Vendas com IA",
    description:
      "O sistema te conta o que mais vende, em qual horário e pra qual cliente — e a IA sugere quando mandar promoção pra quem sumiu há um tempo.",
    accent: "primary",
    tags: ["O que mais vende", "Promoções", "Previsão"],
  },
  {
    Icon: Layers,
    title: "Desenvolvimento de SaaS",
    description:
      "Plataformas SaaS sob medida, do MVP ao produto robusto e multiusuário — prontas pra escalar com a sua empresa, com a IA embarcada onde faz diferença.",
    accent: "accent",
    tags: ["MVP", "Multiusuário", "Escalável"],
  },
  {
    Icon: ShoppingCart,
    title: "Sites & E-commerce",
    description:
      "Sites rápidos, landing pages e lojas online que vendem — integrados a pagamento, estoque e aos seus canais de atendimento.",
    accent: "primary",
    tags: ["Landing", "Loja online", "Pagamentos"],
  },
  {
    Icon: Smartphone,
    title: "Apps Web & Mobile",
    description:
      "Aplicativos web e mobile com experiência nativa, do protótipo à publicação nas lojas — conectados aos seus dados e à sua operação.",
    accent: "accent",
    tags: ["Web", "iOS", "Android"],
  },
  {
    Icon: ShieldCheck,
    title: "Segurança & Conformidade",
    description:
      "LGPD na prática e boas práticas alinhadas à ISO 27001: proteção de dados, gestão de acessos e backups pra sua empresa operar tranquila.",
    accent: "primary",
    tags: ["LGPD", "ISO 27001", "Backup"],
  },
  {
    Icon: Server,
    title: "Infraestrutura & Cloud",
    description:
      "Migração e gestão na nuvem em AWS, Google Cloud e Azure, com monitoramento, escalabilidade e custo sob controle.",
    accent: "accent",
    tags: ["AWS", "GCP", "Azure"],
  },
];

export function ServicesSection() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 40% at 50% 50%, hsl(217 91% 60% / 0.07), transparent)",
        }}
      />

      <div className="relative container-content">
        <AnimatedSection className="text-center mb-16">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            O que entregamos
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-5">
            Da automação simples ao{" "}
            <span className="gradient-text">SaaS robusto</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Soluções completas para qualquer tamanho de empresa — de automações
            e SaaS a segurança, infraestrutura e nuvem. Tudo com IA pra acelerar
            a entrega, o desempenho e a análise.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, i) => (
            <AnimatedSection key={service.title} delay={i * 0.08}>
              <div className="group relative flex flex-col p-6 rounded-2xl border border-border/60 bg-card/60 hover:border-primary/40 hover:bg-card transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 overflow-hidden h-full">
                {/* Glow de fundo no hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background:
                      service.accent === "primary"
                        ? "radial-gradient(ellipse at top left, hsl(217 91% 60% / 0.07) 0%, transparent 60%)"
                        : "radial-gradient(ellipse at top left, hsl(280 100% 70% / 0.07) 0%, transparent 60%)",
                  }}
                />

                {/* Linha superior animada no hover */}
                <div
                  className={`absolute top-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500 ${
                    service.accent === "primary"
                      ? "bg-gradient-to-r from-primary to-accent"
                      : "bg-gradient-to-r from-accent to-primary"
                  }`}
                />

                {/* Ícone */}
                <div
                  className={`relative w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 ${
                    service.accent === "primary" ? "bg-primary/10" : "bg-accent/10"
                  }`}
                >
                  <service.Icon
                    className={`h-6 w-6 ${
                      service.accent === "primary" ? "text-primary" : "text-accent"
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="text-lg font-bold text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-full text-xs font-medium bg-secondary/60 text-muted-foreground border border-border/40"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.2} direction="none" className="mt-12 text-center">
          <Button variant="outline" size="lg" asChild>
            <Link href="/solucoes">
              Conhecer todas as soluções
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </AnimatedSection>
      </div>
    </section>
  );
}
