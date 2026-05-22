---
name: project-context
description: Context about the pag-web-institucional project — purpose, tech stack, architecture decisions
metadata:
  type: project
---

Site institucional moderno para apresentações a clientes e recrutadores, rodando localmente.

**Why:** O usuário quer uma vitrine profissional para demonstrar capacidade técnica e apresentar a empresa/portfolio de forma impressionante.

**How to apply:** Priorizar qualidade visual e demonstração de boas práticas (segurança, testes, Docker) sobre funcionalidades complexas. O site deve "impressionar" tanto pelo design quanto pela arquitetura técnica.

## Stack Escolhida

- **Frontend:** Next.js 14 App Router + TypeScript + Tailwind CSS + Framer Motion + React Three Fiber (GSAP, Lenis, shadcn/ui)
- **Backend:** FastAPI (Python 3.12) + SQLAlchemy async + SQLite + Alembic + slowapi
- **Infra:** Docker Compose v2 + nginx:alpine (SSL self-signed) + bandit + safety + pytest-cov

## Páginas

1. **Home** (`/`) — Hero com partículas 3D, seção de highlights/stats animados
2. **Quem Somos** (`/quem-somos`) — Time, missão, visão, valores
3. **Cases** (`/cases`) — Cases de sucesso e parcerias com grid animado
4. **Contato** (`/contato`) — Formulário validado com envio para API

## Design Visual

- Dark-first: background `#0a0e1a`, primary `#3b82f6` (electric blue), accent `#bf5af2` (violet)
- Efeitos: partículas Three.js no hero, scroll-reveal com Framer Motion/GSAP, tilt 3D em cards

## Segurança (mesmo local)

CORS estrito, rate limiting slowapi, headers nginx (CSP, HSTS, X-Frame-Options), Docker não-root, bandit zero HIGH/MEDIUM, safety scan, pytest ≥ 80% cobertura.

## Agentes IA Criados

- `skill-backend-python` — domínio: `backend/`
- `skill-frontend-design` — domínio: `frontend/`
- `skill-infraestrutura-seguranca` — domínio: Docker, nginx, segurança
