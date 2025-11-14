import type { Room } from "../api/rooms";

interface RoomListProps {
  rooms: Room[];
  onEdit: (room: Room) => void;
  onDelete: (room: Room) => void;
  isProcessing: boolean;
}

export function RoomList({
  rooms,
  onEdit,
  onDelete,
  isProcessing,
}: RoomListProps) {
  if (!rooms.length) {
    return (
      <div className="card">
        <p>No hay habitaciones para mostrar.</p>
      </div>
    );
  }

  return (
    <div className="card table-card">
      <table>
        <thead>
          <tr>
            <th>Número</th>
            <th>Piso</th>
            <th>Capacidad</th>
            <th>Estado</th>
            <th>Tipo</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {rooms.map((room) => (
            <tr key={room.id}>
              <td>{room.number}</td>
              <td>{room.floor}</td>
              <td>{room.capacity}</td>
              <td>{room.status}</td>
              <td className="cell-mono">{room.room_type_id}</td>
              <td>
                <button
                  type="button"
                  onClick={() => onEdit(room)}
                  disabled={isProcessing}
                >
                  Editar
                </button>
                <button
                  type="button"
                  className="danger"
                  onClick={() => onDelete(room)}
                  disabled={isProcessing}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


