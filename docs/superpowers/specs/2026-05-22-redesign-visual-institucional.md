# Redesign Visual Institucional — Nexus Tech

**Data:** 2026-05-22  
**Abordagem:** Enhancement sobre estrutura atual (B)  
**Escopo:** Todas as páginas (Home, Cases, Quem Somos, Contato)

---

## Objetivo

Redesign visual completo do site institucional para apresentações a clientes e recrutadores. Inspiração híbrida: **Tactical AI** (foto dramática, tipografia uppercase enorme, badges flutuantes) + **Vortek VR** (layout editorial, mix dark/light, produtos vazando no texto, marquee de logos).

Imagens: Unsplash direto via URL (sem download de arquivos).

---

## Arquitetura

Mantém a estrutura existente:
- App Router Next.js 14
- Componentes em `frontend/src/components/sections/`
- Dados em `frontend/src/lib/constants.ts`
- Animações via Framer Motion (já instalado)

Componentes novos a criar:
- `PartnerMarquee` — faixa infinita de logos
- `Testimonials` — seção de depoimentos
- `PageHeroImage` — header de página com foto real de fundo

Componentes a reescrever:
- `Hero` — layout split com foto, badges flutuantes, tipografia uppercase
- `CaseCard` — layout editorial com imagem grande e resultado destacado
- `MissionValues` — layout 2 colunas alternadas com imagem

---

## Página Home (`/`)

### Hero (reescrita completa)

**Layout:** Split em desktop (texto esquerda, foto direita). Full-width em mobile (foto como background com overlay).

**Tipografia:**
- `NEXUS TECH` — uppercase, weight 800, `clamp(1rem, 3vw, 1.5rem)`, cor `text-primary`, letra-spacing largo
- Tagline principal — uppercase, weight 800, `clamp(3.5rem, 9vw, 7rem)`, `text-foreground`, leading-none, 3 linhas quebrando naturalmente
- Descrição — `text-muted-foreground`, max-w-md, 2-3 linhas

**Foto:**
- URL: `https://images.unsplash.com/photo-1607705703571-c5a8695f18f6?w=800&q=80` (desenvolvedor, iluminação azul)
- Container: `rounded-2xl`, border `border-primary/30`, box-shadow com glow azul (`shadow-[0_0_60px_hsl(217_91%_60%_/_0.25)]`)
- Leve rotação: `rotate-3` no container
- `next/image` com `unoptimized`, `fill` ou dimensões fixas

**Badges flutuantes** (absolutos em volta da foto):
- 6 badges: `Next.js`, `FastAPI`, `Python`, `AWS`, `ISO 27001`, `Docker`
- `motion.div` com `animate={{ y: [0, -6, 0] }}`, `transition={{ repeat: Infinity, duration: 3, delay: i * 0.5 }}`
- Posições absolutas: top-left, top-right, middle-left, middle-right, bottom-left, bottom-right em relação ao container da foto
- Estilo: `px-3 py-1 rounded-full border border-primary/40 bg-card/80 text-xs font-medium backdrop-blur-sm`

**Stats mini** (abaixo dos CTAs):
- Inline: `8+ anos · 150+ projetos · 98% satisfação`
- Separados por `·`, texto `text-muted-foreground text-sm`

**CTAs:**
- Primário: `[VER CASES →]` — `variant="glow"`
- Secundário: `[FALE CONOSCO]` — `variant="outline"`

**Animações de entrada:**
- Texto: `initial={{ opacity: 0, x: -40 }}` → `animate={{ opacity: 1, x: 0 }}`, stagger por elemento
- Foto: `initial={{ opacity: 0, x: 40 }}` → `animate={{ opacity: 1, x: 0 }}`, delay 0.3s
- Badges: entram após a foto, cada um com delay incremental

### PartnerMarquee (novo componente)

**Posição:** Logo abaixo do Hero, antes do Highlights.

