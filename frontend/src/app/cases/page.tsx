import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { AnimatedSection } from "@/components/common/AnimatedSection";

// CaseGrid contém muitos CaseCards com whileInView + motion.div layout — lazy para não bloquear o hero
const CaseGrid = dynamic(
  () => import("@/components/sections/CaseGrid").then((m) => m.CaseGrid),
  { ssr: false }
);

export const metadata: Metadata = {
  title: "Cases de Sucesso",
  description: "Conheça os projetos que transformamos em sucesso para nossos clientes.",
};

export default function CasesPage() {
  return (
    <>
      <section className="relative section-padding pt-32 overflow-hidden">
        {/* Gradiente de fundo */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-card/30 pointer-events-none" />

        {/* Glow decorativo accent */}
        <div
          className="glow-blob absolute top-0 right-0 w-[400px] h-[400px] opacity-15 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, hsl(280 100% 70% / 0.5) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="glow-blob absolute top-0 left-0 w-[300px] h-[300px] opacity-10 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, hsl(217 91% 60% / 0.5) 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />

        {/* Grade decorativa */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(to right, hsl(var(--foreground)) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative container-content text-center">
          <AnimatedSection>
            <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
              Portfólio
            </p>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Cases &{" "}
              <span className="gradient-text">Parcerias</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Cada case é uma prova de que tecnologia certa + parceria real = resultados extraordinários.
            </p>
          </AnimatedSection>

          {/* Separador decorativo */}
          <AnimatedSection delay={0.3} direction="none">
            <div className="flex items-center justify-center gap-3 mt-10">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-accent/50" />
              <div className="w-2 h-2 rounded-full bg-accent" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-accent/50" />
            </div>
          </AnimatedSection>
        </div>
      </section>

      <CaseGrid />
    </>
  );
}
