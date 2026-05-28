"use client";

import { useRef } from "react";
import Image from "next/image";
import { Linkedin } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { TEAM } from "@/lib/constants";

function TeamCard({
  member,
  delay,
  gradientClass,
}: {
  member: (typeof TEAM)[0];
  delay: number;
  gradientClass: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    if (!cardRef.current) return;
    cardRef.current.style.willChange = "transform";
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.transform = `perspective(1000px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) scale(1.02)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform =
      "perspective(1000px) rotateX(0) rotateY(0) scale(1)";
    cardRef.current.style.willChange = "auto";
  };

  return (
    <AnimatedSection delay={delay}>
      <div
        ref={cardRef}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glow-border rounded-xl bg-card border border-border overflow-hidden transition-all duration-200 ease-out cursor-default group"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Faixa de cor superior */}
        <div
          className={`h-1 w-full bg-gradient-to-r ${gradientClass} opacity-70 group-hover:opacity-100 transition-opacity`}
        />

        <div className="p-6 text-center">
          {/* Avatar com foto real */}
          <div className="relative mx-auto mb-4 w-20 h-20">
            <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-border group-hover:border-primary/50 transition-colors shadow-lg">
              <Image
                src={member.avatar}
                alt={`Foto de ${member.name}`}
                fill
                sizes="80px"
                loading="lazy"
                className="object-cover"
              />
            </div>
            {/* Ring decorativo no hover */}
            <div
              className={`absolute -inset-1 rounded-full bg-gradient-to-br ${gradientClass} opacity-0 group-hover:opacity-20 blur-sm transition-opacity duration-300 -z-10`}
            />
          </div>

          <h3 className="font-semibold text-foreground text-lg leading-tight">
            {member.name}
          </h3>
          <p className="text-primary text-sm font-medium mb-3">{member.role}</p>
          <p className="text-muted-foreground text-sm leading-relaxed mb-5">
            {member.bio}
          </p>

          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`LinkedIn de ${member.name}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border border-border hover:border-primary/50 hover:bg-primary/10 hover:text-primary text-muted-foreground transition-all duration-200"
          >
            <Linkedin className="h-3.5 w-3.5" />
            Perfil LinkedIn
          </a>
        </div>
      </div>
    </AnimatedSection>
  );
}

const avatarGradients = [
  "from-primary to-accent",
  "from-accent to-primary",
  "from-primary via-accent to-primary",
  "from-accent via-primary to-accent",
];

export function Team() {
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
            Nosso Time
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            As pessoas por trás da{" "}
            <span className="gradient-text">magia</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Um time multidisciplinar apaixonado por tecnologia e comprometido
            com a excelência em cada projeto que entregamos.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((member, i) => (
            <TeamCard
              key={member.name}
              member={member}
              delay={i * 0.1}
              gradientClass={avatarGradients[i % avatarGradients.length]}
            />
          ))}
        </div>

        <AnimatedSection delay={0.5} direction="none" className="mt-16 text-center">
          <div className="inline-flex flex-col items-center gap-3 p-6 rounded-2xl border border-dashed border-primary/30 bg-primary/5 max-w-md mx-auto">
            <p className="text-muted-foreground text-sm">
              Quer fazer parte do nosso time de especialistas?
            </p>
            <a
              href="mailto:talentos@nexustech.com.br"
              className="text-sm font-medium text-primary hover:text-primary/80 transition-colors underline underline-offset-4"
            >
              talentos@nexustech.com.br
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
