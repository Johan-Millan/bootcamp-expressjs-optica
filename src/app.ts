import express from 'express';
import morgan from 'morgan';
import { categoryRouter } from './routes/category.routes.js';
import { glassesRouter } from './routes/glasses.routes.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { notFound } from './middlewares/notFound.js';

export const app = express();

app.use(express.json());
app.use(morgan('dev'));

app.use('/api/v1/categories', categoryRouter);
app.use('/api/v1/glasses', glassesRouter);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use(notFound);
app.use(errorHandler);
