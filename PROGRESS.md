# TradeFlow — Progress Log

This file tracks completed work, architectural decisions, test results, known limitations and next steps.
`PROJECT_SPECIFICATION.md` remains the primary source of truth. This log records how it is being applied.

| Phase                                | Status                               | Date       |
| ------------------------------------ | ------------------------------------ | ---------- |
| Phase 0 — Environment verification   | Mac verified. Ubuntu server pending. | 2026-11-30 |
| Phase 1 — Monorepo foundation        | Complete. Approved by owner.         | 2026-11-30 |
| Phase 2 — Frontend application shell | Approved. In progress.               | 2026-11-30 |

---

## Environment model (deviation from specification §2)

The specification describes development on the Ubuntu server over VS Code Remote SSH. This has changed.

| Role        | Machine                                                | Purpose                                                 |
| ----------- | ------------------------------------------------------ | ------------------------------------------------------- |
| Development | MacBook (macOS, Apple M1, arm64)                       | Editing, running dev servers, running tests             |
| Deployment  | Ubuntu 24.04 LTS home server                           | Docker Compose infrastructure, NGINX, production builds |
| Sync        | GitHub (`git@github.com:i-konstantinov/tradeflow.git`) | Source of truth for code moving between the two         |

Consequences:

- Every command in docs and reports is labelled **[Mac]** or **[Ubuntu]**.
- Phases 1–9 run on the Mac. Phase 3+ Docker infrastructure (PostgreSQL, Redis) runs in Docker Desktop on the Mac during development.
- Phase 11 (deployment) and the server-side parts of Phase 10 run on Ubuntu.
- The Mac is arm64. The server architecture is still unverified. If the server is x86_64, container images must be built on the server or built multi-arch (Phase 10/12 concern).
- `uv.lock` is a universal cross-platform lockfile. `package-lock.json` records optional native binaries for all platforms. `npm ci` on Ubuntu will be verified in Phase 11.

---

## Phase 1 — Monorepo foundation (complete, 2026-11-30)

### What was built

- **Nx workspace** in place, preserving `.git` (including GitKraken metadata) and `PROJECT_SPECIFICATION.md` (checksum unchanged).
- **`apps/web`**: Angular 22.2 standalone, zoneless, strict, SCSS, esbuild builder, `tf-` prefix. A header shows backend connection status.
- **`apps/web-e2e`**: Playwright, Chromium only. Starts both servers and verifies the full path in a real browser.
- **`apps/api`**: uv project `tradeflow-api`, package `tradeflow` under `src/`. FastAPI app factory, pydantic-settings configuration, `GET /health/live` and `GET /health/ready`, Swagger UI at `/docs`.
- **Nx targets for Python** via `nx:run-commands`: `serve`, `test`, `lint`, `format`, `typecheck`, `build`, with explicit cache inputs.
- **Dev proxy**: `apps/web/proxy.conf.json` forwards `/health` and `/api` from `localhost:4200` to `127.0.0.1:8000`.
- **Tooling**: strict `tsconfig.base.json`, ESLint (Angular + Nx boundaries), Prettier, Ruff, mypy `--strict`, `.editorconfig`, `.nvmrc`, VS Code recommendations.
- **Docs**: `README.md`, `AGENTS.md` (shared agent rules), `CLAUDE.md` (imports `AGENTS.md`), `.env.example`, `docs/adr/ADR-001-nx-polyglot-monorepo.md`.

### Vertical slice

```text
ConnectionStatus component (Signals, OnPush)
  → HealthService (HttpClient, GET /health/live)
  → Angular dev-server proxy (localhost:4200 → 127.0.0.1:8000)
  → FastAPI route /health/live (Depends(get_settings))
  → HealthResponse Pydantic model → JSON
  → toSignal(...) → template shows "Backend connected · tradeflow-api v0.1.0"
```

### Installed tooling versions

| Tool                 | Version                | Where                                               |
| -------------------- | ---------------------- | --------------------------------------------------- |
| uv                   | 0.13.10                | Homebrew, [Mac]                                     |
| Python               | 3.14.10                | uv-managed, `~/.local/share/uv/python`              |
| Nx (all `@nx/*`)     | 24.1.0                 | project devDependency, exact pin                    |
| Angular              | 22.2.x                 | chosen by Nx 24.1 for compatibility                 |
| TypeScript           | 6.0.3                  |                                                     |
| Vitest               | 4.1.12                 | via `@angular/build:unit-test`                      |
| Playwright           | 1.65.1                 | Chromium browser in `~/Library/Caches`              |
| ESLint / Prettier    | 10.16 / 3.6.2          |                                                     |
| FastAPI / Uvicorn    | 0.165.0 / 0.55.0       |                                                     |
| Pydantic / settings  | 2.14.4 / 2.16.3        |                                                     |
| pytest / Ruff / mypy | 9.2.0 / 0.17.6 / 2.4.1 |                                                     |
| httpx2               | 2.17.0                 | test client transport (replaces deprecated `httpx`) |

