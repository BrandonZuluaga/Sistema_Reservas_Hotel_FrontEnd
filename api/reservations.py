"""Routers CRUD para reservas (`reservations`)."""

from __future__ import annotations

import uuid
from typing import List

from fastapi import APIRouter, Depends, HTTPException, Path, status, Response
from sqlalchemy import select
from sqlalchemy.orm import Session

from database.models import Reservation
from . import schemas
from .deps import get_db


router = APIRouter(prefix="/reservations", tags=["reservations"])


@router.post(
    "/",
    response_model=schemas.ReservationOut,
    status_code=status.HTTP_201_CREATED,
)
def create_reservation(
    payload: schemas.ReservationCreate, db: Session = Depends(get_db)
) -> Reservation:
    """Crea una reserva."""

    if payload.check_out <= payload.check_in:
        raise HTTPException(status_code=400, detail="Rango de fechas inválido")

    reservation = Reservation(
        customer_id=payload.customer_id,
        room_id=payload.room_id,
        check_in=payload.check_in,
        check_out=payload.check_out,
        status="confirmed",
        id_usuario_creacion=payload.actor_id,
    )
    db.add(reservation)
    db.commit()
    db.refresh(reservation)
    return reservation


@router.get("/", response_model=List[schemas.ReservationOut])
def list_reservations(db: Session = Depends(get_db)) -> List[Reservation]:
    """Lista todas las reservas."""

    stmt = select(Reservation).order_by(Reservation.check_in.desc())
    return list(db.execute(stmt).scalars().all())


@router.get("/{reservation_id}", response_model=schemas.ReservationOut)
def get_reservation(
    reservation_id: uuid.UUID = Path(..., description="ID de la reserva"),
    db: Session = Depends(get_db),
) -> Reservation:
    """Obtiene una reserva por ID."""

    reservation = db.get(Reservation, reservation_id)
    if not reservation:
        raise HTTPException(status_code=404, detail="Reserva no encontrada")
    return reservation


@router.put("/{reservation_id}", response_model=schemas.ReservationOut)
def update_reservation(
    reservation_id: uuid.UUID,
    payload: schemas.ReservationUpdate,
    db: Session = Depends(get_db),
) -> Reservation:
    """Actualiza una reserva por ID."""

    reservation = db.get(Reservation, reservation_id)
    if not reservation:
        raise HTTPException(status_code=404, detail="Reserva no encontrada")

    if payload.check_in is not None:
        reservation.check_in = payload.check_in
    if payload.check_out is not None:
        reservation.check_out = payload.check_out
    if payload.status is not None:
        reservation.status = payload.status

    if reservation.check_out <= reservation.check_in:
        raise HTTPException(status_code=400, detail="Rango de fechas inválido")

    reservation.id_usuario_edicion = payload.actor_id
    db.add(reservation)
    db.commit()
    db.refresh(reservation)
    return reservation


@router.delete("/{reservation_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_reservation(
    reservation_id: uuid.UUID, db: Session = Depends(get_db)
) -> Response:
    """Elimina una reserva por ID."""

    reservation = db.get(Reservation, reservation_id)
    if not reservation:
        raise HTTPException(status_code=404, detail="Reserva no encontrada")
    db.delete(reservation)
    db.commit()
