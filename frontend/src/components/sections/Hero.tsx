"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Clock, MessagesSquare, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_NAME } from "@/lib/constants";
import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";

interface HeroStat {
  Icon: LucideIcon;
  value: string;
  label: string;
  iconClass: string;
  iconBg: string;
  style: CSSProperties;
  delay: number;
  neonShadow: string;
}

const HERO_STATS: HeroStat[] = [
  {
    Icon: Clock,
    value: "24/7",
    label: "No automático",
    iconClass: "text-primary",
    iconBg: "bg-primary/15",
    style: { top: "6%", right: "-2%" },
    delay: 0,
    neonShadow: "0 0 20px hsl(217 91% 60% / 0.35), 0 8px 32px rgba(0,0,0,0.45)",
  },
  {
    Icon: MessagesSquare,
    value: "Multicanal",
    label: "Todos os canais",
    iconClass: "text-accent",
    iconBg: "bg-accent/15",
    style: { top: "46%", left: "-8%" },
    delay: 0.4,
    neonShadow: "0 0 20px hsl(280 100% 70% / 0.35), 0 8px 32px rgba(0,0,0,0.45)",
  },
  {
    Icon: ShieldCheck,
    value: "Segurança",
    label: "Dados & LGPD",
    iconClass: "text-green-400",
    iconBg: "bg-green-400/15",
    style: { bottom: "6%", right: "1%" },
    delay: 0.8,
    neonShadow: "0 0 20px rgba(74,222,128,0.3), 0 8px 32px rgba(0,0,0,0.45)",
  },
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-background" />

      {/* Glow accent canto superior direito */}
      <div
        className="glow-blob absolute top-0 right-0 w-[500px] h-[500px] opacity-15 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, hsl(280 100% 70% / 0.6) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Glow primary fundo */}
      <div
        className="glow-blob absolute bottom-0 left-0 w-[400px] h-[400px] opacity-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, hsl(217 91% 60% / 0.5) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 container-content py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Coluna esquerda: texto */}
          <div className="space-y-8">
            {/* Badge de status */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium backdrop-blur-sm"
            >
              <span
                className="w-2 h-2 rounded-full bg-green-400 animate-pulse"
                aria-hidden="true"
              />
              IA simples · Sem jargão · Custo justo
            </motion.div>

            {/* Headline */}
            <div className="space-y-1">
              <motion.p
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 }}
                className="text-base font-semibold text-primary uppercase tracking-[0.3em]"
              >
                {SITE_NAME}
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 }}
                className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]"
              >
                <span className="text-foreground/90 text-glow-white">Inteligência Artificial</span>
                <br />
                <span className="gradient-text">trabalhando pelo</span>
                <br />
                <span className="text-foreground text-glow-primary">seu negócio, 24h por dia.</span>
              </motion.h1>
            </div>

            {/* Descrição */}
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 }}
              className="text-lg text-muted-foreground max-w-md leading-relaxed"
            >
              Damos a PMEs e ao comércio local ferramentas, SaaS e automações de
              ponta — e cortamos o custo das grandes empresas que pagam caro por
              sistemas famosos.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button variant="glow" size="xl" asChild>
                <Link href="/contato">
                  Agendar demonstração
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="xl" asChild>
                <Link href="/solucoes">Conhecer soluções</Link>
              </Button>
            </motion.div>

            {/* Mini stats inline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-sm text-muted-foreground"
            >
              <span className="text-foreground font-semibold">Setup incluso</span>{" "}
              ·{" "}
              <span className="text-foreground font-semibold">sem fidelidade</span>{" "}
              · atende{" "}
              <span className="text-foreground font-semibold">todo o Brasil</span>
            </motion.p>
          </div>

          {/* Coluna direita: foto + metric cards — hidden em mobile */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="relative hidden lg:block"
          >
            {/* Container da foto */}
            <div
              className="relative rounded-2xl overflow-hidden border border-primary/30"
              style={{
                transform: "rotate(3deg)",
                boxShadow: "0 0 60px hsl(217 91% 60% / 0.25)",
                aspectRatio: "4/5",
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1607705703571-c5a8695f18f6?w=900&q=85&fm=webp&auto=format"
                alt="Desenvolvedor trabalhando com código em ambiente de alta tecnologia"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>

            {/* Metric cards flutuantes */}
            {HERO_STATS.map(({ Icon, value, label, iconClass, iconBg, style, delay, neonShadow }) => (
              <motion.div
                key={label}
                className="absolute"
                style={style}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + delay, duration: 0.4, ease: "easeOut" }}
              >
                <div
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl border border-white/10 bg-card/85 backdrop-blur-md"
                  style={{
                    animation: `float ${3 + delay}s ease-in-out infinite`,
                    animationDelay: `${delay}s`,
                    boxShadow: neonShadow,
                  }}
                >
                  <div className={`w-9 h-9 rounded-xl ${iconBg} flex items-center justify-center shrink-0`}>
                    <Icon className={`h-4 w-4 ${iconClass}`} aria-hidden="true" />
                  </div>
                  <div>
                    <p className={`text-sm font-bold leading-none ${iconClass}`}>{value}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 whitespace-nowrap">{label}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
