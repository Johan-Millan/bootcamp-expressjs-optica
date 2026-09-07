# Semana 06 — API REST Óptica (Express 5 + TypeScript + Mongoose + MongoDB)

## Dominio: Óptica

| Rol | Entidad | Campos |
|---|---|---|
| Secundaria | `Category` | `name` (único), `description` |
| Principal | `Glasses` | `name`, `brand`, `category` (ref → Category), `price`, `stock`, `material` (enum) |

Relación: una `Category` tiene muchas `Glasses` (1 → N), referenciada con `ObjectId` + `populate()`.

## Stack
Node.js 22, Express 5.1.0, TypeScript 5.8.3, Mongoose 9.4.1, MongoDB 7 (Docker), Zod 4.3.6.

## Cómo correr

```bash
cp .env.example .env
docker compose up -d
pnpm install
pnpm seed
pnpm dev
```

## Endpoints

### Category (`/api/v1/categories`)
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/` | Listar todas |
| GET | `/:id` | Obtener por ID |
| POST | `/` | Crear |
| PUT | `/:id` | Actualizar |
| DELETE | `/:id` | Eliminar |

### Glasses (`/api/v1/glasses`)
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/?page=1&limit=10` | Listar con paginación + populate de `category` |
| GET | `/:id` | Obtener con `category` populado |
| POST | `/` | Crear (valida que `category` exista) |
| PUT | `/:id` | Actualizar |
| DELETE | `/:id` | Eliminar |

Respuesta de listado paginado:
```json
{ "data": [...], "total": 5, "page": 1, "totalPages": 1 }
```

## Errores manejados
- `CastError` (ID mal formado) → `400`
- `11000` (índice único duplicado, ej. `Category.name`) → `409`
- Documento no encontrado → `404`
- Errores de Zod → `400` con detalle de campos

---

## Cuestionario de conocimiento

**1. ¿Qué es un documento en MongoDB y en qué se diferencia de una fila en SQL?**
Un documento es una estructura tipo JSON (BSON) que agrupa campos de distinto tipo, incluso anidados o arrays, sin un esquema fijo obligatorio. Una fila SQL vive dentro de una tabla con columnas fijas y tipos definidos por el esquema relacional; el documento es autocontenido y puede variar su forma entre documentos de la misma colección.

**2. ¿Para qué sirve `{ timestamps: true }` en un Schema de Mongoose?**
Agrega automáticamente los campos `createdAt` y `updatedAt`, gestionados por Mongoose: se setean al crear el documento y `updatedAt` se actualiza en cada modificación, sin que el desarrollador tenga que escribirlos a mano.

**3. ¿Cuál es la diferencia entre `find()` y `findOne()`?**
`find()` devuelve un array con todos los documentos que cumplen el filtro (vacío si no hay coincidencias). `findOne()` devuelve un único documento (el primero que coincide) o `null` si no encuentra nada.

**4. ¿Qué es un `ObjectId` y cómo se diferencia del id entero de Prisma?**
Es un identificador de 12 bytes (24 caracteres hex) que MongoDB genera automáticamente; codifica timestamp, un valor de máquina/proceso y un contador, por lo que es único de forma distribuida sin coordinarse con una base central. El id entero autoincremental de Prisma/SQL depende de una secuencia manejada por el motor de la base de datos, es secuencial y no es seguro de generar en varios nodos a la vez sin coordinación.

**5. `Product.findById('abc123')` con un ID inválido, ¿qué error lanza Mongoose y cómo se captura?**
Lanza un `CastError` porque `'abc123'` no tiene el formato de `ObjectId` (24 caracteres hex). Se captura con `try/catch` alrededor de la query, comprobando `err instanceof mongoose.Error.CastError`, y se traduce a un `AppError(400, 'ID inválido')`.

**6. ¿Cuándo conviene embeber un documento y cuándo usar una referencia?**
Se embebe cuando los datos se consultan siempre juntos, no crecen sin límite y no necesitan existir de forma independiente (ej. una dirección dentro de un usuario). Se usa referencia cuando la entidad relacionada se consulta también por sí sola, es compartida por muchos documentos, o el array embebido podría crecer sin límite (ej. `Category` referenciada por muchas `Glasses`, en vez de duplicar la categoría en cada producto).

**7. ¿Qué hace `.lean()` y por qué mejora el rendimiento?**
Hace que la query devuelva objetos JavaScript planos en lugar de documentos Mongoose completos (con getters, setters, métodos de instancia y tracking de cambios). Al saltarse esa capa de hidratación, la consulta es más rápida y consume menos memoria, ideal para operaciones de solo lectura.

**8. ¿Qué código de error indica una violación de índice único en MongoDB?**
El código `11000` (duplicate key error), lanzado por el driver de MongoDB cuando se intenta insertar o actualizar un valor que choca con un índice `unique`.

**9. Diferencia entre `findByIdAndUpdate(id, data)` y `findByIdAndUpdate(id, data, { new: true })`**
Sin `{ new: true }`, Mongoose devuelve por defecto el documento **antes** de aplicar la actualización. Con `{ new: true }`, devuelve el documento **ya actualizado**, que es lo que normalmente se quiere devolver en la respuesta de una API.

**10. ¿Por qué MongoDB no requiere migraciones cuando cambias un Schema de Mongoose?**
Porque MongoDB es schemaless a nivel de motor: no valida la estructura de los documentos contra un esquema fijo en la base. El Schema de Mongoose es una capa de validación y tipado que vive solo en la aplicación; cambiarlo no requiere alterar tablas existentes como en SQL, aunque los documentos ya guardados con la forma anterior seguirán existiendo tal cual hasta que se actualicen.
