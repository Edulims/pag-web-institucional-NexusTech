"use client";

import { useState } from "react";
import Image from "next/image";
import { Linkedin } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { TEAM } from "@/lib/constants";
import type { TeamMember } from "@/types";

function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function TeamCard({ member, delay }: { member: TeamMember; delay: number }) {
  // Se a foto não carregar (arquivo ainda não está em /public/team),
  // cai graciosamente para o avatar de iniciais — sem imagem quebrada.
  const [imgError, setImgError] = useState(false);
  const showPhoto = Boolean(member.avatar) && !imgError;

  return (
    <AnimatedSection delay={delay}>
      <div className="group glow-border h-full rounded-2xl bg-card border border-border overflow-hidden transition-all duration-300 hover:border-primary/40">
        {/* Faixa de cor superior */}
        <div className="h-1 w-full bg-gradient-to-r from-primary to-accent opacity-70 group-hover:opacity-100 transition-opacity" />

        <div className="p-7 flex flex-col items-center text-center">
          {/* Avatar: foto se houver, senão iniciais */}
          <div className="relative mb-5 w-24 h-24">
            <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-border group-hover:border-primary/50 transition-colors shadow-lg bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center">
              {showPhoto ? (
                <Image
                  src={member.avatar}
                  alt={`Foto de ${member.name}`}
                  fill
                  sizes="96px"
                  className="object-cover"
                  onError={() => setImgError(true)}
                />
              ) : (
                <span className="text-2xl font-bold text-foreground">
                  {getInitials(member.name)}
                </span>
              )}
            </div>
            {/* Ring decorativo no hover */}
            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-primary to-accent opacity-0 group-hover:opacity-20 blur-sm transition-opacity duration-300 -z-10" />
          </div>

          <h3 className="font-bold text-foreground text-xl leading-tight">
            {member.name}
          </h3>
          <p className="text-primary text-sm font-semibold mb-4">{member.role}</p>
          <p className="text-muted-foreground text-sm leading-relaxed mb-5">
            {member.bio}
          </p>

          {/* Áreas de foco */}
          {member.tags && member.tags.length > 0 && (
            <div className="flex flex-wrap justify-center gap-1.5 mb-6">
              {member.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-full text-xs font-medium border border-border/60 bg-secondary/60 text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`LinkedIn de ${member.name}`}
            className="mt-auto inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full border border-border hover:border-[#0077b5]/60 hover:bg-[#0077b5]/10 hover:text-[#0a85cf] text-muted-foreground transition-all duration-200"
          >
            <Linkedin className="h-4 w-4" />
            Conectar no LinkedIn
          </a>
        </div>
      </div>
    </AnimatedSection>
  );
}

export function Team() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div
        className="glow-blob absolute right-0 top-1/3 w-[400px] h-[400px] opacity-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, hsl(280 100% 70% / 0.5) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative container-content">
        <AnimatedSection className="text-center mb-16">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Nosso time
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Quem está por trás da{" "}
            <span className="gradient-text">Simplifica.AI</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Arquitetura, segurança e ciência de dados de mãos dadas com IA — pra
            simplificar o que é complexo e entregar com qualidade.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {TEAM.map((member, i) => (
            <TeamCard key={member.name} member={member} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
