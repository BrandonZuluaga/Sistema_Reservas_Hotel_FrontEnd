"""Routers CRUD para habitaciones (`rooms`)."""

from __future__ import annotations

import uuid
from typing import List

from fastapi import APIRouter, Depends, HTTPException, Path, status, Response
from sqlalchemy import select
from sqlalchemy.orm import Session

from database.models import Room
from . import schemas
from .deps import get_db


router = APIRouter(prefix="/rooms", tags=["rooms"])


@router.post("/", response_model=schemas.RoomOut, status_code=status.HTTP_201_CREATED)
def create_room(payload: schemas.RoomCreate, db: Session = Depends(get_db)) -> Room:
    """Crea una habitación."""

    exists_stmt = select(Room).where(Room.number == payload.number)
    if db.execute(exists_stmt).scalars().first():
        raise HTTPException(status_code=409, detail="El número de habitación ya existe")

    room = Room(
        number=payload.number,
        floor=payload.floor,
        capacity=payload.capacity,
        status=payload.status,
        room_type_id=payload.room_type_id,
        id_usuario_creacion=payload.actor_id,
    )
    db.add(room)
    db.commit()
    db.refresh(room)
    return room


@router.get("/", response_model=List[schemas.RoomOut])
def list_rooms(db: Session = Depends(get_db)) -> List[Room]:
    """Lista todas las habitaciones."""

    stmt = select(Room).order_by(Room.number)
    return list(db.execute(stmt).scalars().all())


@router.get("/{room_id}", response_model=schemas.RoomOut)
def get_room(
    room_id: uuid.UUID = Path(..., description="ID de la habitación"),
    db: Session = Depends(get_db),
) -> Room:
    """Obtiene una habitación por su ID."""

    room = db.get(Room, room_id)
    if not room:
        raise HTTPException(status_code=404, detail="Habitación no encontrada")
    return room


@router.put("/{room_id}", response_model=schemas.RoomOut)
def update_room(
    room_id: uuid.UUID,
    payload: schemas.RoomUpdate,
    db: Session = Depends(get_db),
) -> Room:
    """Actualiza una habitación por su ID."""

    room = db.get(Room, room_id)
    if not room:
        raise HTTPException(status_code=404, detail="Habitación no encontrada")

    if payload.number is not None:
        room.number = payload.number
    if payload.floor is not None:
        room.floor = payload.floor
    if payload.capacity is not None:
        room.capacity = payload.capacity
    if payload.status is not None:
        room.status = payload.status
    if payload.room_type_id is not None:
        room.room_type_id = payload.room_type_id

    room.id_usuario_edicion = payload.actor_id
    db.add(room)
    db.commit()
    db.refresh(room)
    return room


@router.delete("/{room_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_room(room_id: uuid.UUID, db: Session = Depends(get_db)) -> Response:
    """Elimina una habitación por su ID."""

    room = db.get(Room, room_id)
    if not room:
        raise HTTPException(status_code=404, detail="Habitación no encontrada")
    db.delete(room)
    db.commit()
