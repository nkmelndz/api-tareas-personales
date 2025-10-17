# API de Tareas Personales

API RESTful para gestionar tareas personales construida con Node.js + Express y preparada para Docker.

## Requisitos
- Node.js 18+ (opcional si usas Docker)
- Docker (recomendado)

## Ejecutar localmente
1. Instalar dependencias
```powershell
npm install
```
2. Iniciar en modo desarrollo
```powershell
npm run dev
```
3. La API quedará en http://localhost:3000

Healthcheck:
- GET `/health`

## Ejecutar con Docker
Build y correr en modo producción:
```powershell
# Construir imagen y levantar contenedor
docker compose up -d api
# Ver logs
docker logs -f api-tareas
```

Desarrollo con live-reload dentro del contenedor:
```powershell
docker compose up api-dev
```

La API usa el puerto 3000.

### Con PostgreSQL (Docker)
Este repo ya incluye un contenedor de PostgreSQL. Para levantar DB + API:
```powershell
docker compose up -d db
docker compose up -d api
# o para desarrollo con live-reload
docker compose up db api-dev
```

Variables de entorno de la API (usadas en docker-compose):
- DB_HOST=db
- DB_PORT=5432
- DB_USER=tareas
- DB_PASSWORD=tareas
- DB_NAME=tareas_db

Al iniciar, Postgres crea la tabla `tasks` con el script `db/init.sql`.

## Endpoints requeridos
- GET `/tasks` — Listar todas las tareas
- POST `/tasks` — Crear nueva tarea
- PUT `/tasks/:id` — Actualizar tarea existente
- DELETE `/tasks/:id` — Eliminar tarea

### Estructura de una Tarea
```json
{
  "id": 1,
  "title": "Comprar leche",
  "description": "Ir al supermercado",
  "completed": false,
  "createdAt": "2024-01-15T10:30:00Z"
}
```

### Ejemplos
- Crear tarea
```http
POST /tasks
Content-Type: application/json

{
  "title": "Comprar leche",
  "description": "Ir al supermercado"
}
```
Respuesta 201
```json
{
  "id": 1,
  "title": "Comprar leche",
  "description": "Ir al supermercado",
  "completed": false,
  "createdAt": "2025-10-17T10:30:00Z"
}
```

- Listar tareas
```http
GET /tasks
```
Respuesta 200
```json
[
  {
    "id": 1,
    "title": "Comprar leche",
    "description": "Ir al supermercado",
    "completed": false,
    "createdAt": "2025-10-17T10:30:00Z"
  }
]
```

- Actualizar tarea
```http
PUT /tasks/1
Content-Type: application/json

{
  "completed": true
}
```

- Eliminar tarea
```http
DELETE /tasks/1
```

## Tests
Ejecutar pruebas con Jest + Supertest:
```powershell
npm test
```

## Notas
- El almacenamiento es en memoria (se pierde al reiniciar). Si necesitas persistencia (por ejemplo, PostgreSQL), puedo agregarlo con Docker en un siguiente paso.