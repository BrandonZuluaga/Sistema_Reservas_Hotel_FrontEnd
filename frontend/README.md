# Frontend React (Vite + TypeScript)

Este proyecto implementa la interfaz de usuario del Sistema de Reservas de Hotel. Consume la API FastAPI disponible en `http://localhost:8000/api` (configurable mediante variables de entorno) y cubre todo el flujo CRUD de habitaciones.

## Requisitos

- Node.js 18+
- npm

## Configuración

1. Instalar dependencias:

   ```bash
   npm install
   ```

2. Configurar la URL de la API:

   ```bash
   cp env.example .env
   # Editar VITE_API_BASE_URL si es necesario
   ```

3. Ejecutar en modo desarrollo:

   ```bash
   npm run dev
   ```

   La aplicación se levantará en `http://localhost:5173`.

4. Compilar para producción:

   ```bash
   npm run build
   ```

## Scripts disponibles

- `npm run dev` – servidor de desarrollo con HMR.
- `npm run build` – compilación optimizada.
- `npm run preview` – vista previa del build (requiere `npm run build` previo).

## Variables de entorno

- `VITE_API_BASE_URL`: URL base del backend FastAPI. Por defecto `http://localhost:8000/api`.

## Funcionalidades principales

- Crear habitaciones (`POST /api/rooms/`).
- Listar habitaciones (`GET /api/rooms/`).
- Buscar habitaciones por número, piso, capacidad, estado o tipo.
- Editar habitaciones (`PUT /api/rooms/{id}`).
- Eliminar habitaciones (`DELETE /api/rooms/{id}`).

Los mensajes de error provenientes del backend se muestran en la interfaz para facilitar la depuración.

