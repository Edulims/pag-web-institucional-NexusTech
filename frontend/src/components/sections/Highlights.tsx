"use client";

import Image from "next/image";
import { useCountUp } from "@/hooks/useCountUp";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { STATS } from "@/lib/constants";
import type { Stat } from "@/types";

function StatCard({ stat, delay }: { stat: Stat; delay: number }) {
  const { count, ref } = useCountUp(stat.value);

  return (
    <AnimatedSection delay={delay} className="text-center group">
      <div
        ref={ref}
        className="relative p-6 rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 overflow-hidden"
      >
        {/* Glow de fundo no hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
          style={{
            background:
              "radial-gradient(ellipse at center, hsl(217 91% 60% / 0.07) 0%, transparent 70%)",
          }}
        />
        {/* Linha decorativa superior — sempre visível, brilha mais no hover */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-0.5 rounded-full bg-gradient-to-r from-primary to-accent opacity-30 group-hover:opacity-100 transition-opacity duration-300 shadow-neon-primary" />

        <div className="text-5xl md:text-6xl font-bold gradient-text text-glow-primary mb-2 leading-none">
          {count}
          <span className="text-accent text-glow-accent">{stat.suffix}</span>
        </div>
        <p className="text-muted-foreground text-sm md:text-base">{stat.label}</p>
      </div>
    </AnimatedSection>
  );
}

export function Highlights() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Foto de fundo sutil — apenas desktop */}
      <div className="absolute inset-0 hidden md:block opacity-[0.05] pointer-events-none">
        <Image
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&q=60"
          alt=""
          fill
          unoptimized
          className="object-cover"
          aria-hidden="true"
        />
      </div>
      {/* Fundo com gradiente sutil */}
      <div className="absolute inset-0 bg-card/40 border-y border-border pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 50% at 50% 0%, hsl(217 91% 60% / 0.12), transparent)",
        }}
      />

      <div className="relative container-content">
        <AnimatedSection className="text-center mb-14">
          <p className="text-sm font-medium text-primary text-glow-primary uppercase tracking-wider mb-3">
            Resultados que falam
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Números que comprovam{" "}
            <span className="text-primary text-glow-primary">nossa entrega</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-base">
            Mais de uma década construindo produtos que geram impacto real para as empresas dos nossos clientes.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} delay={i * 0.1} />
          ))}
        </div>

        {/* Linha decorativa inferior */}
        <AnimatedSection delay={0.4} direction="none">
          <div className="mt-14 flex items-center justify-center gap-4">
            <div className="h-px flex-1 max-w-xs bg-gradient-to-r from-transparent to-border" />
            <p className="text-xs text-muted-foreground uppercase tracking-widest px-4 whitespace-nowrap">
              Clientes satisfeitos em todo o Brasil
            </p>
            <div className="h-px flex-1 max-w-xs bg-gradient-to-l from-transparent to-border" />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
