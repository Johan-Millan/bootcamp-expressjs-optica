# API de Óptica — Semana 02 (bc-expressjs)

Este proyecto es una API REST hecha con Express y TypeScript para gestionar el catálogo de una óptica (lentes y monturas). Es la semana 2 del bootcamp, así que se enfoca en CRUD básico, middlewares y manejo de errores.

## Mi dominio: Óptica

El recurso principal es `Glasses`, con estos campos:
- id
- name (nombre del producto)
- brand (marca)
- category (Monofocal, Bifocal, Progresivo o Contacto)
- price
- stock

## Endpoints

- `GET /api/v1/glasses` — lista todos los productos
- `GET /api/v1/glasses/:id` — trae uno por id
- `POST /api/v1/glasses` — crea uno nuevo
- `PUT /api/v1/glasses/:id` — actualiza uno existente
- `DELETE /api/v1/glasses/:id` — elimina uno

## Cómo lo hice

Los datos se guardan en un array en memoria (no hay base de datos todavía), así que cada vez que reinicio el servidor vuelve a los 3 productos iniciales.

Le puse un middleware que loguea cada petición (método, ruta, código de respuesta y cuánto se demoró), y también un manejador de errores al final de todo por si algo falla. Cuando el servidor se apaga (Ctrl+C o kill), cierra la conexión de forma ordenada en vez de cortarse de golpe.

## Evidencias

En la carpeta `evidencias/` están las capturas de las 5 operaciones probadas con curl desde PowerShell.

## Correrlo

pnpm install
pnpm dev
