import { MessagesSquare, Settings2, GraduationCap, Rocket } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import type { LucideIcon } from "lucide-react";

interface Step {
  number: string;
  kicker: string;
  title: string;
  description: string;
  timing: string;
  Icon: LucideIcon;
}

const STEPS: Step[] = [
  {
    number: "01",
    kicker: "Entender",
    title: "Reunião de entendimento",
    description:
      "Uma conversa de 45 minutos. A gente entende como você vende hoje, onde dói e o que dá pra resolver primeiro.",
    timing: "Dia 1",
    Icon: MessagesSquare,
  },
  {
    number: "02",
    kicker: "Configurar",
    title: "Setup do sistema",
    description:
      "Cadastramos seus produtos, conectamos seus canais (WhatsApp, Instagram, Facebook, Teams…) e personalizamos o robô com o jeito da sua loja falar.",
    timing: "Semana 1",
    Icon: Settings2,
  },
  {
    number: "03",
    kicker: "Treinar",
    title: "Treinamento simples",
    description:
      "Mostramos pra você e sua equipe como usar — em vídeos curtos e uma chamada de tirar dúvida. Sem manual de 80 páginas.",
    timing: "Semana 2",
    Icon: GraduationCap,
  },
  {
    number: "04",
    kicker: "Rodar",
    title: "No automático",
    description:
      "Sistema no ar, suporte por WhatsApp, ajustes mensais. Você foca em vender — a gente cuida da tecnologia.",
    timing: "Semana 3+",
    Icon: Rocket,
  },
];

export function ProcessSteps() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div
        className="glow-blob absolute left-0 bottom-0 w-[400px] h-[400px] opacity-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, hsl(217 91% 60% / 0.5) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative container-content">
        <AnimatedSection className="text-center mb-16">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Como funciona
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Da primeira conversa ao{" "}
            <span className="gradient-text">negócio rodando sozinho</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Trabalhamos em sprints curtas — você vê coisa pronta toda semana,
            não daqui a seis meses.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step, i) => (
            <AnimatedSection key={step.number} delay={i * 0.1}>
              <div className="group relative flex flex-col h-full p-6 rounded-2xl border border-border/60 bg-card/60 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 overflow-hidden">
                {/* Número grande de fundo */}
                <span
                  className="absolute -top-2 -right-1 text-7xl font-extrabold text-primary/5 group-hover:text-primary/10 transition-colors select-none leading-none"
                  aria-hidden="true"
                >
                  {step.number}
                </span>

                <div className="relative w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110">
                  <step.Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>

                <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">
                  {step.kicker}
                </p>
                <h3 className="text-lg font-bold text-foreground mb-2 leading-tight">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
                  {step.description}
                </p>

                <span className="inline-flex self-start items-center px-3 py-1 rounded-full text-xs font-semibold bg-accent/10 text-accent border border-accent/25">
                  {step.timing}
                </span>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
