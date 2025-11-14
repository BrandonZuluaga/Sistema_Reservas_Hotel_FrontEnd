import { apiFetch } from "./client";

export interface Room {
  id: string;
  number: string;
  floor: number;
  capacity: number;
  status: string;
  room_type_id: string;
}

export interface RoomCreatePayload {
  number: string;
  floor: number;
  capacity: number;
  status: string;
  room_type_id: string;
  actor_id: string;
}

export interface RoomUpdatePayload {
  number?: string;
  floor?: number;
  capacity?: number;
  status?: string;
  room_type_id?: string;
  actor_id: string;
}

const ROOMS_BASE = "/rooms";

export const listRooms = () => apiFetch<Room[]>(`${ROOMS_BASE}/`);

export const createRoom = (payload: RoomCreatePayload) =>
  apiFetch<Room>(`${ROOMS_BASE}/`, {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const updateRoom = (roomId: string, payload: RoomUpdatePayload) =>
  apiFetch<Room>(`${ROOMS_BASE}/${roomId}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });

export const deleteRoom = (roomId: string) =>
  apiFetch<void>(`${ROOMS_BASE}/${roomId}`, {
    method: "DELETE",
  });


