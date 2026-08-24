import winston from 'winston';
import morgan, { StreamOptions } from 'morgan';

const isProduction = process.env.NODE_ENV === 'production';
const level = isProduction ? 'warn' : 'http';

const devFormat = winston.format.combine(
  winston.format.colorize(),
  winston.format.timestamp({ format: 'HH:mm:ss' }),
  winston.format.printf(({ timestamp, level, message }) => `[${timestamp}] ${level}: ${message}`)
);

const prodFormat = winston.format.combine(winston.format.timestamp(), winston.format.json());

const transports: winston.transport[] = [new winston.transports.Console()];

if (isProduction) {
  transports.push(new winston.transports.File({ filename: 'logs/error.log', level: 'error' }));
}

export const logger = winston.createLogger({
  level,
  format: isProduction ? prodFormat : devFormat,
  transports,
});

const stream: StreamOptions = {
  write: (message: string) => logger.http(message.trim()),
};

export const morganMiddleware = morgan(isProduction ? 'combined' : 'dev', { stream });
