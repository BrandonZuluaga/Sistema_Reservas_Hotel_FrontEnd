"""Esquemas Pydantic para entrada y salida de la API."""

from __future__ import annotations

from datetime import date, datetime
from typing import Optional
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


# ----------------------------- Rooms ---------------------------------


class RoomBase(BaseModel):
    number: str = Field(min_length=1, max_length=10)
    floor: int
    capacity: int = 2
    status: str = "available"
    room_type_id: UUID


class RoomCreate(RoomBase):
    actor_id: UUID


class RoomUpdate(BaseModel):
    number: Optional[str] = Field(default=None, min_length=1, max_length=10)
    floor: Optional[int] = None
    capacity: Optional[int] = None
    status: Optional[str] = None
    room_type_id: Optional[UUID] = None
    actor_id: UUID


class RoomOut(RoomBase):
    id: UUID

    model_config = ConfigDict(from_attributes=True)


# -------------------------- Reservations ------------------------------


class ReservationBase(BaseModel):
    customer_id: UUID
    room_id: UUID
    check_in: date
    check_out: date


class ReservationCreate(ReservationBase):
    actor_id: UUID


class ReservationUpdate(BaseModel):
    check_in: Optional[date] = None
    check_out: Optional[date] = None
    status: Optional[str] = None
    actor_id: UUID


class ReservationOut(BaseModel):
    id: UUID
    customer_id: UUID
    room_id: UUID
    check_in: date
    check_out: date
    status: str
    total_amount: float
    fecha_creacion: datetime
    fecha_actualizacion: Optional[datetime]

    model_config = ConfigDict(from_attributes=True)


