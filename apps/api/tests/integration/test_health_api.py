"""HTTP-level tests for the health endpoints.

These exercise routing, dependency injection and Pydantic serialization together, through
the real FastAPI app. They need no external services yet; from Phase 3 the readiness test
will run against an isolated PostgreSQL test database.
"""

import pytest
from fastapi.testclient import TestClient

EXPECTED_BODY = {"status": "healthy", "service": "tradeflow-api", "version": "0.1.0"}


@pytest.mark.parametrize("path", ["/health/live", "/health/ready"])
def test_health_endpoints_report_healthy(client: TestClient, path: str) -> None:
    response = client.get(path)

    assert response.status_code == 200
    assert response.headers["content-type"] == "application/json"
    assert response.json() == EXPECTED_BODY


def test_health_contract_is_published_in_openapi(client: TestClient) -> None:
    schema = client.get("/openapi.json").json()

    assert "/health/live" in schema["paths"]
    assert schema["components"]["schemas"]["HealthResponse"]["required"] == [
        "status",
        "service",
        "version",
    ]


def test_swagger_ui_is_served(client: TestClient) -> None:
    response = client.get("/docs")

    assert response.status_code == 200
    assert "swagger-ui" in response.text
