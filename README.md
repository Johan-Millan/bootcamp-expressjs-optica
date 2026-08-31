# API Óptica — Semana 05: PostgreSQL + Prisma ORM

## Descripción del dominio

API REST para la gestión de una **óptica**. El recurso principal es `Glasses`
(lentes/monturas), relacionado 1:N con `Category` (categoría del producto:
Sol, Graduados, Deportivos, Lectura). La API migró del almacenamiento en
memoria (semana 04) a **PostgreSQL** usando **Prisma ORM**, con migraciones
versionadas y seed de datos idempotente.

## Diagrama de entidades

```
Category (1) ──────< (N) Glasses
─────────────         ─────────────────
id (uuid, PK)         id (uuid, PK)
name (unique)         name
                       brand
                       sku (unique)
                       price
                       stock
                       categoryId (FK, nullable)
                       createdAt
                       updatedAt
```

## Stack

- Node.js + Express 5 + TypeScript
- Prisma ORM 6.19.3 + PostgreSQL 16 (Docker)
- Zod para validación
- Winston + Morgan para logging
- AppError + errorHandler centralizados (semana 04)

## Instalación y ejecución

```bash
# 1. Levantar PostgreSQL
docker compose up -d

# 2. Instalar dependencias
pnpm install

# 3. Variables de entorno
cp .env.example .env

# 4. Migración
pnpm exec prisma migrate dev --name init

# 5. Seed
pnpm exec prisma db seed

# 6. Servidor de desarrollo
pnpm dev
```

Servidor disponible en `http://localhost:3000`.

## Endpoints

Base: `/api/v1/glasses`

| Método | Ruta | Descripción | Status |
|---|---|---|---|
| GET | `/api/v1/glasses` | Listado paginado (`?page=1&limit=10`) | 200 |
| GET | `/api/v1/glasses/:id` | Detalle con categoría incluida | 200 / 404 |
| POST | `/api/v1/glasses` | Crear (validado con Zod) | 201 / 400 / 409 |
| PUT | `/api/v1/glasses/:id` | Actualizar | 200 / 404 |
| DELETE | `/api/v1/glasses/:id` | Eliminar | 204 / 404 |

### Ejemplo — GET /api/v1/glasses

```json
{
  "data": [
    {
      "id": "850cb506-02c8-4243-b3a7-10588d75f676",
      "name": "Ray Aviator Classic",
      "brand": "Ray-Ban",
      "sku": "RB-AV-001",
      "price": 189.99,
      "stock": 15,
      "categoryId": "254aabae-030f-4476-a112-d2ea01300f4d",
      "category": { "id": "254aabae-030f-4476-a112-d2ea01300f4d", "name": "Sol" }
    }
  ],
  "total": 5,
  "page": 1,
  "limit": 10
}
```

### Ejemplo — POST /api/v1/glasses

Request:
```json
{
  "name": "Test Frame",
  "brand": "TestBrand",
  "sku": "TB-TEST-001",
  "price": 99.99,
  "stock": 5
}
```

Response (201):
```json
{
  "id": "generated-uuid",
  "name": "Test Frame",
  "brand": "TestBrand",
  "sku": "TB-TEST-001",
  "price": 99.99,
  "stock": 5,
  "categoryId": null
}
```

### Errores manejados

| Código Prisma | HTTP | Caso |
|---|---|---|
| P2025 | 404 | Registro no encontrado en `update`/`delete` |
| P2002 | 409 | Violación de constraint único (`sku` duplicado) |

Todos los errores pasan por el `errorHandler` centralizado (semana 04).

## Logs del seed

```
Environment variables loaded from .env
Running seed command `tsx prisma/seed.ts` ...
Seed completado: 4 categorías, 5 glasses.
The seed command has been executed.
```