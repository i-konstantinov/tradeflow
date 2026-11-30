"""Shared pytest fixtures.

A fixture is pytest's dependency injection: a test declares a parameter named `client`
and pytest supplies the value produced below, similar to `TestBed.inject()` in Angular.
"""

from collections.abc import Iterator

import pytest
from fastapi.testclient import TestClient

from tradeflow.main import create_app


@pytest.fixture
def client() -> Iterator[TestClient]:
    # TestClient calls the ASGI app in-process: no network socket, no running server.
    with TestClient(create_app()) as test_client:
        yield test_client
