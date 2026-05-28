import { Code2, Smartphone, ShoppingCart, Shield, Cpu, Cloud } from "lucide-react";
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
    Icon: Code2,
    title: "Desenvolvimento Web",
    description:
      "Aplicações web escaláveis com React, Next.js e TypeScript. Do MVP ao produto enterprise com alta performance.",
    accent: "primary",
    tags: ["React", "Next.js", "TypeScript"],
  },
  {
    Icon: Smartphone,
    title: "Apps Mobile",
    description:
      "Apps iOS e Android com React Native, experiência nativa, sincronização offline e push notifications.",
    accent: "accent",
    tags: ["React Native", "iOS", "Android"],
  },
  {
    Icon: ShoppingCart,
    title: "E-commerce & B2B",
    description:
      "Plataformas de venda integradas ao ERP, gestão de pedidos em tempo real e analytics avançado.",
    accent: "primary",
    tags: ["B2B", "ERP", "Pagamentos"],
  },
  {
    Icon: Shield,
    title: "Fintech & Compliance",
    description:
      "Soluções financeiras seguras com conformidade ISO 27001, LGPD e certificações regulatórias.",
    accent: "accent",
    tags: ["ISO 27001", "LGPD", "OAuth2"],
  },
  {
    Icon: Cpu,
    title: "IoT & Automação",
    description:
      "Monitoramento industrial, manutenção preditiva com IA e dashboards em tempo real para a indústria 4.0.",
    accent: "primary",
    tags: ["IoT", "MQTT", "ML"],
  },
  {
    Icon: Cloud,
    title: "Cloud & DevOps",
    description:
      "Infraestrutura escalável em AWS, GCP e Azure com CI/CD automatizado, Kubernetes e observabilidade total.",
    accent: "accent",
    tags: ["AWS", "Docker", "Kubernetes"],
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
            O que fazemos
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-5">
            Soluções para cada{" "}
            <span className="gradient-text">desafio digital</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Da consultoria ao produto finalizado — cobrimos todo o ciclo de
            desenvolvimento com especialistas dedicados em cada área.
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
      </div>
    </section>
  );
}
