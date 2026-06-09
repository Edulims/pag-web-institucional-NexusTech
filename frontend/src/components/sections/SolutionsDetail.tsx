import {
  MessagesSquare,
  Receipt,
  BarChart3,
  Layers,
  ShoppingCart,
  Smartphone,
  ShieldCheck,
  Server,
  Check,
  Rocket,
  Gauge,
  LineChart,
} from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface Solution {
  Icon: LucideIcon;
  title: string;
  description: string;
  bullets: string[];
  fit: string;
  accent: "primary" | "accent";
}

const SOLUTIONS: Solution[] = [
  {
    Icon: MessagesSquare,
    title: "Automações & Robôs com IA",
    description:
      "Atendimento e processos no piloto automático, em qualquer canal de mensagem — a IA responde, qualifica e só passa pro humano quando precisa.",
    bullets: [
      "Atendimento 24/7 em WhatsApp, Instagram, Facebook e Teams",
      "Qualificação e triagem automática de contatos",
      "Agendamentos, lembretes e follow-up sozinhos",
      "Fluxos sob medida pro jeito da sua operação",
    ],
    fit: "Do MEI à rede",
    accent: "primary",
  },
  {
    Icon: Receipt,
    title: "Gestão, Caixa & BI",
    description:
      "Tira o caderninho da jogada: comanda digital, estoque, fluxo de caixa e relatórios de verdade num lugar só.",
    bullets: [
      "Comanda no tablet/celular e fechamento em um clique",
      "Controle de estoque e fluxo de caixa",
      "Dashboards claros do que entra e sai",
      "Integração com PIX e maquininha",
    ],
    fit: "Comércio & serviços",
    accent: "accent",
  },
  {
    Icon: BarChart3,
    title: "Painéis & Inteligência de Vendas",
    description:
      "A IA mostra o que mais vende, em qual horário e pra quem — e age pra recuperar cliente e antecipar demanda.",
    bullets: [
      "O que mais vende, quando e pra qual cliente",
      "Recuperação de clientes inativos com IA",
      "Previsão de demanda e ruptura de estoque",
      "Promoção certa, no momento certo",
    ],
    fit: "Quem quer crescer",
    accent: "primary",
  },
  {
    Icon: Layers,
    title: "SaaS sob medida",
    description:
      "Plataformas robustas e escaláveis, do MVP ao produto multiusuário — com IA embarcada onde gera valor de verdade.",
    bullets: [
      "Do MVP validado ao produto em produção",
      "Arquitetura escalável, segura e multiusuário",
      "Pagamentos, assinaturas e billing",
      "Integrações e APIs sob medida",
    ],
    fit: "Startups & corporações",
    accent: "accent",
  },
  {
    Icon: ShoppingCart,
    title: "Sites & E-commerce",
    description:
      "Sites rápidos, landing pages e lojas online que vendem — bonitos, otimizados e conectados à sua operação.",
    bullets: [
      "Sites e landing pages de alta performance",
      "Lojas online integradas a estoque e pagamento",
      "SEO e velocidade de carregamento",
      "Conectado aos seus canais de atendimento",
    ],
    fit: "Pra vender online",
    accent: "primary",
  },
  {
    Icon: Smartphone,
    title: "Apps Web & Mobile",
    description:
      "Aplicativos web e mobile com experiência nativa, do protótipo à publicação — integrados aos seus dados.",
    bullets: [
      "Web apps e aplicativos iOS/Android",
      "Experiência nativa e offline-first",
      "Publicação e manutenção nas lojas",
      "Integração com seus sistemas e dados",
    ],
    fit: "Produtos digitais",
    accent: "accent",
  },
  {
    Icon: ShieldCheck,
    title: "Segurança & Conformidade",
    description:
      "Proteção de dados de ponta a ponta — para empresas que levam segurança e conformidade a sério.",
    bullets: [
      "LGPD na prática: consentimento, retenção e DPO",
      "Boas práticas alinhadas à ISO 27001",
      "Gestão de acessos, criptografia e backups",
      "Monitoramento e resposta a incidentes",
    ],
    fit: "Empresas reguladas",
    accent: "primary",
  },
  {
    Icon: Server,
    title: "Infraestrutura & Cloud",
    description:
      "Sua operação na nuvem certa, estável e econômica — da migração ao dia a dia.",
    bullets: [
      "AWS, Google Cloud e Azure",
      "Migração e modernização para a nuvem",
      "CI/CD, observabilidade e automação",
      "Alta disponibilidade e custo otimizado",
    ],
    fit: "Quem precisa escalar",
    accent: "accent",
  },
];

const IA_VALUE = [
  {
    Icon: Rocket,
    title: "IA na entrega",
    description:
      "Acelera o desenvolvimento e coloca soluções no ar em semanas, não em meses.",
  },
  {
    Icon: Gauge,
    title: "IA no desempenho",
    description:
      "Automatiza tarefas repetitivas e libera o seu time pra focar no que importa.",
  },
  {
    Icon: LineChart,
    title: "IA na análise",
    description:
      "Transforma seus dados em decisões — e cada entrega em valor mensurável.",
  },
];

export function SolutionsDetail() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 40% at 50% 0%, hsl(217 91% 60% / 0.07), transparent)",
        }}
      />

      <div className="relative container-content">
        <AnimatedSection className="text-center mb-16">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Nossas soluções
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-5">
            Do sistema simples ao{" "}
            <span className="gradient-text">SaaS robusto</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Escolha por onde começar. A gente entrega desde uma automação pontual
            até um produto digital completo — sempre com IA pra facilitar a vida
            de quem usa.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SOLUTIONS.map((s, i) => (
            <AnimatedSection key={s.title} delay={(i % 2) * 0.1}>
              <div className="group relative flex flex-col h-full p-6 md:p-7 rounded-2xl border border-border/60 bg-card/60 hover:border-primary/40 hover:bg-card hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 overflow-hidden">
                {/* Linha superior animada no hover */}
                <div
                  className={cn(
                    "absolute top-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500",
                    s.accent === "primary"
                      ? "bg-gradient-to-r from-primary to-accent"
                      : "bg-gradient-to-r from-accent to-primary"
                  )}
                />

                <div className="flex items-start gap-4 mb-4">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110",
                      s.accent === "primary" ? "bg-primary/10" : "bg-accent/10"
                    )}
                  >
                    <s.Icon
                      className={cn(
                        "h-6 w-6",
                        s.accent === "primary" ? "text-primary" : "text-accent"
                      )}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground leading-tight">
                      {s.title}
                    </h3>
                    <span className="inline-flex mt-1 items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-secondary/60 text-muted-foreground border border-border/40">
                      {s.fit}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {s.description}
                </p>

                <ul className="flex flex-col gap-2.5 mt-auto">
                  {s.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground"
                    >
                      <Check
                        className={cn(
                          "h-4 w-4 shrink-0 mt-0.5",
                          s.accent === "primary" ? "text-primary" : "text-accent"
                        )}
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Tríade de valor da IA */}
        <AnimatedSection delay={0.15} direction="none" className="mt-20">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground">
              Por que com <span className="gradient-text">IA</span>?
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {IA_VALUE.map(({ Icon, title, description }) => (
              <div
                key={title}
                className="flex flex-col items-center text-center gap-3 p-6 rounded-2xl border border-border/60 bg-card/40"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <h4 className="text-lg font-bold text-foreground">{title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
