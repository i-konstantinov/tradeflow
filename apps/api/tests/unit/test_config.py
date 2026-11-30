import pytest
from pydantic import ValidationError

from tradeflow import __version__
from tradeflow.core.config import Settings


def test_defaults_describe_the_service(monkeypatch: pytest.MonkeyPatch) -> None:
    # Isolate the test from any TRADEFLOW_* variables exported in the developer's shell.
    for name in ("TRADEFLOW_ENVIRONMENT", "TRADEFLOW_SERVICE_NAME", "TRADEFLOW_VERSION"):
        monkeypatch.delenv(name, raising=False)

    settings = Settings()

    assert settings.service_name == "tradeflow-api"
    assert settings.version == __version__ == "0.1.0"
    assert settings.environment == "development"


def test_environment_variables_override_defaults(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("TRADEFLOW_ENVIRONMENT", "test")

    assert Settings().environment == "test"


def test_invalid_environment_is_rejected(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("TRADEFLOW_ENVIRONMENT", "staging")

    with pytest.raises(ValidationError):
        Settings()
