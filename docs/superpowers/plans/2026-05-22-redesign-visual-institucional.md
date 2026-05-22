# Redesign Visual Institucional Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign visual completo das 4 páginas do site Nexus Tech com imagens Unsplash, tipografia editorial uppercase, hero split com foto dramática + badges flutuantes, marquee de parceiros, cards de cases editoriais, testimonials e layout alternado em Quem Somos.

**Architecture:** Enhancement sobre estrutura atual — mantém App Router, constants.ts, componentes existentes. Adiciona novos componentes (`PageHeroImage`, `PartnerMarquee`, `Testimonials`), reescreve (`Hero`, `CaseCard`, `MissionValues`) e atualiza páginas para novo layout. Imagens via Unsplash URL direto com `next/image unoptimized`.

**Tech Stack:** Next.js 14, TypeScript strict, Framer Motion 11, Tailwind CSS 3, next/image unoptimized

**Spec:** `docs/superpowers/specs/2026-05-22-redesign-visual-institucional.md`

---

## File Map

| Ação | Arquivo |
|---|---|
| Modificar | `frontend/src/types/index.ts` |
| Modificar | `frontend/src/lib/constants.ts` |
| Modificar | `frontend/src/app/globals.css` |
| Criar | `frontend/src/components/common/PageHeroImage.tsx` |
| Criar | `frontend/src/components/sections/PartnerMarquee.tsx` |
| Reescrever | `frontend/src/components/sections/Hero.tsx` |
| Reescrever | `frontend/src/components/sections/CaseCard.tsx` |
| Criar | `frontend/src/components/sections/Testimonials.tsx` |
| Modificar | `frontend/src/components/sections/Team.tsx` |
| Reescrever | `frontend/src/components/sections/MissionValues.tsx` |
| Modificar | `frontend/src/components/sections/Highlights.tsx` |
| Modificar | `frontend/src/app/page.tsx` |
| Modificar | `frontend/src/app/cases/page.tsx` |
| Modificar | `frontend/src/app/quem-somos/page.tsx` |
| Modificar | `frontend/src/app/contato/page.tsx` |

---

## Task 1: Adicionar interface Testimonial em types/index.ts

**Files:**
- Modify: `frontend/src/types/index.ts`

- [ ] **Step 1: Adicionar a interface ao fim do arquivo**

Abrir `frontend/src/types/index.ts` e adicionar ao final:

```ts
export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  result: string;
}
```

- [ ] **Step 2: Verificar tipos**

```bash
cd frontend && npm run type-check
```
Esperado: sem erros.

- [ ] **Step 3: Commit**

```bash
git add frontend/src/types/index.ts
git commit -m "feat: add Testimonial type"
```

---

## Task 2: Atualizar constants.ts com novos dados

**Files:**
- Modify: `frontend/src/lib/constants.ts`

- [ ] **Step 1: Atualizar avatares do TEAM com URLs Unsplash**

No array `TEAM`, substituir cada `avatar`:

```ts
export const TEAM = [
  {
    name: "Eduardo Lima",
    role: "CEO & Fundador",
    bio: "Visionário em tecnologia com mais de 10 anos transformando negócios através da inovação digital.",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
    linkedin: "#",
  },
  {
    name: "Ana Costa",
    role: "CTO",
    bio: "Especialista em arquitetura de sistemas e segurança, ex-engenheira de grandes empresas de tecnologia.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    linkedin: "#",
  },
  {
    name: "Carlos Mendes",
    role: "Head de Design",
    bio: "Designer premiado com foco em experiências que unem beleza e funcionalidade.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    linkedin: "#",
  },
  {
    name: "Lucia Ferreira",
    role: "Head de Projetos",
    bio: "PMP certificada com histórico comprovado de entrega de projetos complexos no prazo.",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    linkedin: "#",
  },
];
```

- [ ] **Step 2: Atualizar imagens dos CASES com URLs Unsplash**

No array `CASES`, substituir cada `image`:

