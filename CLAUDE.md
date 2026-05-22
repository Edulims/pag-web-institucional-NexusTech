# pag-web-institucional

## Visão Geral

Site institucional moderno com efeitos visuais avançados, construído para apresentações locais a clientes e recrutadores.

## Arquitetura

- **Frontend:** Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion + Three.js
- **Backend:** FastAPI (Python 3.12) + SQLAlchemy async + SQLite
- **Proxy:** nginx:alpine (headers de segurança + HTTPS local)
- **Orquestração:** Docker Compose v2

## Comandos

```bash
# Iniciar tudo (produção local)
make up

# Iniciar em modo dev (hot reload, sem nginx)
docker compose -f docker-compose.dev.yml up

# Rodar testes com cobertura
make test

# Scans de segurança (bandit + safety)
make security

# Aplicar migrações de banco
make migrate

# Ver logs
make logs

# Parar tudo
make down

# Rebuild completo
make build
```

## Páginas

| Rota           | Arquivo                              | Descrição               |
|----------------|--------------------------------------|-------------------------|
| `/`            | frontend/src/app/page.tsx            | Home — hero + highlights |
| `/quem-somos`  | frontend/src/app/quem-somos/page.tsx | Sobre — time, missão    |
| `/cases`       | frontend/src/app/cases/page.tsx      | Cases de sucesso        |
| `/contato`     | frontend/src/app/contato/page.tsx    | Formulário de contato   |

## API Endpoints

| Método | Path              | Descrição                  |
|--------|-------------------|----------------------------|
| GET    | /api/health       | Health check               |
| POST   | /api/contact      | Enviar formulário de contato |

## Variáveis de Ambiente

Copiar `.env.example` para `.env` e preencher os valores. **Nunca commitar `.env`.**

## Agentes IA

Três agentes especializados disponíveis em `.claude/agents/`:

- `skill-backend-python` — FastAPI, SQLAlchemy, Pydantic, testes
- `skill-frontend-design` — Next.js, Tailwind, animações, Three.js
- `skill-infraestrutura-seguranca` — Docker, nginx, segurança, CI/CD

## Convenções

- Python: `bandit` sem HIGH/MEDIUM, cobertura ≥ 80%
- TypeScript: strict mode, sem `any` sem justificativa
- Commits: `feat:`, `fix:`, `docs:`, `chore:`
- Nunca commitar segredos; rotacionar imediatamente se exposto

## Design System

- Background: `#0a0e1a` | Primary: `#3b82f6` | Accent: `#bf5af2`
- Tipografia: Plus Jakarta Sans / Inter
- Dark-first com suporte a light mode via next-themes
