# API de Óptica — Semana 04 (bc-expressjs)

Continuación del proyecto de la semana 3. Se agrega validación con Zod, manejo estructurado de errores con `AppError` y logging profesional con Winston + Morgan, sobre la misma API de `Glasses`.

## Mi dominio: Óptica

El recurso principal sigue siendo `Glasses`, con estos campos:
- id
- name (nombre del producto)
- brand (marca)
- category (`Monofocal`, `Bifocal`, `Progresivo` o `Contacto`)
- price
- stock

## Qué cambió respecto a la semana 3

- **Validación con Zod** (`src/schemas/glasses.schema.ts`): `createGlassesSchema`, `updateGlassesSchema` (con `.partial()`), `idParamSchema` (`z.coerce.number().int().positive()`) y `paginationSchema`. Los controladores usan `.safeParse()` y responden `400` con `issues[]` cuando falla.
- **Errores estructurados** (`src/errors/AppError.ts`): clase `AppError` con `statusCode` e `isOperational`. El servicio lanza `AppError(404, ...)` cuando una gafa no existe.
- **Error handler global** (`src/middlewares/errorHandler.ts`): 4 parámetros, distingue `ZodError` → 400, `AppError` → su `statusCode`, y error genérico → 500 (stack visible solo fuera de producción).
- **404 handler** (`src/middlewares/notFound.ts`): registrado después de las rutas, responde JSON.
- **Logging con Winston** (`src/config/logger.ts`): nivel `http` en desarrollo / `warn` en producción, formato colorizado en dev / JSON en producción, archivo `logs/error.log` solo en producción. Morgan conectado al stream de Winston.
- **Paginación real** en `GET /api/v1/glasses` con `page` y `limit` como query params (antes era fija).

## Endpoints

- `GET /api/v1/glasses?page=1&limit=10` — lista paginada
- `GET /api/v1/glasses/:id` — trae uno por id
- `POST /api/v1/glasses` — crea uno nuevo (valida con Zod)
- `PUT /api/v1/glasses/:id` — actualiza uno existente (campos opcionales)
- `DELETE /api/v1/glasses/:id` — elimina uno

## Cómo lo hice

Los datos se siguen guardando en un array en memoria (`store.ts`). La arquitectura en capas se mantiene: rutas → controladores (thin, solo `safeParse` + `next(err)`) → servicios (lógica de negocio y `AppError`) → repositorio → store.

## Correrlo

```bash
pnpm install
pnpm dev
```

### Ejemplos de request

**Crear gafa (POST /api/v1/glasses)**
```json
{
  "name": "Vulk Monofocal Blue Light",
  "brand": "Vulk",
  "category": "Monofocal",
  "price": 180000,
  "stock": 15
}
```

**Body inválido** (sin `name`, `brand`, `category`, `price`) → `400` con `issues[]` detallando cada campo.

**GET /api/v1/glasses/abc** → `400` (`INVALID_ID`).

**GET /api/v1/glasses/999** → `404` (`GLASS_NOT_FOUND`).

**GET /ruta-que-no-existe** → `404` JSON (`ROUTE_NOT_FOUND`), no HTML.

## Evidencias

En la carpeta `evidencias/` van las capturas de Postman/Thunder Client de:
1. POST con body inválido → 400 con issues[]
2. GET /:id con id no numérico → 400
3. GET /:id con id inexistente → 404
4. GET /ruta-inexistente → 404 JSON
5. Logs en consola visibles
