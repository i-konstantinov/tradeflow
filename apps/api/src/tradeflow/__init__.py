"""TradeFlow backend package (FastAPI API, later also Celery workers)."""

from importlib.metadata import version

# Single source of truth for the version: `version` in pyproject.toml.
__version__ = version("tradeflow-api")