**Layout:**
- 2 linhas horizontais com `overflow: hidden`
- Linha 1 (esquerda → direita): AWS, Google Cloud, Azure, Stripe, Databricks, Docker
- Linha 2 (direita → esquerda): PostgreSQL, Redis, Next.js, FastAPI, Python, TypeScript
- Pure CSS `@keyframes marquee` e `marquee-reverse`
- Velocidade: `animation-duration: 20s` e `25s`

**Visual:**
- Fundo: `bg-card/40 border-y border-border`
- Cada item: texto com `text-muted-foreground hover:text-foreground transition-colors`, peso medium
- Separador entre items: `·` ou `◆`
- `mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent)` para fade nas bordas

**Dados:** usar `PARTNERS` já em `constants.ts` + adicionar tech stack como segunda linha (novo array `TECH_MARQUEE`).

### Highlights (upgrade visual)

Mantém estrutura atual dos `StatCard`. Mudanças:
- Background da seção: adicionar foto Unsplash como background com opacity 5% (`object-fit: cover`, `absolute inset-0`)
- URL foto: `https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&q=60`
- Números ainda maiores: `text-6xl md:text-7xl`

---

## Página Cases (`/cases`)

### Header com imagem real (componente `PageHeroImage`)

Componente reutilizável para headers de página com foto:

```tsx
// Props: title, subtitle, description, imageUrl, badge?
// Layout: foto full-width como fundo, overlay escuro, texto centrado
```

**Foto Cases:** `https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&q=80` (escritório moderno)

**Mobile:** em viewport < md, a foto de fundo do Highlights e o background foto do Highlights ficam ocultos (`hidden md:block`) para não pesar a performance mobile.

**Overlay:** `bg-gradient-to-b from-background/70 via-background/50 to-background`

### CaseCard (reescrita completa)

**Novo layout:**
```
[IMAGEM 16:9 — Unsplash específica por categoria]
[badge categoria — top-left sobre a imagem]
─────────────────────────────────
Título do Case (text-xl font-bold)
Cliente: Nome (text-sm text-muted-foreground)

Descrição em 2 linhas (line-clamp-2)

┌────────────────────────────────┐
│  ↑ RESULTADO EM DESTAQUE       │  ← bg gradient accent/primary
│  "340% aumento em pedidos"     │
└────────────────────────────────┘

[tag1] [tag2] [tag3]
```

**Imagens Unsplash por categoria:**
- `E-commerce`: `https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80`
- `Mobile & Web`: `https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80`
- `Fintech`: `https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=80`
- `HealthTech`: `https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80`
- `IoT`: `https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80`
- `EdTech`: `https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80`

**Hover:** `scale(1.02)`, borda `border-primary/60`, sombra `shadow-primary/10`

**Resultado destacado:** Card interno com `bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30`, texto `font-bold text-foreground`

### Testimonials (novo componente, ao final da página)

**Dados:** Novo array `TESTIMONIALS` em `constants.ts`:
```ts
[
  { quote: "A Nexus entregou uma plataforma que triplicou nossos pedidos online.", author: "João Silva", role: "CEO", company: "Distribuidora Nacional", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80", result: "340% pedidos" },
  { quote: "Reduzimos 28% nos custos de combustível em 90 dias com a plataforma.", author: "Maria Torres", role: "CTO", company: "TransLog Brasil", avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=100&q=80", result: "28% redução" },
  { quote: "Certificamos ISO 27001 em tempo recorde. Parceria que recomendo.", author: "Pedro Alves", role: "CTO", company: "FinanceiroX", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80", result: "ISO 27001" },
]
```

**Layout:** Grid 3 colunas (1 mobile, 2 tablet, 3 desktop)

**Card:**
- Fundo `bg-card border border-border/60`
- Quote em itálico grande (`text-lg italic`)
- Linha divisória sutil
- Avatar circular + nome + role + empresa
- Badge de resultado no canto superior direito (`bg-primary/20 text-primary text-xs`)
- Hover: borda `border-accent/40`

---

