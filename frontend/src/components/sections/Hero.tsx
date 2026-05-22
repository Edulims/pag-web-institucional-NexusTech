"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_NAME } from "@/lib/constants";
import type { CSSProperties } from "react";

const FLOATING_BADGES: { label: string; style: CSSProperties }[] = [
  { label: "Next.js", style: { top: "8%", left: "-8%" } },
  { label: "FastAPI", style: { top: "22%", right: "-10%" } },
  { label: "AWS", style: { top: "50%", left: "-12%" } },
  { label: "Python", style: { bottom: "22%", right: "-8%" } },
  { label: "ISO 27001", style: { bottom: "8%", left: "-5%" } },
  { label: "Docker", style: { top: "5%", right: "5%" } },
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
              Inovação · Segurança · Performance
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
                className="text-5xl md:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight leading-none text-foreground"
              >
                TRANSFORMANDO
                <br />
                <span className="gradient-text">IDEIAS EM</span>
                <br />
                SOLUÇÕES
              </motion.h1>
            </div>

            {/* Descrição */}
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 }}
              className="text-lg text-muted-foreground max-w-md leading-relaxed"
            >
              Construímos produtos digitais que geram resultados reais — do MVP
              ao sistema enterprise, com tecnologia de ponta e foco em impacto.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button variant="glow" size="xl" asChild>
                <Link href="/cases">
                  Ver Cases
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="xl" asChild>
                <Link href="/contato">Fale Conosco</Link>
              </Button>
            </motion.div>

            {/* Mini stats inline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-sm text-muted-foreground"
            >
              <span className="text-foreground font-semibold">8+</span> anos ·{" "}
              <span className="text-foreground font-semibold">150+</span>{" "}
              projetos ·{" "}
              <span className="text-foreground font-semibold">98%</span>{" "}
              satisfação
            </motion.p>
          </div>

          {/* Coluna direita: foto + badges — hidden em mobile */}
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
                src="https://images.unsplash.com/photo-1607705703571-c5a8695f18f6?w=800&q=80"
                alt="Desenvolvedor trabalhando com código em ambiente de alta tecnologia"
                fill
                unoptimized
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>

            {/* Badges flutuantes */}
            {FLOATING_BADGES.map((badge, i) => (
              <motion.div
                key={badge.label}
                className="absolute px-3 py-1.5 rounded-full border border-primary/40 bg-card/90 text-xs font-medium backdrop-blur-sm text-foreground"
                style={badge.style}
                animate={{ y: [0, -6, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                  delay: i * 0.5,
                  ease: "easeInOut",
                }}
                aria-label={`Tecnologia: ${badge.label}`}
              >
                {badge.label}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
