# TradeFlow

TradeFlow is a trading data ingestion and workflow orchestration platform. It is a portfolio and learning project built as an Nx monorepo with an Angular frontend and a Python FastAPI backend.

> **Status: Phase 1 (monorepo foundation).** The frontend and backend run and talk to each other through a health check. Data ingestion, workflows, PostgreSQL, Redis and Celery arrive in later phases. See [PROGRESS.md](PROGRESS.md) for the phase log and [PROJECT_SPECIFICATION.md](PROJECT_SPECIFICATION.md) for the full specification.

## Technology stack

| Area     | In use now                                                                         | Planned                                                                            |
| -------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Monorepo | Nx 24.1, npm                                                                       |                                                                                    |
| Frontend | Angular 22.2 (standalone, zoneless, strict), RxJS, Signals, Vitest, Playwright     | PrimeNG, Tailwind CSS, NgRx Signal Store, Apache ECharts, OpenAPI-generated client |
| Backend  | Python 3.14, uv, FastAPI, Uvicorn, Pydantic, pydantic-settings, pytest, Ruff, mypy | SQLAlchemy 2, Alembic, PostgreSQL, Celery, Redis, structured logging               |
| Infra    | —                                                                                  | Docker Compose, NGINX, GitHub Actions, later Terraform and AWS                     |

## Architecture today

```mermaid
flowchart LR
  Browser["Browser<br/>Angular app"] -->|"GET /health/live"| DevServer["Angular dev server<br/>localhost:4200"]
  DevServer -->|"proxy /health, /api"| API["FastAPI (Uvicorn)<br/>127.0.0.1:8000"]
```

The browser only talks to one origin. In development the Angular dev server proxies `/health` and `/api` to FastAPI. In production NGINX will play the same role, so the app never needs CORS.

## Environments

| Label        | Machine                  | Used for                                                    |
| ------------ | ------------------------ | ----------------------------------------------------------- |
| **[Mac]**    | macOS MacBook (Apple M1) | Development: dev servers, tests, builds                     |
| **[Ubuntu]** | Ubuntu 24.04 home server | Deployment (from Phase 10/11). Code arrives through GitHub. |

## Prerequisites [Mac]

| Tool    | Version         | Install                                                             |
| ------- | --------------- | ------------------------------------------------------------------- |
| Node.js | 26.x (`.nvmrc`) | Already installed. Alternatively `nvm use`.                         |
| npm     | 11.x            | Ships with Node.js                                                  |
| uv      | 0.13.x          | `brew install uv`                                                   |
| Python  | 3.14            | `uv python install 3.14`. uv manages it, system Python is not used. |

Nx, the Angular CLI and all Python tools are project-local. Nothing else is installed globally.

## Installation [Mac]

```bash
git clone git@github.com:i-konstantinov/tradeflow.git
cd tradeflow

npm ci                                 # JavaScript dependencies, exactly as locked in package-lock.json
(cd apps/api && uv sync --locked)      # Python virtualenv in apps/api/.venv, exactly as locked in uv.lock
npx playwright install chromium        # browser for end-to-end tests (stored in ~/Library/Caches)
```

`uv run` also syncs the virtual environment automatically, so the second step is optional for daily work.

## Environment configuration

Configuration is documented in [.env.example](.env.example). The API reads `TRADEFLOW_*` environment variables through pydantic-settings and rejects invalid values on startup. Never commit a real `.env` file.

## Development commands [Mac]

```bash
npx nx serve api          # FastAPI with auto-reload on http://127.0.0.1:8000
npx nx serve web          # Angular dev server on http://localhost:4200 (proxies to the API)
```

Run each in its own terminal, then open <http://localhost:4200>. The header shows **Backend connected** when the API is reachable.

| URL                                | What                              |
| ---------------------------------- | --------------------------------- |
| http://localhost:4200              | Angular application               |
| http://127.0.0.1:8000/docs         | Swagger UI (interactive API docs) |
| http://127.0.0.1:8000/openapi.json | OpenAPI contract                  |
| http://127.0.0.1:8000/health/live  | Liveness probe                    |
| http://127.0.0.1:8000/health/ready | Readiness probe                   |

## Test, lint and build commands [Mac]

```bash
npx nx test api           # pytest
npx nx test web           # Vitest through the Angular unit-test builder
npx nx e2e web-e2e        # Playwright; starts API and web automatically

npx nx lint api           # Ruff lint + format check
npx nx lint web           # ESLint (Angular + Nx module boundaries)
npx nx typecheck api      # mypy --strict

npx nx build api          # wheel + sdist in dist/apps/api
npx nx build web          # production bundle in dist/apps/web

npx nx run api:format     # apply Ruff fixes and formatting to Python code
npx nx format:write       # apply Prettier to TypeScript, HTML, SCSS, JSON, Markdown

npx nx run-many -t test lint typecheck build   # everything
npx nx affected -t test lint build              # only projects changed since main
npx nx graph                                    # interactive project graph
```

Nx caches `test`, `lint`, `typecheck` and `build`. A second run with unchanged inputs is replayed from cache. Dev servers and end-to-end tests are never cached.

## Repository layout

```text
apps/
  web/          Angular application
  web-e2e/      Playwright end-to-end tests
  api/          FastAPI application (uv project; package "tradeflow" under src/)
docs/adr/       Architecture Decision Records
```

Libraries under `libs/`, infrastructure under `infrastructure/` and tools under `tools/` will be added in the phases that need them.

## Database, Docker and deployment

Not part of Phase 1. PostgreSQL with Docker Compose arrives in Phase 3, Redis and Celery in Phase 5, containerization in Phase 10 and home server deployment **[Ubuntu]** in Phase 11.
