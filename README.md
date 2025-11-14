# Sistema de Reservas de Hotel

Aplicación de reservas compuesta por:

- **Backend**: API REST construida con FastAPI y SQLAlchemy (UUIDs, auditoría, migraciones con Alembic).
- **Frontend**: SPA en React + Vite que consume los endpoints existentes para demostrar el CRUD de habitaciones.

La comunicación entre cliente y servidor cubre las operaciones de crear, editar, eliminar y consultar (listado completo y búsqueda filtrada).

## Requisitos

- Python 3.10+
- PostgreSQL (local o gestionado, por ejemplo Neon)
- Node.js 18+ y npm

## Configuración del backend (FastAPI)

1. Crear y activar un entorno virtual:

   ```bash
   cd /Users/josuaza/Downloads/Sistema_Reservas_Hotel_Api-dev
   python3 -m venv .venv
   source .venv/bin/activate
   python -m pip install --upgrade pip
   pip install -r requirements.txt
   ```

2. Definir variables de entorno (`.env` en la raíz):

   ```
   DATABASE_URL=postgresql+psycopg://usuario:password@host:5432/base_de_datos
   ```

3. Ejecutar migraciones:

   ```bash
   alembic upgrade head
   ```

4. Levantar la API:

   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

   Los endpoints quedan disponibles bajo `http://localhost:8000/api`.

### Endpoints relevantes

- `POST   /api/rooms/` – crea habitación
- `GET    /api/rooms/` – lista habitaciones (se usa para listado y filtro)
- `GET    /api/rooms/{room_id}` – consulta detalle
- `PUT    /api/rooms/{room_id}` – actualiza habitación
- `DELETE /api/rooms/{room_id}` – elimina habitación
- `POST   /api/reservations/`, `GET /api/reservations/`, `PUT`, `DELETE` – CRUD de reservas

> Nota: para crear habitaciones se requiere un `room_type_id` válido en la base de datos. Puede registrarse manualmente mediante SQL o scripts auxiliares.

## Configuración del frontend (React)

1. Copiar la configuración base:

   ```bash
   cd /Users/josuaza/Downloads/Sistema_Reservas_Hotel_Api-dev/frontend
   cp env.example .env
   ```

   Ajuste `VITE_API_BASE_URL` si la API corre en otra URL.

2. Instalar dependencias y ejecutar en desarrollo:

   ```bash
   npm install
   npm run dev
   ```

   La aplicación queda disponible en `http://localhost:5173` y consume la API definida en `VITE_API_BASE_URL`.

3. Compilar para producción:

   ```bash
   npm run build
   ```

### Funcionalidades del frontend

- **Crear**: formulario con validaciones básicas para registrar habitaciones (UUID de usuario actor y tipo de habitación).
- **Editar**: reutiliza el formulario, precargando los datos seleccionados.
- **Eliminar**: confirma antes de llamar al endpoint `DELETE`.
- **Consultar listado**: tabla con todos los registros recuperados desde `GET /api/rooms/`.
- **Buscar**: campo de búsqueda que filtra en cliente por número, piso, capacidad, estado o tipo (usando la misma lista descargada).

Las respuestas de error del backend se muestran en la interfaz para facilitar la depuración.

## Estructura del repositorio

```
.
├── api/                 # Routers FastAPI (rooms, reservations)
├── database/            # Configuración de SQLAlchemy y modelos ORM
├── hotel/               # Servicios de dominio (autenticación, booking)
├── frontend/            # Aplicación React + Vite
├── main.py              # Punto de entrada FastAPI
└── README.md            # Este documento
```

## Verificación rápida

1. Levantar backend (`uvicorn main:app --reload`).
2. Ejecutar frontend (`npm run dev` en `frontend/`).
3. Navegar a `http://localhost:5173`.
4. Crear, editar, eliminar y filtrar habitaciones para verificar la comunicación extremo a extremo.

## Scripts útiles

- `npm run lint` *(si se configura ESLint)*.
- `npm run build`: compilar frontend.
- `uvicorn main:app --reload`: backend en modo desarrollo.

---

Si en desarrollo móvil se usa Expo, tenga en cuenta que la variable `EXPO_PUBLIC_API_URL` debe apuntar a `http://localhost:3000` o `http://192.168.1.4:3000` según el entorno (ver memoria del proyecto).

