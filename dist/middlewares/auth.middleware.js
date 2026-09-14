import { AppError } from '../errors/AppError.js';
import { verifyAccessToken } from '../utils/jwt.js';
export function authMiddleware(req, _res, next) {
    const token = req.cookies?.accessToken;
    if (!token) {
        throw new AppError(401, 'No autenticado');
    }
    try {
        req.user = verifyAccessToken(token);
        next();
    }
    catch {
        throw new AppError(401, 'Token inválido o expirado');
    }
}
//# sourceMappingURL=auth.middleware.js.map