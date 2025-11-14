import type { ChangeEvent, FormEvent } from "react";

export interface RoomFormValues {
  number: string;
  floor: number;
  capacity: number;
  status: string;
  room_type_id: string;
  actor_id: string;
}

interface RoomFormProps {
  mode: "create" | "edit";
  values: RoomFormValues;
  onChange: (values: RoomFormValues) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void | Promise<void>;
  onCancel: () => void;
  isSubmitting: boolean;
  errorMessage?: string | null;
}

export function RoomForm({
  mode,
  values,
  onChange,
  onSubmit,
  onCancel,
  isSubmitting,
  errorMessage,
}: RoomFormProps) {
  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;

    onChange({
      ...values,
      [name]:
        name === "floor" || name === "capacity" ? Number(value) || 0 : value,
    });
  };

  return (
    <form className="card" onSubmit={onSubmit}>
      <h2>{mode === "create" ? "Crear habitación" : "Editar habitación"}</h2>

      <div className="field">
        <label htmlFor="number">Número</label>
        <input
          id="number"
          name="number"
          type="text"
          value={values.number}
          onChange={handleInputChange}
          placeholder="Ej. 101A"
          required
        />
      </div>

      <div className="field-grid">
        <div className="field">
          <label htmlFor="floor">Piso</label>
          <input
            id="floor"
            name="floor"
            type="number"
            min={0}
            value={Number.isNaN(values.floor) ? "" : values.floor}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="capacity">Capacidad</label>
          <input
            id="capacity"
            name="capacity"
            type="number"
            min={1}
            value={Number.isNaN(values.capacity) ? "" : values.capacity}
            onChange={handleInputChange}
            required
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="status">Estado</label>
        <select
          id="status"
          name="status"
          value={values.status}
          onChange={handleInputChange}
        >
          <option value="available">Disponible</option>
          <option value="occupied">Ocupada</option>
          <option value="maintenance">Mantenimiento</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="room_type_id">Tipo de habitación (UUID)</label>
        <input
          id="room_type_id"
          name="room_type_id"
          type="text"
          value={values.room_type_id}
          onChange={handleInputChange}
          placeholder="UUID del tipo de habitación"
          required
        />
      </div>

      <div className="field">
        <label htmlFor="actor_id">Identificador del actor (UUID)</label>
        <input
          id="actor_id"
          name="actor_id"
          type="text"
          value={values.actor_id}
          onChange={handleInputChange}
          placeholder="UUID del usuario que ejecuta la acción"
          required
        />
      </div>

      {errorMessage ? <p className="error">{errorMessage}</p> : null}

      <div className="form-actions">
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Guardando..." : "Guardar"}
        </button>

        {mode === "edit" ? (
          <button type="button" className="secondary" onClick={onCancel}>
            Cancelar
          </button>
        ) : null}
      </div>
    </form>
  );
}


