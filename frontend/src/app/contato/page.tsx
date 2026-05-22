import type { Metadata } from "next";
import { ContactInfo } from "@/components/sections/ContactInfo";
import { ContactForm } from "@/components/sections/ContactForm";
import { AnimatedSection } from "@/components/common/AnimatedSection";

export const metadata: Metadata = {
  title: "Contato",
  description: "Entre em contato conosco para discutir seu próximo projeto.",
};

export default function ContatoPage() {
  return (
    <>
      <section className="relative section-padding pt-32 overflow-hidden">
        {/* Gradiente de fundo */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-card/30 pointer-events-none" />

        {/* Glow decorativo */}
        <div
          className="glow-blob absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] opacity-20 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, hsl(217 91% 60% / 0.5) 0%, transparent 70%)",
            filter: "blur(40px)",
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
              Fale Conosco
            </p>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Contato
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Tem um projeto em mente? Adoramos novos desafios.
              Vamos conversar sobre como podemos ajudar.
            </p>
          </AnimatedSection>

          {/* Separador decorativo */}
          <AnimatedSection delay={0.3} direction="none">
            <div className="flex items-center justify-center gap-3 mt-10">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/50" />
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/50" />
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-content">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <ContactInfo />
            <AnimatedSection direction="right">
              <ContactForm />
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
