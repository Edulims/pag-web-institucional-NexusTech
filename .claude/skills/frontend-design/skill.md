# Skill: Frontend & Design

## Domínio
Tudo dentro de `frontend/` — páginas Next.js, componentes React, animações, estilos Tailwind, design system, acessibilidade, performance.

## Stack Completa

| Biblioteca | Versão | Uso |
|---|---|---|
| next | 14.2.5 | Framework React (App Router) |
| react + react-dom | 18.3.x | Biblioteca UI |
| typescript | 5.5.x | Tipagem estática strict |
| tailwindcss | 3.4.x | CSS utility-first |
| framer-motion | 11.x | Animações React declarativas |
| @react-three/fiber | 8.x | Three.js para React |
| @react-three/drei | 9.x | Helpers Three.js |
| three | 0.166.x | 3D engine |
| gsap + @gsap/react | 3.12.x | Animações scroll-driven |
| lenis | 1.1.x | Smooth scroll |
| react-hook-form | 7.x | Formulários performáticos |
| zod | 3.x | Validação de schemas |
| @hookform/resolvers | 3.x | Integração zod + RHF |
| next-themes | 0.3.x | Dark/light mode |
| lucide-react | 0.395.x | Ícones |
| shadcn/ui (Radix UI) | — | Componentes acessíveis |
| clsx + tailwind-merge | — | Utility cn() |

## Estrutura de Pastas

```
frontend/src/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # root: fonts, ThemeProvider, SmoothScroll, PageTransition
│   ├── page.tsx                  # Home: Hero + Highlights
│   ├── globals.css               # CSS variables (design tokens) + Tailwind
│   ├── not-found.tsx             # 404
│   ├── quem-somos/page.tsx       # Sobre: MissionValues + Team
│   ├── cases/page.tsx            # Cases: CaseGrid
│   └── contato/page.tsx          # Contato: ContactInfo + ContactForm
├── components/
│   ├── ui/                       # shadcn: Button, Card, Input, Textarea, Badge, Label
│   ├── layout/                   # Header, Footer, PageTransition
│   ├── common/                   # AnimatedSection, ParticleCanvas, SmoothScroll, ThemeToggle, GradientText
│   └── sections/                 # Hero, Highlights, Team, MissionValues, CaseCard, CaseGrid, ContactForm, ContactInfo
├── hooks/
│   ├── useCountUp.ts             # contador animado com IntersectionObserver
│   ├── useContactForm.ts         # form state + submit para /api/contact
│   └── (useScrollAnimation.ts)  # hook GSAP ScrollTrigger
├── lib/
│   ├── utils.ts                  # cn() helper
│   ├── constants.ts              # SITE_NAME, TEAM, CASES, STATS, CONTACT_INFO
│   ├── api.ts                    # fetch wrapper → /api/*
│   └── validations.ts            # zod schemas (contactSchema)
└── types/index.ts                # interfaces TypeScript compartilhadas
```

## Design System

### Paleta de Cores (CSS Variables em globals.css)
```css
/* Dark (default) */
--background: 222 47% 7%;      /* #0a0e1a navy profundo */
--foreground: 210 40% 96%;     /* #f0f4f8 branco suave */
--card: 222 47% 11%;           /* #111827 */
--primary: 217 91% 60%;        /* #3b82f6 electric blue */
--accent: 280 100% 70%;        /* #bf5af2 violeta */
--border: 215 28% 16%;
--muted-foreground: 215 20% 65%;
```

### Tipografia
- Fonte: `Plus_Jakarta_Sans` via `next/font/google`, variable `--font-jakarta`
- H1: `clamp(3rem, 8vw, 6rem)` weight 700-800
- Body: 16px / 1.7 line-height
- `gradient-text` class: shimmer animation com gradiente white→primary→accent

### Componentes Base
- `AnimatedSection` → `motion.div` com `whileInView`, `initial={{ opacity:0, y:50 }}`
- `GradientText` → aplica a classe `.gradient-text`
- `ParticleCanvas` → Three.js com 2000 partículas, dynamic import `ssr: false`
- `SmoothScroll` → provider Lenis
- `PageTransition` → AnimatePresence mode="wait", slide horizontal 0.3s

## Efeitos Visuais

### Hero
```tsx
// ParticleCanvas: 2000 partículas, cor primary + accent, AdditiveBlending
// Mouse parallax: rotateX/Y ±10° via useFrame
// Headline: stagger por palavra, motion.span y:40→0 delay 0.08s por palavra
// CTA: whileHover={{ scale: 1.05 }}, box-shadow glow
```

### Cards com Tilt 3D
```tsx
const handleMouseMove = (e) => {
  const rect = cardRef.current.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  cardRef.current.style.transform =
    `perspective(1000px) rotateX(${-y*12}deg) rotateY(${x*12}deg) scale(1.02)`;
};
```

### Contadores Animados (useCountUp)
```ts
// IntersectionObserver dispara requestAnimationFrame
// easeOutExpo para curva natural
// anima de 0 ao valor target em 1500ms
```

## Regras Obrigatórias

1. `'use client'` APENAS para componentes com interatividade, hooks ou browser APIs
2. Server Components por padrão (sem `'use client'`) para conteúdo estático
3. Three.js SEMPRE via `next/dynamic(() => import(...), { ssr: false })`
4. Imagens via `next/image` com `unoptimized` (static export)
5. TypeScript strict — ZERO `any` sem justificativa em comentário
6. Todos os elementos interativos com `aria-label`
7. `cn()` de `@/lib/utils` para classes condicionais (nunca concatenação manual)
8. Dados do site em `lib/constants.ts` — nunca hardcoded nos componentes

## Personalização do Site

Para alterar conteúdo edite `frontend/src/lib/constants.ts`:
```ts
SITE_NAME        → nome da empresa
SITE_TAGLINE     → tagline do hero
SITE_DESCRIPTION → descrição meta
STATS[]          → números da seção highlights
TEAM[]           → cards do time
VALUES[]         → valores da empresa
CASES[]          → cases de sucesso
CONTACT_INFO     → email, telefone, endereço, redes
```

## Comandos Dev

```bash
cd frontend

# Dev server (hot reload)
npm run dev           # http://localhost:3000

# Type check
npm run type-check

# Build estático (para Docker/nginx)
npm run build         # gera /out/

# Lint
npm run lint
```

## Padrões de Performance

- `React.memo` em componentes pesados com props estáveis
- Three.js: `dispose()` de geometrias e materials no `useEffect` cleanup
- GSAP: apenas `transform` e `opacity` (evita layout thrash)
- Lazy loading de seções pesadas com `next/dynamic`
