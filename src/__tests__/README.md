# Semana 09 — Testing de API REST (dominio: Óptica / Glasses)

## Cómo correr los tests

```bash
npm install          # o pnpm install, ya con jest/ts-jest/supertest/mongodb-memory-server en devDependencies
npm test             # todos los tests
npm run test:watch   # modo watch
npm run test:coverage
```

La primera vez que corras los tests de integración, `mongodb-memory-server`
descarga el binario de MongoDB (requiere internet); las siguientes corridas
usan el binario ya descargado en caché.

## Estructura de tests

- `glasses.service.test.ts` — unit tests del servicio (`src/services/glasses.service.ts`)
  con el modelo `Glasses` mockeado (`jest.unstable_mockModule`, sin DB real).
- `auth.service.test.ts` — unit tests de `src/services/auth.service.ts` con el
  modelo `User` mockeado.
- `glasses.routes.test.ts` — integration tests de `src/routes/glasses.routes.ts`
  con Supertest + `mongodb-memory-server` (DB real en memoria, se limpia con
  `afterEach`).

## Cambios hechos al código para que el testing funcionara bien

1. **`src/config/security.ts`**: el `authLimiter`/`globalLimiter` bajaban a 5 y
   100 requests por 15 min. Como las integration tests hacen varias requests
   seguidas, se sube el límite solo cuando `NODE_ENV=test` (no afecta producción).
2. **`src/utils/AppError.ts` y `src/middlewares/validate.middleware.ts`**: se
   agregó `UnprocessableEntityError` (422) y el middleware de validación de Zod
   ahora responde 422 en vez de 400, tal como pide la rúbrica.
3. **`tsconfig.json`**: se excluyó `src/__tests__` del build de producción
   (`tsc`) y se activó `isolatedModules` (requerido por `ts-jest` con
   `module: NodeNext`). Los tests corren igual porque Jest los transpila con
   su propia config (`jest.config.ts`), independiente del build.

## Nota sobre adaptación al dominio

El proyecto no usa una capa `repository` separada: los servicios llaman
directo al modelo Mongoose (`Glasses`, `User`). El requisito de "create()
lanza error si datos duplicados" no aplica tal cual a este dominio (Glasses no
tiene una regla de unicidad), así que se reemplazó por los tests de la regla
real del dominio: **actualizar solo el dueño o un admin puede hacerlo**
(403 Forbidden si no cumple ninguna de las dos condiciones).
