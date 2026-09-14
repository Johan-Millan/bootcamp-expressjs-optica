import jwt from 'jsonwebtoken';
function getEnv(name) {
    const value = process.env[name];
    if (!value)
        throw new Error(`${name} no está definido en las variables de entorno`);
    return value;
}
export function signAccessToken(payload) {
    return jwt.sign(payload, getEnv('JWT_ACCESS_SECRET'), {
        expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN ?? '15m',
    });
}
export function signRefreshToken(payload) {
    return jwt.sign(payload, getEnv('JWT_REFRESH_SECRET'), {
        expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN ?? '7d',
    });
}
export function verifyAccessToken(token) {
    return jwt.verify(token, getEnv('JWT_ACCESS_SECRET'));
}
export function verifyRefreshToken(token) {
    return jwt.verify(token, getEnv('JWT_REFRESH_SECRET'));
}
//# sourceMappingURL=jwt.js.map