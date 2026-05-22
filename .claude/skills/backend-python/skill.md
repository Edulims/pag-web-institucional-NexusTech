# Skill: Backend Python

## Domínio
Tudo dentro de `backend/` — endpoints FastAPI, modelos SQLAlchemy, schemas Pydantic, services, migrações Alembic, middleware, testes pytest.

## Stack Completa

| Biblioteca | Versão | Uso |
|---|---|---|
| fastapi | 0.111.1 | Framework web async |
| uvicorn[standard] | 0.30.1 | Servidor ASGI |
| pydantic[email] | 2.7.4 | Validação de dados |
| pydantic-settings | 2.3.4 | Leitura de .env |
| sqlalchemy[asyncio] | 2.0.31 | ORM async |
| aiosqlite | 0.20.0 | Driver SQLite async |
| alembic | 1.13.2 | Migrações de banco |
| slowapi | 0.1.9 | Rate limiting |
| loguru | 0.7.2 | Logging estruturado |
| httpx | 0.27.0 | HTTP client + test client |
| python-jose[cryptography] | 3.3.0 | JWT |
| passlib[bcrypt] | 1.7.4 | Hash de senhas |

## Arquitetura de Pastas

```
backend/
├── app/
│   ├── main.py              # factory: app, middleware, routers, exception handlers
│   ├── config.py            # pydantic-settings BaseSettings
│   ├── database.py          # async engine, session factory, get_async_session()
│   ├── models/              # SQLAlchemy ORM models (DeclarativeBase)
│   ├── schemas/             # Pydantic v2 request/response schemas
│   ├── routers/             # HTTP layer SOMENTE — thin, sem lógica
│   ├── services/            # Toda a lógica de negócio aqui
│   └── middleware/          # Starlette middlewares customizados
│       └── security.py      # Security headers + X-Request-ID
├── tests/
│   ├── conftest.py          # fixtures: async client, test DB (SQLite in-memory)
│   ├── test_health.py
│   └── test_contact.py
├── alembic/
│   ├── env.py               # configurado para async engine
│   └── versions/
├── alembic.ini
├── requirements.txt         # versões pinadas
├── requirements-dev.txt     # pytest, bandit, safety
└── pyproject.toml           # config: bandit, pytest, coverage
```

## Padrões de Código

### Config (config.py)
```python
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")
    secret_key: str = "dev-only"
    database_url: str = "sqlite+aiosqlite:///./data/app.db"
    allowed_origins: list[str] = ["http://localhost:3000"]
    debug: bool = False

settings = Settings()
```

### Database (database.py)
```python
from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker, AsyncSession
from sqlalchemy.orm import DeclarativeBase

engine = create_async_engine(settings.database_url, echo=settings.debug)
AsyncSessionLocal = async_sessionmaker(engine, expire_on_commit=False)

class Base(DeclarativeBase): pass

async def get_async_session() -> AsyncGenerator[AsyncSession, None]:
    async with AsyncSessionLocal() as session:
        yield session
```

### Model (models/contato.py)
```python
from sqlalchemy import String, DateTime, func
from sqlalchemy.orm import Mapped, mapped_column
from app.database import Base

class Contact(Base):
    __tablename__ = "contacts"
    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(100))
    email: Mapped[str] = mapped_column(String(200))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
```

### Schema (schemas/contact.py)
```python
from pydantic import BaseModel, EmailStr, Field, field_validator
import re

class ContactCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    message: str = Field(min_length=10, max_length=2000)

    @field_validator("name", "message", mode="before")
    @classmethod
    def strip_html(cls, v: str) -> str:
        return re.sub(r"<[^>]*>", "", str(v)).strip()
```

### Router (routers/contact.py)
```python
@router.post("/contact", response_model=ContactRead, status_code=201)
@limiter.limit("5/minute")
async def submit_contact(
    request: Request,
    data: ContactCreate,
    session: AsyncSession = Depends(get_async_session),
) -> ContactRead:
    return await contact_service.create(session, data)
```

### Testes (tests/conftest.py)
```python
TEST_DB = "sqlite+aiosqlite:///:memory:"
test_engine = create_async_engine(TEST_DB)
TestSession = async_sessionmaker(test_engine, expire_on_commit=False)

@pytest.fixture(autouse=True)
async def setup_db():
    async with test_engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield
    async with test_engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)

@pytest.fixture
async def client():
    app.dependency_overrides[get_async_session] = override_session
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        yield ac
    app.dependency_overrides.clear()
```

## Regras Obrigatórias

1. `main.py` é THIN — apenas factory, middlewares, routers, exception handlers
2. Toda lógica de negócio vai em `services/`, nunca nos routers
3. Todo endpoint tem `response_model=` explícito para OpenAPI
4. Sessões SEMPRE via `Depends(get_async_session)`, nunca instanciadas manualmente
5. Erros retornam `{"detail": "msg", "code": "CODIGO"}` — nunca stack traces
6. Logging com `loguru`, nunca `print()`
7. Variáveis de ambiente via `pydantic-settings`, nunca hardcoded
8. CORS `allow_origins` vem do `.env`, nunca `["*"]`

## Segurança

- `bandit -r app/ -ll` → zero HIGH/MEDIUM antes de qualquer commit
- `safety check -r requirements.txt` → sem vulnerabilidades críticas
- Campos de texto com `max_length` no schema
- Campos HTML validados com `strip_html` validator
- Rate limiting `slowapi` em todos os endpoints de mutação (5/min padrão)
- Headers de segurança via `SecurityHeadersMiddleware`

## Comandos Dev

```bash
# Rodar API local
cd backend && .venv/Scripts/uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload

# Aplicar migrations
.venv/Scripts/alembic upgrade head

# Gerar nova migration
.venv/Scripts/alembic revision --autogenerate -m "descricao"

# Testes com cobertura
.venv/Scripts/pytest tests/ -v --cov=app --cov-report=term-missing

# Scan bandit
.venv/Scripts/bandit -r app/ -ll

# Scan safety
.venv/Scripts/safety check -r requirements.txt
```

## Endpoints Atuais

| Método | Path | Rate Limit | Descrição |
|--------|------|------------|-----------|
| GET | /api/health | 100/min | Health check |
| POST | /api/contact | 5/min | Enviar contato |
| GET | /api/docs | — | Swagger UI (DEBUG=true) |