```ts
export const CASES = [
  {
    id: 1,
    title: "Plataforma E-commerce B2B",
    client: "Distribuidora Nacional",
    category: "E-commerce",
    description: "Desenvolvimento de plataforma completa de vendas B2B com integração a ERP, processamento de pedidos em tempo real e painel analítico avançado.",
    result: "340% aumento no volume de pedidos online",
    tags: ["Next.js", "FastAPI", "PostgreSQL", "Redis"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
  },
  {
    id: 2,
    title: "App de Gestão Logística",
    client: "TransLog Brasil",
    category: "Mobile & Web",
    description: "Aplicativo móvel e web para rastreamento em tempo real de frotas, otimização de rotas com IA e gestão de motoristas.",
    result: "28% redução nos custos de combustível",
    tags: ["React Native", "Python", "ML", "Maps API"],
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80",
  },
  {
    id: 3,
    title: "Portal Financeiro Digital",
    client: "FinanceiroX",
    category: "Fintech",
    description: "Portal seguro para gestão de investimentos com autenticação multi-fator, dashboard analítico e relatórios automatizados.",
    result: "ISO 27001 certificado em 6 meses",
    tags: ["React", "FastAPI", "PostgreSQL", "OAuth2"],
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=80",
  },
  {
    id: 4,
    title: "Sistema de Saúde Integrado",
    client: "MedGroup",
    category: "HealthTech",
    description: "Prontuário eletrônico integrado com telemedicina, agendamento online e gestão de laudos com conformidade LGPD total.",
    result: "15.000 consultas/mês gerenciadas",
    tags: ["Vue.js", "Django", "FHIR", "WebRTC"],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80",
  },
  {
    id: 5,
    title: "Automação Industrial IoT",
    client: "IndusTech",
    category: "IoT",
    description: "Plataforma de monitoramento e controle de equipamentos industriais com alertas inteligentes e manutenção preditiva.",
    result: "60% menos paradas não planejadas",
    tags: ["Python", "MQTT", "InfluxDB", "Grafana"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80",
  },
  {
    id: 6,
    title: "Marketplace de Educação",
    client: "EduConnect",
    category: "EdTech",
    description: "Plataforma de cursos online com sistema de gamificação, certificados em blockchain e streaming de vídeo adaptativo.",
    result: "50.000 alunos ativos em 12 meses",
    tags: ["Next.js", "Node.js", "Web3", "Cloudflare"],
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80",
  },
];
```

- [ ] **Step 3: Adicionar TESTIMONIALS e TECH_MARQUEE ao fim do arquivo**

```ts
export const TESTIMONIALS = [
  {
    quote: "A Nexus entregou uma plataforma que triplicou nossos pedidos online. Em 3 meses já tínhamos ROI positivo.",
    author: "João Silva",
    role: "CEO",
    company: "Distribuidora Nacional",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    result: "340% pedidos",
  },
  {
    quote: "Reduzimos 28% nos custos de combustível em 90 dias. A equipe da Nexus entendeu nosso negócio desde o primeiro dia.",
    author: "Maria Torres",
    role: "CTO",
    company: "TransLog Brasil",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=100&q=80",
    result: "28% redução",
  },
  {
    quote: "Certificamos ISO 27001 em tempo recorde. A Nexus foi fundamental em cada etapa do processo de conformidade.",
    author: "Pedro Alves",
    role: "CTO",
    company: "FinanceiroX",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
    result: "ISO 27001",
  },
];

export const TECH_MARQUEE = [
  "Next.js",
  "TypeScript",
  "React",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "Redis",
  "Docker",
];
```

- [ ] **Step 4: Verificar tipos**

