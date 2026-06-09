import Image from "next/image";
import { Sparkles, MessagesSquare, Wallet, Building2 } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { VALUES } from "@/lib/constants";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Sparkles,
  MessagesSquare,
  Wallet,
  Building2,
};

const VALUE_IMAGES = [
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=700&q=80&fm=webp&auto=format",
  "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=700&q=80&fm=webp&auto=format",
  "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=700&q=80&fm=webp&auto=format",
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&q=80&fm=webp&auto=format",
];

export function MissionValues() {
  return (
    <section className="section-padding">
      <div className="container-content space-y-24">
        {/* Bloco Missão */}
        <AnimatedSection>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-sm font-medium text-primary uppercase tracking-wider">
                Nossa Missão
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
                Simplificar a IA e{" "}
                <span className="gradient-text">democratizar</span> a tecnologia
                para todos
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Tornamos a Inteligência Artificial simples e acessível: levamos
                ferramentas, SaaS e automações de ponta a PMEs e ao comércio
                local — e, para a grande empresa, entregamos o mesmo poder dos
                sistemas famosos por uma fração do custo. Tecnologia robusta sem
                complicação e sem virar especialista em TI.
              </p>
            </div>
            <div
              className="relative rounded-2xl overflow-hidden border border-primary/20"
              style={{
                aspectRatio: "4/3",
                boxShadow: "0 0 40px hsl(217 91% 60% / 0.15)",
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&q=80&fm=webp&auto=format"
                alt="Equipe colaborando em projetos de tecnologia"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
                className="object-cover"
              />
            </div>
          </div>
        </AnimatedSection>

        {/* Valores alternados */}
        {VALUES.map((value, i) => {
          const Icon = iconMap[value.icon];
          const imageUrl = VALUE_IMAGES[i] ?? VALUE_IMAGES[0];
          const isEven = i % 2 === 0;

          return (
            <AnimatedSection key={value.title} delay={i * 0.15}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Texto */}
                <div className={`space-y-4 ${!isEven ? "lg:order-2" : ""}`}>
                  <div className="inline-flex items-center gap-3">
                    {Icon && (
                      <Icon
                        className="h-6 w-6 text-accent shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                      {value.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {value.description}
                  </p>
                </div>

                {/* Imagem */}
                <div
                  className={`relative rounded-2xl overflow-hidden border border-border/40 ${!isEven ? "lg:order-1" : ""}`}
                  style={{ aspectRatio: "4/3" }}
                >
                  <Image
                    src={imageUrl}
                    alt={value.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    loading="lazy"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
                </div>
              </div>
            </AnimatedSection>
          );
        })}
      </div>
    </section>
  );
}
