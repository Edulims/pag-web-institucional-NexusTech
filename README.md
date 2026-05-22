# Nexus Tech — Site Institucional

> Site institucional moderno com design editorial de alto impacto, animações avançadas e arquitetura full-stack containerizada. Desenvolvido como portfólio técnico e modelo de apresentação para clientes.

<br/>

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=flat&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-Python_3.12-009688?style=flat&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![Docker](https://img.shields.io/badge/Docker-Compose_v2-2496ED?style=flat&logo=docker&logoColor=white)](https://docker.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38BDF8?style=flat&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

---

## Visão Geral

O **Nexus Tech** é um site institucional full-stack desenvolvido com foco em três pilares:

- **Design de alto impacto** — Hero editorial com foto dramática, tipografia uppercase com neon glow, metric cards glassmorphism flutuantes
- **Engenharia frontend avançada** — Framer Motion, Three.js, GSAP scroll-driven, smooth scroll com Lenis, animações de contagem com `IntersectionObserver`
- **Infraestrutura robusta** — Docker Compose, nginx com headers de segurança, FastAPI async, testes com cobertura ≥ 80%, scans de segurança automatizados

---

## Páginas & Features

| Rota | Conteúdo | Destaques visuais |
|---|---|---|
| `/` | Home — Hero + Stack + Stats | Layout split, metric cards neon, grid de tecnologias + certificações |
| `/cases` | Portfólio editorial | Cards 16:9 com resultado em destaque neon, filtros animados, testimonials |
| `/quem-somos` | Sobre — Missão, Equipe | Layout alternado texto/imagem por valor, fotos de equipe, tilt 3D nos cards |
| `/contato` | Formulário integrado | Split layout, formulário com validação Zod, backend FastAPI |

---

## Stack Técnica

### Frontend

| Tecnologia | Versão | Uso |
|---|---|---|
| **Next.js** | 14.2.5 | Framework React — App Router, static export |
| **TypeScript** | 5.5.x | Strict mode — zero `any` |
| **Tailwind CSS** | 3.4.x | Design system + utilitários neon (`text-glow-*`, `shadow-neon-*`) |
| **Framer Motion** | 11.x | Animações declarativas, `AnimatePresence`, `whileInView` |
| **Three.js** / R3F | 0.166.x | Canvas 3D com partículas |
| **GSAP** | 3.12.x | Animações scroll-driven |
| **Lenis** | 1.1.x | Smooth scroll |
| **next-themes** | 0.3.x | Dark / Light mode |
| **shadcn/ui** | — | Componentes acessíveis (Radix UI) |
| **react-hook-form + Zod** | 7.x / 3.x | Formulários com validação tipada |
| **Lucide React** | 0.395.x | Ícones |

### Backend

| Tecnologia | Versão | Uso |
|---|---|---|
| **FastAPI** | 0.111.x | API REST assíncrona |
| **Python** | 3.12 | Runtime |
| **SQLAlchemy** | 2.x async | ORM assíncrono |
| **SQLite** | — | Banco de dados local |
| **Alembic** | 1.13.x | Migrações de schema |
| **Pydantic v2** | 2.x | Validação e serialização |

### Infraestrutura

| Tecnologia | Uso |
|---|---|
| **Docker + Compose v2** | Orquestração multi-serviço |
| **nginx:alpine** | Proxy reverso + headers de segurança + HTTPS local |
| **bandit** | Análise estática de segurança Python |
| **safety** | Scan de vulnerabilidades em dependências |
| **pytest-cov** | Cobertura de testes ≥ 80% |

---

## Arquitetura

```
pag-web-institucional/
├── frontend/                    # Next.js 14 — output: static export
│   └── src/
│       ├── app/                 # App Router (/, /cases, /quem-somos, /contato)
│       ├── components/
│       │   ├── sections/        # Hero, CaseCard, Testimonials, Team, MissionValues...
│       │   ├── common/          # AnimatedSection, PageHeroImage, PartnerMarquee...
│       │   └── ui/              # shadcn: Button, Card, Input, Textarea...
│       ├── lib/                 # constants.ts (dados do site), utils, api, validations
│       └── types/               # Interfaces TypeScript compartilhadas
├── backend/                     # FastAPI
│   └── app/
│       ├── routers/             # contact.py, health.py
│       ├── models/              # SQLAlchemy ORM
│       ├── schemas/             # Pydantic v2 validators
│       └── services/            # Lógica de negócio
├── nginx/                       # Proxy reverso com headers CSP, HSTS, X-Frame
├── docker-compose.yml           # Produção local (frontend + backend + nginx)
└── docker-compose.dev.yml       # Dev com hot reload (sem nginx)
```

### API Endpoints

| Método | Path | Descrição |
|---|---|---|
| `GET` | `/api/health` | Health check |
| `POST` | `/api/contact` | Envio de formulário de contato |

---

## Como Executar

### Pré-requisitos
- [Docker Desktop](https://docs.docker.com/get-docker/) instalado e rodando
- `make` disponível (nativo no Linux/Mac — no Windows use Git Bash ou WSL)

### Produção local (recomendado)

```bash
# Clone o repositório
git clone https://github.com/Edulims/pag-web-institucional-NexusTech.git
cd pag-web-institucional-NexusTech

# Copie as variáveis de ambiente
cp .env.example .env

# Suba todos os serviços
make up
```

Acesse `http://localhost`.

### Desenvolvimento com hot reload

```bash
docker compose -f docker-compose.dev.yml up
# Frontend → http://localhost:3000
# Backend  → http://localhost:8000
# API docs → http://localhost:8000/docs
```

### Sem Docker

```bash
# Frontend
cd frontend && npm install && npm run dev

# Backend (novo terminal)
cd backend && pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Comandos Make

```bash
make up        # Iniciar produção local
make down      # Parar todos os containers
make build     # Rebuild completo
make test      # Testes com cobertura ≥ 80%
make security  # bandit + safety scan
make migrate   # Aplicar migrações Alembic
make logs      # Ver logs dos containers
```

---

## Design System

```css
Background:  #0a0e1a  /* Navy profundo          */
Primary:     #3b82f6  /* Electric blue           */
Accent:      #bf5af2  /* Violeta                 */
Foreground:  #f0f4f8  /* Branco suave            */
```

**Efeitos neon** aplicados cirurgicamente:

```css
.text-glow-primary  /* Halo azul em palavras-chave do Hero e stats */
.text-glow-accent   /* Halo violeta nos sufixos dos contadores      */
.shadow-neon-green  /* ISO 27001 badge                              */
.shadow-neon-yellow /* AWS Partner badge                            */
.shadow-neon-primary/* Resultado nos CaseCards + LGPD badge         */
```

---

## Qualidade & Segurança

```bash
# Type check TypeScript
cd frontend && npm run type-check   # → 0 erros

# Testes backend com cobertura
make test                           # → ≥ 80% coverage

# Segurança
make security
# → bandit: 0 findings HIGH/MEDIUM
# → safety: 0 vulnerabilidades conhecidas
```

**Convenções de commit:**
```
feat:   nova funcionalidade
fix:    correção de bug
docs:   documentação
chore:  tarefas de manutenção
```

---

## Autor

**Eduardo Lima**  
Profissional de TI com expertise em cibersegurança, infraestrutura, cloud e desenvolvimento full-stack. Certificado Microsoft Azure (AZ-900, SC-900). Curitiba, PR — Brasil.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Eduardo_Lima-0077B5?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/eduardolimapublic/)

---

## Licença

Este projeto foi desenvolvido para fins de portfólio e apresentação técnica. Todos os direitos reservados.
