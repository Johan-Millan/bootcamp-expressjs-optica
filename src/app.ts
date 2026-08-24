import express from 'express';
import { morganMiddleware } from './config/logger.js';
import glassesRoutes from './routes/glasses.routes.js';
import { notFound } from './middlewares/notFound.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();

app.use(express.json());
app.use(morganMiddleware);

app.use('/api/v1/glasses', glassesRoutes);

// El 404 SIEMPRE va después de las rutas
app.use(notFound);

// El error handler global SIEMPRE va al final
app.use(errorHandler);

export default app;
