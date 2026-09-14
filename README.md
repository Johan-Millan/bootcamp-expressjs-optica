# Semana 07 — Autenticación JWT (Express 5 + TypeScript + Mongoose + MongoDB)

## Dominio: Óptica

| Rol | Entidad | Campos |
|---|---|---|
| Secundaria | `Category` | `name` (único), `description` |
| Principal | `Glasses` | `name`, `brand`, `category` (ref → Category), `price`, `stock`, `material` (enum) |
| Auth | `User` | `name`, `email` (único), `password` (hash, oculto), `role`, `refreshTokenHash` (oculto) |

## Stack
Node.js 22, Express 5.1.0, TypeScript 5.8.3, Mongoose 9.4.1, MongoDB 7 (Docker), Zod 4.3.6, bcrypt, jsonwebtoken, cookie-parser.

## Cómo correr

```bash
cp .env.example .env
# Generar los secretos y pegarlos en .env:
# openssl rand -base64 64
docker compose up -d
pnpm install
pnpm seed
pnpm dev
```

## Autenticación (`/api/v1/auth`)

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/register` | Crea un usuario, hashea la contraseña con bcrypt (10 salt rounds) |
| POST | `/login` | Verifica credenciales y emite `accessToken` (15 min) y `refreshToken` (7 días) en cookies HttpOnly |
| GET | `/me` | Devuelve el perfil del usuario autenticado (requiere `authMiddleware`) |
| POST | `/refresh` | Verifica el refresh token, lo rota (invalida el anterior) y emite un nuevo par de tokens |
| POST | `/logout` | Invalida el `refreshTokenHash` en la base y limpia ambas cookies |

Todas las rutas de `/api/v1/glasses` quedaron protegidas con `authMiddleware`.

## Errores manejados
- `CastError` (ID mal formado) → `400`
- `11000` (índice único duplicado, ej. `Category.name`, `User.email`) → `409`
- Documento no encontrado → `404`
- Errores de Zod → `400` con detalle de campos
- Sin token / token inválido o expirado → `401`
- Login con email o contraseña incorrectos → `401` con el mismo mensaje genérico

---

## Cuestionario de conocimiento

**1. ¿Por qué NO se deben almacenar contraseñas en texto plano y por qué MD5/SHA-256 no son seguros para este caso?**
Si la base de datos se filtra, una contraseña en texto plano queda expuesta de inmediato y compromete también otras cuentas del usuario donde la reutilice. MD5 y SHA-256 son funciones de hash rápidas y de propósito general: fueron diseñadas para verificar integridad, no para proteger contraseñas, por lo que un atacante puede probar miles de millones de combinaciones por segundo con hardware normal (fuerza bruta o tablas precalculadas) y encontrar la contraseña original. bcrypt en cambio es deliberadamente lento y ajustable (salt rounds), lo que vuelve el ataque masivo poco práctico.

**2. ¿Qué es el "salt" en bcrypt y cómo previene los ataques de rainbow table?**
El salt es una cadena aleatoria que bcrypt genera y combina con la contraseña antes de hashear, y que guarda como parte del propio hash resultante. Esto hace que dos usuarios con la misma contraseña obtengan hashes completamente distintos, así que una rainbow table (tabla precalculada de hash → contraseña) ya no sirve, porque tendría que calcularse de nuevo para cada salt único en vez de reutilizarse contra toda la base de datos.

**3. Explica las tres partes de un JWT (header, payload, signature). ¿Por qué la información del payload es legible pero no modificable?**
El header indica el algoritmo de firma y el tipo de token. El payload contiene los datos (claims) como el id del usuario, su rol y las fechas de emisión/expiración. La signature es el resultado de firmar header + payload con un secreto usando el algoritmo indicado. Header y payload solo están codificados en Base64Url, no cifrados, por lo que cualquiera puede leerlos; pero si alguien los modifica, la signature ya no coincide al recalcularla en el servidor con el secreto, y el token se rechaza como inválido.

**4. ¿Cuál es la diferencia entre un access token y un refresh token? ¿Por qué tienen duraciones distintas?**
El access token se envía en cada petición para demostrar que el usuario está autenticado y acceder a rutas protegidas; vive poco tiempo (15 min) para limitar el daño si se roba. El refresh token solo se usa contra el endpoint `/refresh` para obtener un access token nuevo sin pedir credenciales de nuevo, y vive más tiempo (días) porque se usa con menos frecuencia y puede protegerse mejor (cookie HttpOnly + hash en la base + rotación).

**5. ¿Por qué almacenar el JWT en una cookie HttpOnly es más seguro que almacenarlo en localStorage?**
`localStorage` es accesible desde JavaScript, así que cualquier script malicioso inyectado (XSS) puede leer el token y enviarlo a un atacante. Una cookie `httpOnly` no puede leerse ni modificarse desde JavaScript del navegador; solo viaja automáticamente en las peticiones HTTP al servidor, lo que reduce mucho la superficie de robo del token ante un ataque XSS.

**6. ¿Qué es la "rotación de refresh tokens"? ¿Qué problema de seguridad resuelve?**
Cada vez que se usa el endpoint `/refresh`, el refresh token usado se invalida (se reemplaza el hash guardado en la base) y se emite uno nuevo. Así, si un atacante roba un refresh token y lo usa antes que el usuario legítimo, el próximo intento del usuario real con el token viejo fallará, lo que permite detectar el robo; y si el usuario legítimo lo usa primero, el token robado por el atacante queda inservible.

**7. En el middleware de autenticación, ¿qué respuesta debe retornar si el token es válido pero ya expiró?**
Debe retornar `401 Unauthorized`, igual que si el token fuera inválido o no existiera, indicando que la sesión ya no es válida. No debe tratarse como un error 500 ni dejar pasar la petición; el cliente interpreta el 401 como señal de que debe llamar a `/refresh` (o volver a loguearse si el refresh también falló).

**8. ¿Por qué el endpoint de login debe devolver el mismo mensaje de error para "email no encontrado" y "contraseña incorrecta"?**
Si los mensajes fueran distintos, un atacante podría usar el endpoint de login para averiguar qué correos están registrados en el sistema probando uno por uno (user enumeration), incluso sin conocer la contraseña. Devolver siempre "credenciales inválidas" evita filtrar esa información.

**9. ¿Qué hace `{ select: false }` en un campo de Mongoose y para qué se usa en el campo password?**
Excluye ese campo de los resultados por defecto en cualquier `find`/`findOne`, a menos que se pida explícitamente con `.select('+password')`. Se usa en `password` (y en `refreshTokenHash`) para que el hash nunca se devuelva por accidente en una respuesta JSON normal (por ejemplo al listar o consultar un usuario), y solo se traiga cuando el propio servicio de auth lo necesita para comparar credenciales.

**10. ¿Cuántos secretos JWT distintos se usan en el patrón access/refresh y por qué son dos, no uno?**
Se usan dos: `JWT_ACCESS_SECRET` y `JWT_REFRESH_SECRET`. Si fuera un solo secreto, un access token robado (que viaja en más peticiones y es más fácil de interceptar) podría reutilizarse para firmar o pasar por un refresh token válido, o viceversa. Con secretos distintos, un token firmado como access nunca puede verificarse como refresh y al revés, así que comprometer uno de los dos no compromete el otro flujo.