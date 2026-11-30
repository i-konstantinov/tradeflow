# ADR-001: Nx for polyglot monorepo management

- **Status:** Accepted
- **Date:** 2026-11-30
- **Phase:** 1

## Context

TradeFlow has an Angular frontend and a Python backend. Both evolve together. API contracts, end-to-end tests and CI need to see the frontend and the backend at the same commit. The owner already knows Nx from Angular work.

Nx has first-party plugins for Angular, ESLint, Vitest and Playwright. It has no maintained first-party Python plugin. Third-party Python plugins exist, but they add a dependency whose maintenance is outside our control.

## Decision

Use one Nx workspace for both stacks.

- **Angular (`apps/web`) and Playwright (`apps/web-e2e`)** use the official `@nx/angular` and `@nx/playwright` plugins.
- **Python (`apps/api`)** is a normal uv project with its own `pyproject.toml` and `uv.lock`. Nx integrates it through explicit `nx:run-commands` targets in `apps/api/project.json`: `serve`, `test`, `lint`, `format`, `typecheck` and `build`. Each target simply runs a `uv run ...` command in `apps/api`.
- **Cache inputs for Python** are declared explicitly: Python sources, tests, `pyproject.toml`, `uv.lock`, `.python-version` and the installed uv version. Nx cannot infer Python imports, so these inputs are the only way it knows when to re-run a task.
- **Never cached:** dev servers and end-to-end tests. Later also workers, schedulers and migrations. These have side effects or depend on running services.
- **Explicit graph edges:** `web-e2e` declares `implicitDependencies` on `web` and `api`. Nx would not discover the `api` edge itself, because no TypeScript file imports Python code. From Phase 3 the frontend will depend on the API through generated OpenAPI contracts, and that edge will also be declared explicitly.

## Project graph versus runtime relationships

The **Nx project graph** answers "which projects must be rebuilt or re-tested when files change?" It is a build-time view.

The **runtime topology** answers "which processes talk to each other?" The browser calls NGINX or the dev server, which proxies to FastAPI. FastAPI will later talk to PostgreSQL and Redis. Celery workers will run the same Python package in separate processes.

These are different graphs. `web` has no build-time dependency on `api` today, even though it calls it at runtime. The two must not be confused: a graph edge decides cache invalidation and `nx affected`, not network calls.

## Considered alternatives

| Alternative                                   | Why not chosen                                                                                        |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Two separate repositories                     | Contract changes and e2e tests would span two repos and two PRs. Harder to keep in sync.              |
| Monorepo without a build tool                 | No caching, no `affected` detection, and every developer invents their own scripts.                   |
| Third-party Nx Python plugin                  | Adds an external dependency with uncertain maintenance. The spec asks to avoid this.                  |
| Other build systems (Bazel, Pants, Turborepo) | Bazel and Pants are powerful but heavy for a portfolio project. Turborepo has weaker Angular support. |

## Advantages

- One command surface (`npx nx ...`) for both stacks.
- Local caching and `nx affected` for both stacks.
- The Python integration has no magic. Every Nx target is a readable shell command.

## Disadvantages

- Python cache inputs are maintained by hand. A missing input means a stale cache hit.
- Nx cannot discover Python-to-TypeScript dependencies automatically.
- Two package managers (npm and uv) and two lockfiles.

## Consequences

- New Python targets must declare `inputs`, `outputs` and `cache` deliberately.
- Cross-language edges must be added to `implicitDependencies` or target `dependsOn` by hand.
- CI (Phase 12) must install both Node and Python toolchains.
