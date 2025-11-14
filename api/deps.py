"""Dependencias compartidas para routers FastAPI."""

from __future__ import annotations

from typing import Generator

from sqlalchemy.orm import Session

from database.session import get_session


def get_db() -> Generator[Session, None, None]:
    """Dependencia FastAPI que inyecta una `Session` de SQLAlchemy.

    Cierra la sesión automáticamente al finalizar la solicitud.
    """

    yield from get_session()


