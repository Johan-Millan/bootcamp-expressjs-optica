import bcrypt from 'bcrypt';
import { usersRepository } from '../repositories/users.repository.js';
import { AppError } from '../errors/AppError.js';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt.js';
const SALT_ROUNDS = 10;
function toSafeUser(user) {
    return { id: user._id, name: user.name, email: user.email, role: user.role };
}
export const authService = {
    async register(data) {
        const existing = await usersRepository.findByEmailWithPassword(data.email);
        if (existing)
            throw new AppError(409, 'Ese email ya está registrado');
        const hashedPassword = await bcrypt.hash(data.password, SALT_ROUNDS);
        const user = await usersRepository.create({ ...data, password: hashedPassword });
        return toSafeUser(user);
    },
    async login(data) {
        const user = await usersRepository.findByEmailWithPassword(data.email);
        if (!user)
            throw new AppError(401, 'Credenciales inválidas');
        const isMatch = await bcrypt.compare(data.password, user.password);
        if (!isMatch)
            throw new AppError(401, 'Credenciales inválidas');
        const payload = { id: String(user._id), email: user.email, role: user.role };
        const accessToken = signAccessToken(payload);
        const refreshToken = signRefreshToken(payload);
        const refreshTokenHash = await bcrypt.hash(refreshToken, SALT_ROUNDS);
        await usersRepository.setRefreshTokenHash(String(user._id), refreshTokenHash);
        return { user: toSafeUser(user), accessToken, refreshToken };
    },
    async refresh(refreshToken) {
        if (!refreshToken)
            throw new AppError(401, 'No hay refresh token');
        let payload;
        try {
            payload = verifyRefreshToken(refreshToken);
        }
        catch {
            throw new AppError(401, 'Refresh token inválido o expirado');
        }
        const user = await usersRepository.findByIdWithRefreshHash(payload.id);
        if (!user || !user.refreshTokenHash)
            throw new AppError(401, 'Sesión no válida');
        const matches = await bcrypt.compare(refreshToken, user.refreshTokenHash);
        if (!matches)
            throw new AppError(401, 'Sesión no válida');
        const newPayload = { id: String(user._id), email: user.email, role: user.role };
        const newAccessToken = signAccessToken(newPayload);
        const newRefreshToken = signRefreshToken(newPayload);
        const newRefreshTokenHash = await bcrypt.hash(newRefreshToken, SALT_ROUNDS);
        await usersRepository.setRefreshTokenHash(String(user._id), newRefreshTokenHash);
        return { accessToken: newAccessToken, refreshToken: newRefreshToken };
    },
    async logout(refreshToken) {
        if (!refreshToken)
            return;
        try {
            const decoded = verifyRefreshToken(refreshToken);
            if (decoded?.id) {
                await usersRepository.setRefreshTokenHash(decoded.id, null);
            }
        }
        catch {
            return;
        }
    },
    async getMe(id) {
        const user = await usersRepository.findById(id);
        if (!user)
            throw new AppError(404, 'Usuario no encontrado');
        return toSafeUser(user);
    },
};
//# sourceMappingURL=auth.service.js.map