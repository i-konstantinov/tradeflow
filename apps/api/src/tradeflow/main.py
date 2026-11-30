"""FastAPI application entry point.

Run in development through Nx:  npx nx serve api
which executes:                 uv run uvicorn tradeflow.main:app --reload ...

`create_app()` is an application factory: tests and future entry points can build a fresh,
independently configured app instead of sharing one module-level global.
"""

from fastapi import FastAPI

from tradeflow import __version__
from tradeflow.api import health


def create_app() -> FastAPI:
    app = FastAPI(
        title="TradeFlow API",
        version=__version__,
        description="Trading data ingestion and workflow orchestration platform.",
    )
    app.include_router(health.router)
    return app


app = create_app()
