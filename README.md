# pag-web-institucional

Site institucional moderno com efeitos visuais avançados, construído para apresentações locais a clientes e recrutadores.

## Tecnologias

| Camada | Stack |
|--------|-------|
| Frontend | Next.js 14 · TypeScript · Tailwind CSS · Framer Motion · Three.js · GSAP |
| Backend | FastAPI · Python 3.12 · SQLAlchemy async · SQLite · Alembic |
| Infra | Docker Compose · nginx · SSL self-signed |
| Segurança | bandit · safety · pytest-cov · CORS · Rate limiting |

## Início Rápido

### Pré-requisitos

- Docker Desktop instalado e rodando
- `make` disponível (Git Bash ou WSL no Windows)
- `openssl` disponível

### Setup em 3 passos

```bash
# 1. Copiar variáveis de ambiente
cp .env.example .env

# 2. Gerar certificado SSL local
make cert

# 3. Subir tudo
make up
```

Acesse `https://localhost` (aceite o certificado self-signed no browser).

### Modo desenvolvimento (hot reload)

```bash
docker compose -f docker-compose.dev.yml up
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000/api
- API docs: http://localhost:8000/api/docs (apenas em DEBUG=true)

## Páginas

| Rota | Descrição |
|------|-----------|
| `/` | Home com hero 3D e stats animados |
| `/quem-somos` | Sobre — time, missão, valores |
| `/cases` | Cases de sucesso com filtros |
| `/contato` | Formulário de contato |

## Comandos

```bash
make up           # Subir todos os containers
make down         # Parar containers
make build        # Rebuild completo
make test         # Testes + cobertura (≥80%)
make security     # bandit + safety scan
make migrate      # Aplicar migrações Alembic
make logs         # Ver logs em tempo real
make cert         # Gerar certificado SSL local
```

## Estrutura

```
├── backend/        # FastAPI Python
├── frontend/       # Next.js TypeScript
├── nginx/          # Reverse proxy config
├── .claude/        # Agentes IA + memória
├── CLAUDE.md       # Documentação para Claude Code
├── Makefile        # Comandos de conveniência
└── docker-compose.yml
```

## Agentes IA

Três agentes especializados em `.claude/agents/`:

- **skill-backend-python** — FastAPI, SQLAlchemy, testes, bandit
- **skill-frontend-design** — Next.js, animações, Three.js, shadcn/ui
- **skill-infraestrutura-seguranca** — Docker, nginx, segurança, CI/CD

Invoque via Claude Code: `use skill-backend-python to add a new endpoint`.
