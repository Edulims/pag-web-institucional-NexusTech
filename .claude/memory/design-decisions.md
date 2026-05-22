---
name: design-decisions
description: Architecture and technology decisions made for the project, with rationale
metadata:
  type: project
---

Decisões de arquitetura tomadas para o projeto pag-web-institucional.

**Why:** Documentar o raciocínio por trás das escolhas para evitar regressões ou substituições desnecessárias.

**How to apply:** Antes de sugerir trocar uma tecnologia, verificar se a decisão já foi tomada aqui e respeitar a rationale.

## Decisões

| Decisão | Escolha | Razão |
|---------|---------|-------|
| Framework frontend | Next.js 14 App Router | Melhor ecossistema React para animações; static export para serving local |
| Framework backend | FastAPI | Async nativo, OpenAPI automático (impressiona em demos), Pydantic v2 |
| Banco de dados | SQLite + SQLAlchemy async | Zero-config local, trivialmente upgradeável para PostgreSQL |
| CSS | Tailwind + CSS variables | Design tokens + utility classes = iteração rápida |
| Animações primárias | Framer Motion | React-native, declarativo, ideal para transições de página/componente |
| Animações scroll | GSAP ScrollTrigger | Padrão da indústria para scroll-driven com timeline |
| Efeitos 3D | React Three Fiber | Wrapper Three.js mais ergonômico para React |
| Componentes base | shadcn/ui | Código próprio (não black-box), acessível (Radix), Tailwind-compatível |
| Smooth scroll | Lenis | Leve, funciona com ScrollTrigger |
| Proxy reverso | nginx:alpine | Serving de static files + proxy API + headers de segurança |
| Segredos | pydantic-settings + .env | Validado na startup, nunca commitado |
| SAST | bandit | Python-native, integra em CI |
| Scan dependências | safety | pip-native, direto ao ponto |
| Cobertura de testes | pytest-cov | Standard Python, `--cov-fail-under` enforça o floor |

## Variáveis de Ambiente

Documentadas em `.env.example`. Nunca hardcodar segredos. App recusa iniciar sem variáveis obrigatórias.

## Estrutura de Pastas

Ver `CLAUDE.md` para estrutura completa. Lógica de negócio sempre em `services/`, nunca nos routers.
