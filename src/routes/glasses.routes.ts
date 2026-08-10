import { Router, Request, Response } from 'express';
import * as store from '../store.js';
import { CreateGlassesDto } from '../types.js';

const router = Router();

router.get('/', (req: Request, res: Response) => {
  res.status(200).json(store.getAll());
});

router.get('/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const item = store.getById(id);
  if (!item) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }
  res.status(200).json(item);
});

router.post('/', (req: Request, res: Response) => {
  const data: CreateGlassesDto = req.body;
  const newItem = store.create(data);
  res.status(201).json(newItem);
});

router.put('/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const data: CreateGlassesDto = req.body;
  const updated = store.update(id, data);
  if (!updated) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }
  res.status(200).json(updated);
});

router.delete('/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const deleted = store.remove(id);
  if (!deleted) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }
  res.status(204).send();
});

export default router;