### Test results (actually executed, 2026-11-30, uncached run)

| Command                | Result                                                              |
| ---------------------- | ------------------------------------------------------------------- |
| `npx nx test api`      | 7 passed                                                            |
| `npx nx lint api`      | Ruff: all checks passed, 14 files already formatted                 |
| `npx nx typecheck api` | mypy strict: no issues in 14 source files                           |
| `npx nx build api`     | wheel + sdist built in `dist/apps/api`                              |
| `npx nx test web`      | 3 files, 7 tests passed                                             |
| `npx nx lint web`      | 0 problems                                                          |
| `npx nx build web`     | production build OK, initial total 219.83 kB (60.21 kB transferred) |
| `npx nx e2e web-e2e`   | 1 passed (Chromium, both servers started by Nx)                     |

Additional checks:

- Manual `curl` through the proxy (`localhost:4200/health/live`) and directly (`127.0.0.1:8000/health/live`) both returned `200` with `{"status":"healthy","service":"tradeflow-api","version":"0.1.0"}`.
- Swagger UI (`/docs`) returned `200`. `/openapi.json` lists both health paths.
- Both dev servers listened on `127.0.0.1` only.
- Nx caching: a second full run hit cache for 8/8 tasks. Editing a Python test file forced a fresh `api:test` run (0/1 hit).
- `npm ci`, `uv sync --locked` and `uv lock --check` succeeded. `npm audit`: 0 vulnerabilities.
- Project graph: `web`, `api`, `web-e2e`; `web-e2e` depends on `web` and `api`.

### Acceptance criteria

- [x] Angular application starts through Nx (`npx nx serve web`).
- [x] Python backend starts through Nx (`npx nx serve api`).
- [x] Angular can call the FastAPI health endpoint (unit tests, e2e test, manual curl through the proxy).
- [x] Swagger UI is accessible.
- [x] Frontend and backend tests execute successfully.
- [x] Nx project graph recognizes both applications.
- [x] No database or message broker is required.

---

## Architectural decisions

| ID    | Decision                                                                                                                                  | Status                        |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| D-001 | Develop on the Mac and deploy to Ubuntu, synced through GitHub                                                                            | Decided by owner, 2026-11-30  |
| D-002 | Node 26 LTS, pinned by major version in `.nvmrc`                                                                                          | Approved                      |
| D-003 | Nx 24.1.0 + Angular 22.2 (the version Nx 24.1 installs), classic `tsconfig.base.json` path aliases, no npm workspaces                     | Approved                      |
| D-004 | Python 3.14 managed by uv, never system Python                                                                                            | Approved                      |
| D-005 | Build the workspace in place with Nx generators. `create-nx-workspace` 24.1 maps every preset to a fixed demo template and ignores flags. | Implemented                   |
| D-006 | mypy rather than Pyright, to keep Python type checking free of a Node dependency                                                          | Implemented                   |
| D-007 | Apache ECharts (Apache-2.0) instead of Highcharts (proprietary licence)                                                                   | Decided by owner, for Phase 2 |
| D-008 | Angular unit tests use the first-party `@angular/build:unit-test` builder with Vitest, not the AnalogJS-based setup                       | Implemented                   |
| D-009 | Health endpoints live outside `/api/v1`. They describe the process, not the versioned business API.                                       | Implemented                   |
| D-010 | Same-origin architecture: dev proxy now, NGINX later. No CORS configuration.                                                              | Implemented                   |
| D-011 | Python `__version__` is read from package metadata, so `pyproject.toml` is the only place to bump it                                      | Implemented                   |
| D-012 | e2e target is never cached and declares `api` as an implicit dependency                                                                   | Implemented                   |
| D-013 | Track `PROJECT_SPECIFICATION.md`, `README.md`, `CLAUDE.md`, `AGENTS.md`, `PROGRESS.md`, `.env.example`, `uv.lock`, `package-lock.json`    | Decided by owner, 2026-11-30  |

