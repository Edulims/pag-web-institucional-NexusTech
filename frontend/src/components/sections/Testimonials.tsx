import Image from "next/image";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { TESTIMONIALS } from "@/lib/constants";

export function Testimonials() {
  return (
    <section className="section-padding bg-card/30 border-t border-border">
      <div className="container-content">
        <AnimatedSection className="text-center mb-14">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Depoimentos
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            O que muda quando a{" "}
            <span className="gradient-text">IA entra na operação</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Casos anonimizados de clientes ativos. Resultados medidos nos primeiros 90 dias.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <AnimatedSection key={t.author} delay={i * 0.1}>
              <div className="relative flex flex-col gap-4 p-6 rounded-2xl bg-card border border-border/60 hover:border-accent/40 transition-all duration-300 h-full">
                {/* Badge resultado */}
                <span className="absolute top-4 right-4 px-2.5 py-1 rounded-full text-xs font-semibold bg-primary/20 text-primary border border-primary/30">
                  {t.result}
                </span>

                {/* Quote */}
                <p className="text-base italic text-foreground/90 leading-relaxed flex-1 pr-16">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <hr className="border-border/40" />

                {/* Autor */}
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border border-border">
                    <Image
                      src={t.avatar}
                      alt={`Foto de ${t.author}`}
                      fill
                      sizes="56px"
                      loading="lazy"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {t.author}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {t.role} · {t.company}
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
