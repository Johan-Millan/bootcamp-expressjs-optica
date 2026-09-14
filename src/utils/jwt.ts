import jwt from 'jsonwebtoken';

export interface JwtPayload {
  id: string;
  email: string;
  role: string;
}

function getEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} no está definido en las variables de entorno`);
  return value;
}

export function signAccessToken(payload: JwtPayload): string {
  return jwt.sign(payload, getEnv('JWT_ACCESS_SECRET'), {
    expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN ?? '15m',
  } as jwt.SignOptions);
}

export function signRefreshToken(payload: JwtPayload): string {
  return jwt.sign(payload, getEnv('JWT_REFRESH_SECRET'), {
    expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN ?? '7d',
  } as jwt.SignOptions);
}

export function verifyAccessToken(token: string): JwtPayload {
  return jwt.verify(token, getEnv('JWT_ACCESS_SECRET')) as JwtPayload;
}

export function verifyRefreshToken(token: string): JwtPayload {
  return jwt.verify(token, getEnv('JWT_REFRESH_SECRET')) as JwtPayload;
}