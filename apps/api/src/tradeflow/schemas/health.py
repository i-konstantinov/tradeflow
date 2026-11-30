"""Pydantic schemas for the health endpoints (the HTTP contract, not a database model)."""

from typing import Literal

from pydantic import BaseModel, ConfigDict


class HealthResponse(BaseModel):
    model_config = ConfigDict(frozen=True)

    status: Literal["healthy"]
    service: str
    version: str
