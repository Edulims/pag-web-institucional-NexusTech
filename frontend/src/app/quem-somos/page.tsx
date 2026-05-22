import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { MissionValues } from "@/components/sections/MissionValues";
import { AnimatedSection } from "@/components/common/AnimatedSection";

// Team usa tilt 3D com useRef e handlers — lazy para não bloquear o carregamento do hero da página
const Team = dynamic(
  () => import("@/components/sections/Team").then((m) => m.Team),
  { ssr: false }
);

export const metadata: Metadata = {
  title: "Quem Somos",
  description: "Conheça nossa equipe, missão e valores que guiam cada projeto que entregamos.",
};

export default function QuemSomosPage() {
  return (
    <>
      {/* Page hero */}
      <section className="relative section-padding pt-32 overflow-hidden">
        {/* Gradiente de fundo */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-card/30 pointer-events-none" />

        {/* Glow decorativo */}
        <div
          className="glow-blob absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] opacity-20 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, hsl(217 91% 60% / 0.5) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />

        {/* Grade decorativa de fundo */}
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
              Nossa História
            </p>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Quem Somos
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Somos uma empresa de tecnologia apaixonada por transformar desafios complexos
              em soluções digitais elegantes e eficientes.
            </p>
          </AnimatedSection>

          {/* Separador decorativo */}
          <AnimatedSection delay={0.3} direction="none">
            <div className="flex items-center justify-center gap-3 mt-10">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/50" />
              <div className="w-2 h-2 rounded-full bg-primary" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/50" />
            </div>
          </AnimatedSection>
        </div>
      </section>

      <MissionValues />
      <Team />
    </>
  );
}
