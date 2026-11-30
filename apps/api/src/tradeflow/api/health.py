"""Liveness and readiness probes.

- Liveness  (/health/live):  "is the process running and able to answer HTTP?"
- Readiness (/health/ready): "can this instance serve real traffic right now?"
  From Phase 3 onward readiness will check PostgreSQL (and later Redis) and return
  503 Service Unavailable when a required dependency is down. In Phase 1 the API has no
  dependencies, so readiness is equivalent to liveness.

The endpoints live outside /api/v1 because they describe the running process, not the
versioned business API, and infrastructure (Docker, NGINX, load balancers) probes them.
"""

from typing import Annotated

from fastapi import APIRouter, Depends

from tradeflow.core.config import Settings, get_settings
from tradeflow.schemas.health import HealthResponse

router = APIRouter(prefix="/health", tags=["health"])

SettingsDep = Annotated[Settings, Depends(get_settings)]


def _healthy(settings: Settings) -> HealthResponse:
    return HealthResponse(status="healthy", service=settings.service_name, version=settings.version)


@router.get("/live", summary="Liveness probe")
def live(settings: SettingsDep) -> HealthResponse:
    return _healthy(settings)


@router.get("/ready", summary="Readiness probe")
def ready(settings: SettingsDep) -> HealthResponse:
    return _healthy(settings)
