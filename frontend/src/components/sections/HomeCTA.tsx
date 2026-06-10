import Link from "next/link";
import { ArrowRight, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/common/AnimatedSection";

export function HomeCTA() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Gradientes de fundo */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 100%, hsl(217 91% 60% / 0.13), transparent)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 80% 10%, hsl(280 100% 70% / 0.08), transparent)",
        }}
      />

      {/* Linha decorativa superior */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent to-border" />

      <div className="relative container-content">
        <AnimatedSection className="text-center max-w-3xl mx-auto">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-4">
            Próximos passos
          </p>
          <h2 className="text-4xl md:text-6xl font-extrabold text-foreground mb-6 leading-tight">
            30 minutos hoje podem{" "}
            <span className="gradient-text">mudar</span>
            <br />
            o seu próximo mês.
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Marque uma demonstração gratuita. A gente mostra, no seu negócio,
            exatamente onde a IA economiza tempo e recupera vendas — sem
            compromisso.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            <Button variant="glow" size="xl" asChild>
              <Link href="/contato">
                <MessageSquare className="h-5 w-5" />
                Agendar demonstração gratuita
              </Link>
            </Button>
            <Button variant="outline" size="xl" asChild>
              <Link href="/solucoes">
                Conhecer as soluções
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Diferenciais — verdadeiros para uma empresa nova */}
          <div className="flex items-center justify-center gap-8 md:gap-16 text-center">
            <div>
              <p className="text-2xl font-bold text-foreground">Setup incluso</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mt-0.5">
                A gente configura
              </p>
            </div>
            <div className="w-px h-8 bg-border" />
            <div>
              <p className="text-2xl font-bold text-foreground">Sem fidelidade</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mt-0.5">
                Cancele quando quiser
              </p>
            </div>
            <div className="w-px h-8 bg-border" />
            <div>
              <p className="text-2xl font-bold text-foreground">100% remoto</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mt-0.5">
                Todo o Brasil
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