Formal ADRs: [ADR-001 Nx for polyglot monorepo management](docs/adr/ADR-001-nx-polyglot-monorepo.md).

---

## Phase 0 — Environment verification (2026-11-30)

### MacBook (development)

| Item                      | Finding                                                       | Assessment                                    |
| ------------------------- | ------------------------------------------------------------- | --------------------------------------------- |
| OS                        | macOS 27.2.1, arm64 (Apple M1)                                | OK                                            |
| CPU / Memory / Disk       | 8 cores / 8 GB / 141 GB free                                  | Memory is tight. See limitations.             |
| Git                       | 2.54.0, user configured, `init.defaultBranch=main`            | OK                                            |
| GitHub SSH                | Authenticates as `i-konstantinov`                             | OK. `gh` CLI not installed and not needed.    |
| Repository                | `main`, no commits, `origin` set, remote empty                | OK                                            |
| Node.js / npm             | v26.5.1 (official `.pkg`) / 11.17.0                           | OK. NVM not on the Mac and not needed.        |
| Python                    | Apple system 3.9.6 only                                       | Unused. uv-managed 3.14 installed in Phase 1. |
| Docker                    | Docker Desktop CLI 29.8.0, Compose v5.5.1, daemon not running | Start Docker Desktop before Phase 3.          |
| Ports 4200/8000/5432/6379 | Free                                                          | OK                                            |
| Ports 5000/7000           | Used by macOS AirPlay Receiver                                | Avoid.                                        |

### Ubuntu server (deployment), not yet verified

Run these read-only commands on the server and share the output:

```bash
# [Ubuntu] read-only environment inspection
lsb_release -ds; uname -m; nproc; free -h; df -h /
source ~/.nvm/nvm.sh && nvm --version && nvm ls; node --version; npm --version
python3 --version; command -v uv && uv --version
git --version; ssh -T git@github.com
docker --version; docker compose version; docker info --format '{{.ServerVersion}}'; id -nG
nginx -v; ls -l /etc/nginx/sites-enabled/
ss -tln | grep -E ':(80|443|4200|8000|5432|6379)\b'
```

The results decide worker concurrency (Phase 5), image architecture (Phase 10) and the NGINX virtual host layout (Phase 11).

When the server is needed (Phase 11 at the latest), install uv and Python per user, without sudo:

```bash
# [Ubuntu]
curl -LsSf https://astral.sh/uv/install.sh | sh
uv python install 3.14
```

---

## Known limitations

- **Hand-written `HealthResponse` TypeScript interface.** It is temporary. Phase 3 replaces it with the OpenAPI-generated client in `libs/contracts`.
- **Health code lives inside `apps/web`.** It moves into a `libs/frontend/core` library when libraries are introduced in Phase 2.
- **`.env` is not loaded automatically yet.** The API reads real environment variables only. `.env` loading arrives with database settings in Phase 3.
- **Readiness equals liveness.** There are no dependencies to check until PostgreSQL arrives in Phase 3.
- **Module boundary rules are still the generated wildcard.** Tag constraints from spec §5 are added in Phase 2, when the first libraries exist.
- **Playwright runs Chromium only.** Firefox and WebKit can be added in the CI phase.
- **npm 11 install-script approval.** npm 11 skips install scripts that are not approved. Nx's optional post-install step was skipped. Nothing currently depends on it. If a future package needs its install script, approve it explicitly with `npm approve-scripts <pkg>`.
- **Prettier formats Angular control-flow blocks without indenting their contents.** This is Prettier's current Angular style, not an error.
- **8 GB RAM on the Mac.** Cap Docker Desktop at about 2–3 GB in Phase 3 and keep local worker concurrency at 1–2.
- **Ubuntu server unverified.** See the commands above.

## Potential improvements

- Add a root `npm` script alias set, if typing `npx nx` becomes tedious.
- Add `pre-commit` hooks for Ruff and Prettier once the team workflow is settled.
- Add Python test coverage reporting when there is real business logic to measure.

---

## Next steps

Phase 1 was reviewed by the owner, who ran both apps locally, and committed on 2026-11-30.

1. **Phase 2 — Frontend application shell** (approved 2026-11-30): PrimeNG + Tailwind theme (light/dark), MainLayout with sidebar and header, lazy-loaded routes, dashboard with clearly marked mock data, first `libs/frontend/*` libraries with tag-based module boundaries, Apache ECharts.
2. Owner shares the output of the Ubuntu inspection commands.