```bash
cd frontend && npm run type-check
```
Esperado: sem erros.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/lib/constants.ts
git commit -m "feat: update constants with Unsplash images, add TESTIMONIALS and TECH_MARQUEE"
```

---

## Task 3: Adicionar animações de marquee em globals.css

**Files:**
- Modify: `frontend/src/app/globals.css`

- [ ] **Step 1: Adicionar keyframes e utilitários de marquee**

No final de `frontend/src/app/globals.css`, antes do último `}` de qualquer bloco ou simplesmente no final do arquivo, adicionar:

```css
@keyframes marquee {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

@keyframes marquee-reverse {
  from {
    transform: translateX(-50%);
  }
  to {
    transform: translateX(0);
  }
}

.animate-marquee {
  animation: marquee 20s linear infinite;
}

.animate-marquee-reverse {
  animation: marquee-reverse 25s linear infinite;
}
```

- [ ] **Step 2: Verificar build CSS**

```bash
cd frontend && npm run type-check
```
Esperado: sem erros (globals.css não é verificado pelo type-check, mas garante que outros arquivos ainda compilam).

- [ ] **Step 3: Commit**

```bash
git add frontend/src/app/globals.css
git commit -m "feat: add marquee CSS keyframes"
```

---

## Task 4: Criar componente PageHeroImage

**Files:**
- Create: `frontend/src/components/common/PageHeroImage.tsx`

- [ ] **Step 1: Criar o arquivo**

```tsx
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface PageHeroImageProps {
  badge?: string;
  title: string;
  titleAccent?: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  children?: React.ReactNode;
}

export function PageHeroImage({
  badge,
  title,
  titleAccent,
  description,
  imageUrl,
  imageAlt,
  children,
}: PageHeroImageProps) {
  return (
    <section className="relative min-h-[55vh] flex items-center justify-center overflow-hidden pt-24 pb-16">
      <Image
        src={imageUrl}
        alt={imageAlt}
        fill
        unoptimized
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />

      <div className="relative z-10 container-content text-center">
        {badge && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-medium text-primary uppercase tracking-wider mb-3"
          >
            {badge}
          </motion.p>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold text-foreground mb-6"
        >
          {title}
          {titleAccent && (
            <>
              {" "}
              <span className="gradient-text">{titleAccent}</span>
            </>
          )}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          {description}
        </motion.p>
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verificar tipos**

```bash
cd frontend && npm run type-check
```
Esperado: sem erros.

- [ ] **Step 3: Commit**

```bash
git add frontend/src/components/common/PageHeroImage.tsx
git commit -m "feat: add PageHeroImage reusable hero component"
```

---

## Task 5: Criar componente PartnerMarquee

**Files:**
- Create: `frontend/src/components/sections/PartnerMarquee.tsx`

- [ ] **Step 1: Criar o arquivo**

```tsx
import { PARTNERS, TECH_MARQUEE } from "@/lib/constants";

export function PartnerMarquee() {
  const partnerNames = PARTNERS.map((p) => p.name);
  const row1 = [...partnerNames, ...partnerNames];
  const row2 = [...TECH_MARQUEE, ...TECH_MARQUEE];

  return (
    <div
      className="relative overflow-hidden bg-card/40 border-y border-border py-4"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
      }}
    >
      {/* Linha 1: esquerda → direita */}
      <div className="flex overflow-hidden mb-3">
        <div className="flex shrink-0 gap-8 animate-marquee">
          {row1.map((name, i) => (
            <span
              key={`r1-${i}`}
              className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium whitespace-nowrap select-none"
            >
              {name}
            </span>
          ))}
        </div>
      </div>

      {/* Linha 2: direita → esquerda */}
      <div className="flex overflow-hidden">
        <div className="flex shrink-0 gap-8 animate-marquee-reverse">
          {row2.map((name, i) => (
            <span
              key={`r2-${i}`}
              className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium whitespace-nowrap select-none"
            >
              ◆ {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verificar tipos**

```bash
cd frontend && npm run type-check
```
Esperado: sem erros.

- [ ] **Step 3: Commit**

```bash
git add frontend/src/components/sections/PartnerMarquee.tsx
git commit -m "feat: add PartnerMarquee infinite scroll component"
```

---

## Task 6: Reescrever Hero com layout split + foto + badges flutuantes

**Files:**
- Rewrite: `frontend/src/components/sections/Hero.tsx`

- [ ] **Step 1: Substituir o conteúdo completo do arquivo**

```tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_NAME } from "@/lib/constants";
import type React from "react";

const FLOATING_BADGES: { label: string; style: React.CSSProperties }[] = [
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
```

- [ ] **Step 2: Verificar tipos**

```bash
cd frontend && npm run type-check
```
Esperado: sem erros.

- [ ] **Step 3: Commit**

```bash
git add frontend/src/components/sections/Hero.tsx
git commit -m "feat: redesign Hero with split layout, photo, floating badges"
```

---

## Task 7: Reescrever CaseCard com layout editorial

**Files:**
- Rewrite: `frontend/src/components/sections/CaseCard.tsx`

- [ ] **Step 1: Substituir o conteúdo completo do arquivo**

```tsx
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Case } from "@/types";

interface CaseCardProps {
  caseItem: Case;
  delay: number;
}

export function CaseCard({ caseItem }: CaseCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group flex flex-col bg-card border border-border/60 rounded-2xl overflow-hidden hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 transition-colors duration-300 w-full"
    >
      {/* Imagem 16:9 */}
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={caseItem.image}
          alt={`Case ${caseItem.title} — ${caseItem.client}`}
          fill
          unoptimized
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />
        {/* Badge de categoria sobre a imagem */}
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/90 text-primary-foreground backdrop-blur-sm">
            {caseItem.category}
          </span>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="flex flex-col gap-3 p-5 flex-1">
        <div>
          <h3 className="text-lg font-bold text-foreground mb-0.5 leading-tight">
            {caseItem.title}
          </h3>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">
            {caseItem.client}
          </p>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {caseItem.description}
        </p>

        {/* Resultado em destaque */}
        <div className="rounded-xl bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 px-4 py-3">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
            Resultado
          </p>
          <p className="text-sm font-bold text-foreground">{caseItem.result}</p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
          {caseItem.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-full text-xs font-medium border border-border/60 bg-secondary/60 text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
```

- [ ] **Step 2: Verificar tipos**

```bash
cd frontend && npm run type-check
```
Esperado: sem erros. O parâmetro `delay` é recebido mas não utilizado para manter compatibilidade com CaseGrid (que passa `delay={0}`).

- [ ] **Step 3: Commit**

```bash
git add frontend/src/components/sections/CaseCard.tsx
git commit -m "feat: redesign CaseCard with editorial layout, image and result highlight"
```

---

## Task 8: Criar componente Testimonials

**Files:**
- Create: `frontend/src/components/sections/Testimonials.tsx`

- [ ] **Step 1: Criar o arquivo**

```tsx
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
            O que nossos{" "}
            <span className="gradient-text">clientes dizem</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Resultados que falam por si. Parceiros que recomendam.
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
                      unoptimized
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
```

- [ ] **Step 2: Verificar tipos**

```bash
cd frontend && npm run type-check
```
Esperado: sem erros. Se `TESTIMONIALS` não for reconhecido, confirmar que o Step 3 da Task 2 foi executado.

- [ ] **Step 3: Commit**

```bash
git add frontend/src/components/sections/Testimonials.tsx
git commit -m "feat: add Testimonials section with client quotes and avatars"
```

---

## Task 9: Atualizar Team.tsx para exibir fotos reais

**Files:**
- Modify: `frontend/src/components/sections/Team.tsx`

- [ ] **Step 1: Adicionar import de Image e substituir o avatar com gradiente por foto real**

Substituir o conteúdo completo de `frontend/src/components/sections/Team.tsx`:

```tsx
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
                unoptimized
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
```

- [ ] **Step 2: Verificar tipos**

```bash
cd frontend && npm run type-check
```
Esperado: sem erros.

- [ ] **Step 3: Commit**

```bash
git add frontend/src/components/sections/Team.tsx
git commit -m "feat: update Team cards to show real photos via Unsplash"
```

---

## Task 10: Reescrever MissionValues com layout editorial alternado

**Files:**
- Rewrite: `frontend/src/components/sections/MissionValues.tsx`

- [ ] **Step 1: Substituir o conteúdo completo do arquivo**

```tsx
import Image from "next/image";
import { Sparkles, Shield, Zap, Users } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { VALUES } from "@/lib/constants";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = { Sparkles, Shield, Zap, Users };

const VALUE_IMAGES = [
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=700&q=80",
  "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=700&q=80",
  "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=700&q=80",
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&q=80",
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
                Tecnologia que{" "}
                <span className="gradient-text">transforma</span> negócios
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Somos uma empresa de tecnologia focada em criar experiências
                digitais excepcionais. Acreditamos que tecnologia de qualidade
                deve ser acessível e gerar impacto real nos negócios dos nossos
                clientes.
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
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=700&q=80"
                alt="Equipe colaborando em projetos de tecnologia"
                fill
                unoptimized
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
            <AnimatedSection key={value.title} delay={0.1}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Texto */}
                <div
                  className={`space-y-4 ${!isEven ? "lg:order-2" : ""}`}
                >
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
                    unoptimized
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
```

- [ ] **Step 2: Verificar tipos**

```bash
cd frontend && npm run type-check
```
Esperado: sem erros.

- [ ] **Step 3: Commit**

```bash
git add frontend/src/components/sections/MissionValues.tsx
git commit -m "feat: redesign MissionValues with alternating editorial layout and images"
```

---

## Task 11: Atualizar Highlights com foto de fundo sutil

**Files:**
- Modify: `frontend/src/components/sections/Highlights.tsx`

- [ ] **Step 1: Adicionar import de Image no topo do arquivo**

Em `frontend/src/components/sections/Highlights.tsx`, adicionar na linha de imports:

```tsx
import Image from "next/image";
```

- [ ] **Step 2: Adicionar foto de fundo logo após a tag de abertura da seção**

Localizar a tag `<section className="section-padding relative overflow-hidden">` e inserir o seguinte div como primeiro filho, antes do `{/* Fundo com gradiente sutil */}` existente:

```tsx
{/* Foto de fundo sutil — apenas desktop */}
<div className="absolute inset-0 hidden md:block opacity-[0.05] pointer-events-none">
  <Image
    src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&q=60"
    alt=""
    fill
    unoptimized
    className="object-cover"
    aria-hidden="true"
  />
</div>
```

- [ ] **Step 2: Verificar tipos**

```bash
cd frontend && npm run type-check
```
Esperado: sem erros.

- [ ] **Step 3: Commit**

```bash
git add frontend/src/components/sections/Highlights.tsx
git commit -m "feat: add subtle background photo to Highlights section"
```

---

## Task 12: Atualizar app/page.tsx com PartnerMarquee

**Files:**
- Modify: `frontend/src/app/page.tsx`

- [ ] **Step 1: Substituir o conteúdo do arquivo**

```tsx
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { SITE_NAME, SITE_DESCRIPTION } from "@/lib/constants";

const Hero = dynamic(
  () => import("@/components/sections/Hero").then((m) => m.Hero),
  {
    ssr: false,
    loading: () => <div style={{ minHeight: "100vh" }} />,
  }
);

const PartnerMarquee = dynamic(
  () =>
    import("@/components/sections/PartnerMarquee").then(
      (m) => m.PartnerMarquee
    ),
  { ssr: false }
);

const Highlights = dynamic(
  () => import("@/components/sections/Highlights").then((m) => m.Highlights),
  { ssr: false }
);

export const metadata: Metadata = {
  title: `${SITE_NAME} — ${SITE_DESCRIPTION.slice(0, 60)}`,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <PartnerMarquee />
      <Highlights />
    </>
  );
}
```

- [ ] **Step 2: Verificar tipos**

```bash
cd frontend && npm run type-check
```
Esperado: sem erros.

- [ ] **Step 3: Commit**

```bash
git add frontend/src/app/page.tsx
git commit -m "feat: add PartnerMarquee to Home page between Hero and Highlights"
```

---

## Task 13: Atualizar cases/page.tsx com PageHeroImage e Testimonials

**Files:**
- Modify: `frontend/src/app/cases/page.tsx`

- [ ] **Step 1: Substituir o conteúdo do arquivo**

```tsx
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { PageHeroImage } from "@/components/common/PageHeroImage";

const CaseGrid = dynamic(
  () => import("@/components/sections/CaseGrid").then((m) => m.CaseGrid),
  { ssr: false }
);

const Testimonials = dynamic(
  () =>
    import("@/components/sections/Testimonials").then((m) => m.Testimonials),
  { ssr: false }
);

export const metadata: Metadata = {
  title: "Cases de Sucesso",
  description:
    "Conheça os projetos que transformamos em sucesso para nossos clientes.",
};

export default function CasesPage() {
  return (
    <>
      <PageHeroImage
        badge="Portfólio"
        title="Cases &"
        titleAccent="Parcerias"
        description="Cada case é uma prova de que tecnologia certa + parceria real = resultados extraordinários."
        imageUrl="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&q=80"
        imageAlt="Escritório moderno de tecnologia"
      />
      <CaseGrid />
      <Testimonials />
    </>
  );
}
```

- [ ] **Step 2: Verificar tipos**

```bash
cd frontend && npm run type-check
```
Esperado: sem erros.

- [ ] **Step 3: Commit**

```bash
git add frontend/src/app/cases/page.tsx
git commit -m "feat: update Cases page with PageHeroImage and Testimonials"
```

---

## Task 14: Atualizar quem-somos/page.tsx com PageHeroImage

**Files:**
- Modify: `frontend/src/app/quem-somos/page.tsx`

- [ ] **Step 1: Ler o arquivo atual para entender a estrutura**

Abrir `frontend/src/app/quem-somos/page.tsx` e identificar os imports e componentes renderizados.

- [ ] **Step 2: Adicionar PageHeroImage no topo da página**

Substituir o header atual (a `<section>` com glows e texto centralizado) por `<PageHeroImage>`. O resultado final do arquivo deve ser:

```tsx
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { PageHeroImage } from "@/components/common/PageHeroImage";

const MissionValues = dynamic(
  () =>
    import("@/components/sections/MissionValues").then((m) => m.MissionValues),
  { ssr: false }
);

const Team = dynamic(
  () => import("@/components/sections/Team").then((m) => m.Team),
  { ssr: false }
);

export const metadata: Metadata = {
  title: "Quem Somos",
  description:
    "Conheça a equipe e os valores que guiam a Nexus Tech.",
};

export default function QuemSomosPage() {
  return (
    <>
      <PageHeroImage
        badge="Nossa História"
        title="Quem"
        titleAccent="Somos"
        description="Um time apaixonado por tecnologia, comprometido em transformar ideias em soluções digitais excepcionais."
        imageUrl="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1400&q=80"
        imageAlt="Equipe Nexus Tech reunida"
      />
      <MissionValues />
      <Team />
    </>
  );
}
```

- [ ] **Step 3: Verificar tipos**

```bash
cd frontend && npm run type-check
```
Esperado: sem erros.

- [ ] **Step 4: Commit**

```bash
git add frontend/src/app/quem-somos/page.tsx
git commit -m "feat: update Quem Somos page with PageHeroImage"
```

---

## Task 15: Atualizar contato/page.tsx com PageHeroImage e split layout

**Files:**
- Modify: `frontend/src/app/contato/page.tsx`

- [ ] **Step 1: Ler o arquivo atual**

Abrir `frontend/src/app/contato/page.tsx` para verificar imports e estrutura dos componentes `ContactInfo` e `ContactForm`.

- [ ] **Step 2: Substituir com PageHeroImage + grid split**

```tsx
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { PageHeroImage } from "@/components/common/PageHeroImage";

const ContactForm = dynamic(
  () =>
    import("@/components/sections/ContactForm").then((m) => m.ContactForm),
  { ssr: false }
);

const ContactInfo = dynamic(
  () =>
    import("@/components/sections/ContactInfo").then((m) => m.ContactInfo),
  { ssr: false }
);

export const metadata: Metadata = {
  title: "Contato",
  description: "Entre em contato com a Nexus Tech.",
};

export default function ContatoPage() {
  return (
    <>
      <PageHeroImage
        badge="Contato"
        title="Vamos construir"
        titleAccent="algo juntos?"
        description="Conte-nos sobre seu projeto. Respondemos em até 24 horas."
        imageUrl="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1400&q=80"
        imageAlt="Escritório moderno à noite"
      />

      <section className="section-padding">
        <div className="container-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Coluna esquerda: informações de contato */}
            <ContactInfo />

            {/* Coluna direita: formulário */}
            <div className="lg:sticky lg:top-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 3: Verificar tipos**

```bash
cd frontend && npm run type-check
```
Esperado: sem erros.

- [ ] **Step 4: Commit**

```bash
git add frontend/src/app/contato/page.tsx
git commit -m "feat: update Contato page with PageHeroImage and split layout"
```

---

## Task 16: Verificação final — build completo

**Files:** todos os arquivos modificados

- [ ] **Step 1: Type-check completo**

```bash
cd frontend && npm run type-check
```
Esperado: 0 erros.

- [ ] **Step 2: Build de produção**

```bash
cd frontend && npm run build
```
Esperado: Build bem-sucedido sem erros. Warnings de `unoptimized` em imagens são esperados e aceitáveis.

- [ ] **Step 3: Verificação visual em dev (opcional mas recomendado)**

```bash
cd frontend && npm run dev
```

Abrir `http://localhost:3000` e verificar:
- [ ] Home: Hero split com foto e badges flutuantes visíveis em desktop
- [ ] Home: PartnerMarquee animando em duas linhas
- [ ] Home: Highlights com foto de fundo sutil
- [ ] Cases: PageHeroImage com foto de escritório
- [ ] Cases: CaseCards com imagem 16:9, categoria badge, resultado em destaque
- [ ] Cases: Testimonials com 3 cards e avatares
- [ ] Quem Somos: PageHeroImage com foto de equipe
- [ ] Quem Somos: MissionValues em layout alternado com imagens
- [ ] Quem Somos: Team com fotos reais
- [ ] Contato: PageHeroImage com foto noturna
- [ ] Contato: Layout split com ContactInfo à esquerda e ContactForm à direita

- [ ] **Step 4: Commit final**

```bash
git add -A
git commit -m "chore: final redesign verification complete"
```
