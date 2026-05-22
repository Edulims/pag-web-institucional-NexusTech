# Skill: Infraestrutura & Segurança

## Domínio
Docker, Docker Compose, nginx, HTTPS local, headers de segurança, bandit, safety, pytest-cov, secrets management, rate limiting, CI/CD.

## Stack Completa

| Ferramenta | Uso |
|---|---|
| Docker + Docker Compose v2 | Containerização e orquestração |
| nginx:alpine | Reverse proxy, SSL termination, security headers |
| python:3.12-slim | Base image do backend |
| node:20-alpine | Base image do build frontend |
| openssl | Geração de certificados self-signed locais |
| bandit | SAST — análise estática de segurança Python |
| safety | Scan de vulnerabilidades em dependências pip |
| pytest + pytest-cov | Testes + cobertura (floor: 80%) |
| pytest-asyncio | Testes async FastAPI |

## Estrutura de Infraestrutura

```
pag-web-institucional/
├── docker-compose.yml          # produção local: backend + frontend + nginx
├── docker-compose.dev.yml      # dev: hot reload, sem nginx, portas expostas
├── Makefile                    # make up/down/build/test/security/migrate/cert
├── .env.example                # template de variáveis (nunca commitar .env)
├── backend/
│   ├── Dockerfile              # multi-stage: builder + runtime python:3.12-slim
│   └── .env.example
├── frontend/
│   └── Dockerfile              # multi-stage: node:20-alpine build + nginx:alpine serve
└── nginx/
    ├── nginx.conf              # worker, gzip, mime types
    ├── conf.d/default.conf     # SSL, security headers, proxy rules, rate limiting
    └── certs/                  # local.key + local.crt (gitignored)
```

## Dockerfile Backend (Multi-stage)

```dockerfile
FROM python:3.12-slim AS builder
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir --prefix=/install -r requirements.txt

FROM python:3.12-slim AS runtime
WORKDIR /app
COPY --from=builder /install /usr/local
COPY app/ ./app/
COPY alembic/ ./alembic/
COPY alembic.ini .
RUN mkdir -p /app/data && \
    groupadd --system appgroup && \
    useradd --system --gid appgroup appuser && \
    chown -R appuser:appgroup /app
USER appuser                          # NUNCA rodar como root
EXPOSE 8000
HEALTHCHECK --interval=30s --timeout=10s --retries=3 \
  CMD python -c "import urllib.request; urllib.request.urlopen('http://localhost:8000/api/health')"
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

## Docker Compose (Produção Local)

```yaml
services:
  backend:
    build: ./backend
    env_file: .env
    volumes:
      - backend_data:/app/data
    networks: [internal]
    healthcheck: ...

  frontend:
    build: ./frontend
    networks: [internal]
    depends_on:
      backend:
        condition: service_healthy

  nginx:
    image: nginx:alpine
    ports: ["80:80", "443:443"]      # ÚNICO serviço exposto ao host
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf:ro
      - ./nginx/conf.d:/etc/nginx/conf.d:ro
      - ./nginx/certs:/etc/nginx/certs:ro
    networks: [internal]

networks:
  internal:
    driver: bridge                   # isolamento de rede

volumes:
  backend_data:                      # persistência SQLite
```

## Security Headers nginx (OBRIGATÓRIOS)

```nginx
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' https://localhost; worker-src blob:;" always;
server_tokens off;
```

## nginx Rate Limiting

```nginx
limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
limit_req_zone $binary_remote_addr zone=general:10m rate=30r/s;

location /api/ {
    limit_req zone=api burst=20 nodelay;
    proxy_pass http://backend:8000;
}
```

## HTTPS Local (Self-Signed)

```bash
# Gerar certificado (via make cert)
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout nginx/certs/local.key \
  -out nginx/certs/local.crt \
  -subj "/C=BR/ST=SP/L=SaoPaulo/O=Institucional/CN=localhost"
```

Certs em `nginx/certs/` — SEMPRE no `.gitignore`.

## CORS FastAPI

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,  # do .env, NUNCA ["*"]
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "X-Request-ID"],
    max_age=600,
)
```

## Secrets Management

```
.env              # valores reais — NUNCA commitado
.env.example      # template com placeholders — commitado
.gitignore        # inclui: .env, *.key, *.crt, *.pem, nginx/certs/
```

`pydantic-settings` valida na startup — app recusa iniciar sem variáveis obrigatórias.

Formato correto para listas no `.env`:
```bash
ALLOWED_ORIGINS=["http://localhost:3000","https://localhost"]
```

## Ferramentas de Segurança

### bandit (SAST Python)
```bash
# Rodar no backend
cd backend && .venv/Scripts/bandit -r app/ -ll -f json -o bandit-report.json

# Meta: zero HIGH, zero MEDIUM em app/
# config em pyproject.toml → [tool.bandit]
```

### safety (Vulnerabilidades de Dependências)
```bash
cd backend && .venv/Scripts/safety check -r requirements.txt

# Rodar antes de qualquer atualização de dependência
# Versões PINADAS em requirements.txt (nunca ranges)
```

### pytest-cov (Cobertura)
```bash
cd backend && .venv/Scripts/pytest tests/ -v \
  --cov=app \
  --cov-report=term-missing \
  --cov-fail-under=80   # falha se < 80%
```

## Makefile (Comandos)

```makefile
make up           # docker compose up -d
make down         # docker compose down
make build        # rebuild completo --no-cache
make test         # pytest + cov
make bandit       # scan SAST
make safety       # scan dependências
make security     # bandit + safety juntos
make migrate      # alembic upgrade head
make cert         # gerar SSL self-signed
make logs         # docker compose logs -f
make dev          # docker compose -f docker-compose.dev.yml up
```

## Checklist de Segurança (Antes de Demo)

- [ ] `make security` → zero HIGH/MEDIUM bandit, sem vulnerabilidades críticas safety
- [ ] `make test` → cobertura ≥ 80%
- [ ] Verificar `.env` não está no git (`git status`)
- [ ] Headers no DevTools: X-Frame-Options, X-Content-Type-Options, HSTS presentes
- [ ] Certificado SSL sem erros no browser
- [ ] Containers rodando como usuário não-root
- [ ] Nenhum secret em código, comentário ou variável hardcoded

## Variáveis de Ambiente Obrigatórias

```bash
SECRET_KEY=<string aleatória 64+ chars>
DATABASE_URL=sqlite+aiosqlite:///./data/app.db
ALLOWED_ORIGINS=["http://localhost:3000","https://localhost"]
DEBUG=false
LOG_LEVEL=INFO
NEXT_PUBLIC_API_URL=https://localhost/api
```
