"""Aplicación FastAPI para el Sistema de Reservas de Hotel.

Este módulo expone la instancia `app` y configura el arranque mediante Uvicorn.
Incluye el montaje de routers y la creación de tablas (para entornos sin Alembic).
"""

from __future__ import annotations

import os
from typing import Final

import uvicorn
from fastapi import FastAPI

from database.base import Base
from database.session import engine

# Routers de la API
from api.rooms import router as rooms_router
from api.reservations import router as reservations_router


APP_TITLE: Final[str] = "Sistema de Reservas de Hotel"
APP_VERSION: Final[str] = "0.1.0"

app = FastAPI(title=APP_TITLE, version=APP_VERSION)


@app.on_event("startup")
def on_startup() -> None:
    """Evento de arranque.

    Crea las tablas si aún no existen. En producción se recomienda manejar
    migraciones con Alembic en lugar de `create_all`.
    """

    Base.metadata.create_all(bind=engine)


@app.get("/healthz", tags=["health"])
def healthcheck() -> dict[str, str]:
    """Endpoint de salud simple para verificar que la API está viva."""

    return {"status": "ok"}


# Montaje de routers versionados bajo /api
app.include_router(rooms_router, prefix="/api")
app.include_router(reservations_router, prefix="/api")


if __name__ == "__main__":
    # Permite ejecutar: python -m progra.main
    uvicorn.run(
        "main:app",
        host=os.getenv("HOST", "0.0.0.0"),
        port=int(os.getenv("PORT", "8000")),
        reload=os.getenv("RELOAD", "true").lower() == "true",
    )
