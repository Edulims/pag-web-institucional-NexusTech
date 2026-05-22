.PHONY: up down build test bandit safety security migrate logs shell-backend shell-frontend

up:
	docker compose up -d

down:
	docker compose down

build:
	docker compose build --no-cache

test:
	docker compose run --rm backend pytest tests/ -v --cov=app --cov-report=term-missing --cov-fail-under=80

bandit:
	docker compose run --rm backend bandit -r app/ -ll

safety:
	docker compose run --rm backend safety check -r requirements.txt

security: bandit safety

migrate:
	docker compose run --rm backend alembic upgrade head

logs:
	docker compose logs -f

shell-backend:
	docker compose run --rm backend bash

shell-frontend:
	docker compose run --rm frontend sh

dev:
	docker compose -f docker-compose.dev.yml up

cert:
	mkdir -p nginx/certs && \
	openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
	  -keyout nginx/certs/local.key \
	  -out nginx/certs/local.crt \
	  -subj "/C=BR/ST=SP/L=SaoPaulo/O=Institucional/CN=localhost"
