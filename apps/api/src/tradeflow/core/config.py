"""Application configuration loaded from environment variables.

Comparable to Angular's `environment.ts`, but resolved at runtime instead of build time:
pydantic-settings reads `TRADEFLOW_*` environment variables, validates them against the
declared types and fails fast on startup if a value is invalid.
"""

from functools import lru_cache
from typing import Literal

from pydantic_settings import BaseSettings, SettingsConfigDict

from tradeflow import __version__


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_prefix="TRADEFLOW_", extra="ignore")

    environment: Literal["development", "test", "production"] = "development"
    service_name: str = "tradeflow-api"
    version: str = __version__


@lru_cache
def get_settings() -> Settings:
    """Return one shared Settings instance.

    `lru_cache` turns this into a lazily created singleton, similar to an Angular service
    with `providedIn: 'root'`. FastAPI routes receive it through `Depends(get_settings)`,
    which lets tests override it via `app.dependency_overrides`.
    """
    return Settings()
