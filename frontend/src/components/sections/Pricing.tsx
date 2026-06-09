import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { PLANS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Pricing({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <section className="section-padding relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 50% at 50% 0%, hsl(280 100% 70% / 0.07), transparent)",
        }}
      />

      <div className="relative container-content">
        {showHeader && (
          <AnimatedSection className="text-center mb-16">
            <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
              Planos e investimento
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-5">
              Cabe no orçamento.{" "}
              <span className="gradient-text">Cresce junto com você.</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Assinatura mensal, setup incluso e suporte por WhatsApp.
              Sem fidelidade — cancele quando quiser.
            </p>
          </AnimatedSection>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {PLANS.map((plan, i) => (
            <AnimatedSection key={plan.name} delay={i * 0.1} className="h-full">
              <div
                className={cn(
                  "relative flex flex-col h-full p-8 rounded-2xl border bg-card/60 transition-all duration-300",
                  plan.highlight
                    ? "border-primary/60 shadow-neon-primary lg:-mt-4 lg:mb-4"
                    : "border-border/60 hover:border-primary/40"
                )}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-semibold bg-primary text-primary-foreground shadow-neon-primary whitespace-nowrap">
                    {plan.badge}
                  </span>
                )}

                <h3 className="text-xl font-bold text-foreground mb-2">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6 min-h-[40px]">
                  {plan.tagline}
                </p>

                <div className="flex items-end gap-1 mb-6">
                  <span className="text-lg text-muted-foreground mb-1">R$</span>
                  <span
                    className={cn(
                      "text-5xl font-extrabold leading-none",
                      plan.highlight
                        ? "gradient-text text-glow-primary"
                        : "text-foreground"
                    )}
                  >
                    {plan.price}
                  </span>
                  <span className="text-sm text-muted-foreground mb-1">
                    {plan.period}
                  </span>
                </div>

                <ul className="flex flex-col gap-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground"
                    >
                      <Check
                        className="h-4 w-4 text-primary shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  size="lg"
                  variant={plan.highlight ? "glow" : "outline"}
                  className="w-full"
                >
                  <Link href="/contato">Quero este plano</Link>
                </Button>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
