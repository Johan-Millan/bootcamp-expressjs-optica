import express, { Request, Response, NextFunction } from 'express';
import glassesRoutes from './routes/glasses.routes.js';

const app = express();

app.use(express.json());

app.use((req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
  });
  next();
});

app.use('/api/v1/glasses', glassesRoutes);

app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: "ROUTE_NOT_FOUND",
    message: `Ruta ${req.originalUrl} no encontrada`,
  });
});

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({
    error: "INTERNAL_ERROR",
    message: "Error interno del servidor",
  });
});

export default app;