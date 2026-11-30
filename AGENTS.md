# Instructions for AI coding agents

These rules apply to any AI agent working in this repository.

## Sources of truth

- `PROJECT_SPECIFICATION.md` defines architecture, requirements, phases and conventions. Read it before planning work. Never edit or reformat it unless the owner asks.
- `PROGRESS.md` records completed phases, decisions, test results, limitations and next steps. Read it to find the current phase. Update it at the end of every task.
- One deliberate deviation from the specification: development happens on the owner's **macOS MacBook**. The **Ubuntu** home server is a deployment target only. Code moves between them through GitHub.

## Working rules

- Work one phase at a time. Do not start a phase until the owner explicitly approves it.
- Label every command in explanations as **[Mac]** or **[Ubuntu]**.
- Explain commands before running them. Explain new backend concepts, often with comparisons to TypeScript and Angular.
- Do not commit or push without the owner's approval.
- Do not install global packages. Node tools are project dev dependencies. Python tools live in `apps/api` and run through `uv run`.
- Do not report a test as passing unless it was actually executed and passed.
- Do not create empty libraries, folders or abstractions before a phase needs them.

## Running tasks

Always run tasks through Nx from the repository root:

```bash
npx nx run-many -t test lint typecheck build
npx nx serve api
npx nx serve web
npx nx e2e web-e2e
```

- `api` is a Python project wired with `nx:run-commands` in `apps/api/project.json`.
- `web` and `web-e2e` use the official Nx Angular and Playwright plugins.
- Check flags with `--help` instead of guessing them.

## Code conventions

- TypeScript: strict mode, standalone components, `OnPush`, Signals for state, RxJS for async streams, `tf-` selector prefix.
- Python: 3.14, fully typed (`mypy --strict`), formatted and linted by Ruff. Pydantic schemas stay separate from SQLAlchemy models.
- Money: `Decimal` in Python, `NUMERIC` in PostgreSQL, strings in JSON. Never floats.
- Timestamps: UTC.
