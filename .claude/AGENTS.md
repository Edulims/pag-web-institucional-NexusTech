# Sistema de Agentes — pag-web-institucional

## Estrutura

```
.claude/
├── agents/
│   ├── fullstack.md                  ← Agente principal (invoque com @fullstack)
│   └── CLAUDE.md                     ← Este arquivo
├── skills/
│   ├── backend-python/
│   │   └── skill.md                  ← Referência técnica: FastAPI, SQLAlchemy, pytest
│   ├── frontend-design/
│   │   └── skill.md                  ← Referência técnica: Next.js, Framer Motion, Three.js
│   └── infraestrutura-seguranca/
│       └── skill.md                  ← Referência técnica: Docker, nginx, segurança
└── memory/
    ├── MEMORY.md                     ← Índice de memórias
    ├── project-context.md            ← Contexto e objetivos do projeto
    └── design-decisions.md           ← Decisões de arquitetura e por quê
```

## Como Usar

### Invocar o agente principal
```
@fullstack <sua tarefa>
```

O agente `fullstack` é o ponto de entrada único. Ele:
- Analisa a tarefa e identifica o domínio (backend / frontend / infra)
- Lê as skills especializadas quando precisar de contexto técnico profundo
- Executa a implementação diretamente com seus tools (Read, Write, Edit, Bash, Glob, Grep)
- Coordena tarefas cross-cutting em sequência

### Exemplos de tarefas

| Tarefa | Domínio | Skill consultada |
|--------|---------|-----------------|
| "adicione endpoint de newsletter" | Backend | `backend-python/skill.md` |
| "crie seção de depoimentos na home" | Frontend | `frontend-design/skill.md` |
| "adicione serviço PostgreSQL no compose" | Infra | `infraestrutura-seguranca/skill.md` |
| "personalize nome e time da empresa" | Frontend | direto (`lib/constants.ts`) |
| "rode scan de segurança" | Infra | direto (`bandit` + `safety`) |
| "feature completa de newsletter" | Cross-cutting | backend → frontend em sequência |

## Agente: fullstack

**Arquivo:** `.claude/agents/fullstack.md`  
**Invocação:** `@fullstack`  
**Model:** claude-sonnet-4-6  
**Tools:** Read, Write, Edit, Bash, Glob, Grep, Agent

**Capacidades:**
- Backend Python: FastAPI, SQLAlchemy async, Pydantic v2, Alembic, slowapi, pytest
- Frontend: Next.js 14 App Router, TypeScript, Tailwind, Framer Motion, Three.js, GSAP, shadcn/ui
- Infra/Segurança: Docker multi-stage, nginx, HTTPS, bandit, safety, secrets management

## Skills

As skills são **arquivos de referência técnica** — não são agentes separados invocáveis.
O agente `fullstack` as lê com o tool `Read` quando precisa de contexto aprofundado antes de implementar.

### `backend-python/skill.md`
Stack completa, padrões de código (models, schemas, routers, services, tests), regras de arquitetura, comandos dev.

### `frontend-design/skill.md`
Stack completa, estrutura de pastas, design system (cores, tipografia, animações), padrões de componentes, personalização.

### `infraestrutura-seguranca/skill.md`
Dockerfiles multi-stage, docker-compose, nginx (headers, SSL, rate limiting), checklist de segurança, comandos make.

## Projeto

**Site:** Institucional Nexus Tech  
**Stack:** Next.js 14 + FastAPI + SQLite + Docker + nginx  
**Rodando localmente em:**
- Frontend → http://localhost:3000
- Backend → http://127.0.0.1:8000/api
- Swagger → http://127.0.0.1:8000/api/docs

**Para iniciar os servidores:**
```bash
# Backend
cd backend && .venv/Scripts/uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload

# Frontend
cd frontend && npm run dev
```
