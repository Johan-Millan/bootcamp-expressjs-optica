import { authService } from '../services/auth.service.js';
import { registerSchema, loginSchema } from '../schemas/auth.schema.js';
import { AppError } from '../errors/AppError.js';
const isProd = process.env.NODE_ENV === 'production';
const accessCookieOptions = {
    httpOnly: true,
    secure: isProd,
    sameSite: 'strict',
    maxAge: 15 * 60 * 1000,
};
const refreshCookieOptions = {
    httpOnly: true,
    secure: isProd,
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
};
export const authController = {
    async register(req, res, next) {
        try {
            const data = registerSchema.parse(req.body);
            const user = await authService.register(data);
            res.status(201).json(user);
        }
        catch (err) {
            next(err);
        }
    },
    async login(req, res, next) {
        try {
            const data = loginSchema.parse(req.body);
            const { user, accessToken, refreshToken } = await authService.login(data);
            res.cookie('accessToken', accessToken, accessCookieOptions);
            res.cookie('refreshToken', refreshToken, refreshCookieOptions);
            res.json(user);
        }
        catch (err) {
            next(err);
        }
    },
    async me(req, res, next) {
        try {
            if (!req.user)
                throw new AppError(401, 'No autenticado');
            const user = await authService.getMe(req.user.id);
            res.json(user);
        }
        catch (err) {
            next(err);
        }
    },
    async refresh(req, res, next) {
        try {
            const { accessToken, refreshToken } = await authService.refresh(req.cookies?.refreshToken);
            res.cookie('accessToken', accessToken, accessCookieOptions);
            res.cookie('refreshToken', refreshToken, refreshCookieOptions);
            res.json({ message: 'Token renovado' });
        }
        catch (err) {
            next(err);
        }
    },
    async logout(req, res, next) {
        try {
            await authService.logout(req.cookies?.refreshToken);
            res.clearCookie('accessToken', accessCookieOptions);
            res.clearCookie('refreshToken', refreshCookieOptions);
            res.json({ message: 'Sesión cerrada' });
        }
        catch (err) {
            next(err);
        }
    },
};
//# sourceMappingURL=auth.controller.js.map