import { AppError } from '../errors/AppError.js';
import { ZodError } from 'zod';
export function errorHandler(err, _req, res, _next) {
    if (err instanceof ZodError) {
        res.status(400).json({
            error: 'Error de validación',
            details: err.issues.map((i) => ({ path: i.path.join('.'), message: i.message })),
        });
        return;
    }
    if (err instanceof AppError) {
        res.status(err.statusCode).json({ error: err.message });
        return;
    }
    console.error('❌ Error inesperado:', err);
    res.status(500).json({ error: 'Error interno del servidor' });
}
//# sourceMappingURL=errorHandler.js.map