## Página Quem Somos (`/quem-somos`)

### Header
Usar componente `PageHeroImage`.
**Foto:** `https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1400&q=80` (equipe reunida)

### MissionValues (reescrita para layout alternado)

**Layout split 2 colunas** que alterna `image | text` e `text | image` para cada valor:

```
[MISSÃO]
texto longo        |  [foto: pessoa codando]

[INOVAÇÃO]
[foto: tecnologia] |  texto do valor

[SEGURANÇA]
texto do valor     |  [foto: segurança/cadeado tech]
```

**Fotos por seção:**
- Missão: `https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=700&q=80`
- Inovação: `https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=700&q=80`
- Segurança: `https://images.unsplash.com/photo-1563986768609-322da13575f3?w=700&q=80`

**Animação:** cada bloco entra com `whileInView`, foto e texto em direções opostas

### Team

- Foto de cada membro via Unsplash (avatares profissionais) até ter fotos reais
- Card: foto grande `aspect-square object-cover rounded-2xl`, nome, role, bio abaixo
- Hover: foto com leve scale, overlay com link LinkedIn

**Fotos placeholder:**
- Eduardo: `https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80`
- Ana: `https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80`
- Carlos: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80`
- Lucia: `https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80`

---

## Página Contato (`/contato`)

### Header
Usar componente `PageHeroImage`.
**Foto:** `https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1400&q=80` (escritório noturno)

### Layout split

**Desktop:** 2 colunas — esquerda (info + foto), direita (formulário)

**Coluna esquerda:**
- Foto `https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&q=80` com overlay e texto sobre ela
- Abaixo da foto: itens de contato com ícones (Email, Telefone, Endereço, WhatsApp)
- Links de redes sociais (LinkedIn, GitHub, Instagram)

**Coluna direita:**
- Formulário atual mantido sem alterações funcionais
- Título "Vamos construir algo juntos?"
- Subtítulo curto

---

## Novos dados em `constants.ts`

```ts
// Adicionar:
export const TESTIMONIALS = [ /* 3 depoimentos conforme acima */ ]
export const TECH_MARQUEE = ["Next.js", "TypeScript", "React", "Python", "FastAPI", "PostgreSQL", "Redis", "Docker"]
```

O campo `image` dos `CASES` passará a usar as URLs Unsplash definidas acima (atualizar `constants.ts`).
Os campos `avatar` do `TEAM` passarão a usar URLs Unsplash.

---

## Componentes a criar/modificar

| Arquivo | Ação |
|---|---|
| `components/sections/Hero.tsx` | Reescrever — split layout, foto, badges flutuantes |
| `components/sections/CaseCard.tsx` | Reescrever — layout editorial com imagem e resultado |
| `components/sections/MissionValues.tsx` | Reescrever — layout alternado com imagens |
| `components/sections/PartnerMarquee.tsx` | Criar — marquee CSS infinito |
| `components/sections/Testimonials.tsx` | Criar — grid de depoimentos |
| `components/common/PageHeroImage.tsx` | Criar — header reutilizável com foto |
| `app/page.tsx` | Adicionar `PartnerMarquee` entre Hero e Highlights |
| `app/cases/page.tsx` | Usar `PageHeroImage` + adicionar `Testimonials` |
| `app/quem-somos/page.tsx` | Usar `PageHeroImage` |
| `app/contato/page.tsx` | Usar `PageHeroImage` + split layout |
| `lib/constants.ts` | Adicionar `TESTIMONIALS`, `TECH_MARQUEE`, atualizar `image` dos CASES e `avatar` do TEAM |
| `app/globals.css` | Adicionar `@keyframes marquee` e `marquee-reverse` |

---

## Constraints

- `next/image` com `unoptimized` para todas as imagens Unsplash (static export)
- Todos os `next/dynamic` com `ssr: false` para componentes com hooks/motion
- TypeScript strict — zero `any`
- Acessibilidade: `alt` descritivo em todas as imagens, `aria-label` nos badges
