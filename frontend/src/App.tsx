import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import "./App.css";
import { createRoom, deleteRoom, listRooms, updateRoom } from "./api/rooms";
import type { Room, RoomCreatePayload } from "./api/rooms";
import { ApiError } from "./api/client";
import { RoomForm } from "./components/RoomForm";
import type { RoomFormValues } from "./components/RoomForm";
import { RoomList } from "./components/RoomList";

const generateUuid = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2);

const createInitialFormState = (): RoomFormValues => ({
  number: "",
  floor: 1,
  capacity: 1,
  status: "available",
  room_type_id: "",
  actor_id: generateUuid(),
});

function App() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [formValues, setFormValues] = useState<RoomFormValues>(
    createInitialFormState(),
  );

  const loadRooms = async () => {
    setIsLoading(true);
    setGlobalError(null);
    try {
      const data = await listRooms();
      setRooms(data);
    } catch (error) {
      const message =
        error instanceof ApiError
          ? error.message
          : "No fue posible obtener las habitaciones.";
      setGlobalError(message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadRooms();
  }, []);

  const filteredRooms = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) {
      return rooms;
    }

    return rooms.filter((room) => {
      const haystack = [
        room.number,
        String(room.floor),
        String(room.capacity),
        room.status,
        room.room_type_id,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [rooms, searchTerm]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setIsProcessing(true);

    try {
      if (editingRoom) {
        await updateRoom(editingRoom.id, {
          number: formValues.number,
          floor: formValues.floor,
          capacity: formValues.capacity,
          status: formValues.status,
          room_type_id: formValues.room_type_id,
          actor_id: formValues.actor_id,
        });
      } else {
        const payload: RoomCreatePayload = {
          number: formValues.number,
          floor: formValues.floor,
          capacity: formValues.capacity,
          status: formValues.status,
          room_type_id: formValues.room_type_id,
          actor_id: formValues.actor_id,
        };
        await createRoom(payload);
      }

      await loadRooms();
      setEditingRoom(null);
      setFormValues(createInitialFormState());
    } catch (error) {
      const message =
        error instanceof ApiError
          ? error.message
          : "Ocurrió un error al guardar la habitación.";
      setFormError(message);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleEdit = (room: Room) => {
    setEditingRoom(room);
    setFormValues({
      number: room.number,
      floor: room.floor,
      capacity: room.capacity,
      status: room.status,
      room_type_id: room.room_type_id,
      actor_id: generateUuid(),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (room: Room) => {
    const confirmDeletion = window.confirm(
      `¿Eliminar la habitación ${room.number}?`,
    );
    if (!confirmDeletion) {
      return;
    }

    setIsProcessing(true);
    setFormError(null);
    try {
      await deleteRoom(room.id);
      await loadRooms();
      if (editingRoom?.id === room.id) {
        setEditingRoom(null);
        setFormValues(createInitialFormState());
      }
    } catch (error) {
      const message =
        error instanceof ApiError
          ? error.message
          : "No fue posible eliminar la habitación.";
      setGlobalError(message);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCancelEdit = () => {
    setEditingRoom(null);
    setFormValues(createInitialFormState());
    setFormError(null);
  };

  return (
    <div className="app">
      <header>
        <h1>Sistema de Reservas - Gestión de Habitaciones</h1>
      </header>

      <main>
        <section className="form-section">
          <RoomForm
            mode={editingRoom ? "edit" : "create"}
            values={formValues}
            onChange={setFormValues}
            onSubmit={handleSubmit}
            onCancel={handleCancelEdit}
            isSubmitting={isProcessing}
            errorMessage={formError}
          />
        </section>

        <section className="list-section">
          <div className="card">
            <div className="list-header">
              <h2>Listado de habitaciones</h2>
              <div className="search-field">
                <label htmlFor="search">Buscar</label>
                <input
                  id="search"
                  type="search"
                  placeholder="Filtrar por número, estado, tipo..."
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
              </div>
            </div>
            {isLoading ? <p>Cargando habitaciones...</p> : null}
            {globalError ? <p className="error">{globalError}</p> : null}
          </div>

          <RoomList
            rooms={filteredRooms}
            onEdit={handleEdit}
            onDelete={handleDelete}
            isProcessing={isProcessing}
          />
        </section>
      </main>
    </div>
  );
}

export default App;

