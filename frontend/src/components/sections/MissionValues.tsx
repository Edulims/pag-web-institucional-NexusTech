import { Sparkles, Shield, Zap, Users } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { VALUES } from "@/lib/constants";

const iconMap = {
  Sparkles,
  Shield,
  Zap,
  Users,
} as const;

export function MissionValues() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Fundo com degrade sutil */}
      <div className="absolute inset-0 bg-card/30 pointer-events-none" />
      <div
        className="glow-blob absolute right-0 top-1/4 w-[500px] h-[500px] opacity-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, hsl(280 100% 70% / 0.5) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative container-content">
        {/* Mission */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center mb-28">
          <AnimatedSection direction="left">
            <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
              Nossa Missão
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Tecnologia como{" "}
              <span className="gradient-text">alavanca de negócio</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Acreditamos que a tecnologia certa, implementada da forma certa, tem o poder de
              transformar completamente um negócio. Nossa missão é ser o parceiro que faz isso
              acontecer — com rigor técnico, criatividade e comprometimento com resultados reais.
            </p>

            {/* Mini-lista de diferenciais */}
            <ul className="space-y-3">
              {[
                "Arquitetura robusta e escalável desde o dia 1",
                "Segurança e conformidade como prioridade",
                "Entrega contínua com foco em ROI",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <span className="mt-0.5 w-5 h-5 flex-shrink-0 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </AnimatedSection>

          <AnimatedSection direction="right" className="relative">
            {/* Card visual de destaque */}
            <div className="relative aspect-square rounded-2xl bg-gradient-to-br from-primary/20 via-card to-accent/20 border border-border overflow-hidden flex items-center justify-center p-12 group hover:border-primary/40 transition-colors duration-300">
              {/* Grid decorativo */}
              <div
                className="absolute inset-0 opacity-5"
                style={{
                  backgroundImage:
                    "linear-gradient(hsl(var(--border)) 1px, transparent 1px), linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />
              {/* Glow central */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "radial-gradient(ellipse at center, hsl(217 91% 60% / 0.1), transparent 70%)",
                }}
              />
              <div className="relative text-center">
                <div className="text-8xl font-bold gradient-text mb-4 leading-none">8+</div>
                <div className="text-foreground font-semibold text-xl mb-1">Anos inovando</div>
                <div className="text-muted-foreground text-sm">e entregando resultados</div>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Values */}
        <AnimatedSection className="text-center mb-12">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Nossos Valores
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            O que nos guia em cada projeto
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Princípios que moldam cada decisão de arquitetura, design e entrega.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map((value, i) => {
            const Icon = iconMap[value.icon as keyof typeof iconMap] ?? Sparkles;
            return (
              <AnimatedSection key={value.title} delay={i * 0.1}>
                <div className="relative p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-all duration-300 group overflow-hidden h-full">
                  {/* Glow de fundo no hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(ellipse at top left, hsl(217 91% 60% / 0.08), transparent 60%)",
                    }}
                  />
                  {/* Número decorativo de fundo */}
                  <span className="absolute top-3 right-4 text-7xl font-bold text-border/20 select-none leading-none">
                    {(i + 1).toString().padStart(2, "0")}
                  </span>

                  <div className="relative">
                    <div className="p-3 rounded-lg bg-primary/10 w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground text-lg mb-2">{value.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
