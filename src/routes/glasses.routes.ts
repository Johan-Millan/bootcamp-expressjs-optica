import { Router, Request, Response } from 'express';
import * as store from '../store.js';
import { CreateGlassesDto } from '../types.js';

const router = Router();

function validateGlassesData(data: Partial<CreateGlassesDto>): string[] {
  const errors: string[] = [];

  if (!data.name || typeof data.name !== 'string') {
    errors.push('El campo "name" es requerido y debe ser texto');
  }
  if (!data.brand || typeof data.brand !== 'string') {
    errors.push('El campo "brand" es requerido y debe ser texto');
  }
  if (!data.category || typeof data.category !== 'string') {
    errors.push('El campo "category" es requerido y debe ser texto');
  }
  if (data.price === undefined || typeof data.price !== 'number') {
    errors.push('El campo "price" es requerido y debe ser numérico');
  }
  if (data.stock === undefined || typeof data.stock !== 'number') {
    errors.push('El campo "stock" es requerido y debe ser numérico');
  }

  return errors;
}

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
  const data: Partial<CreateGlassesDto> = req.body;
  const errors = validateGlassesData(data);

  if (errors.length > 0) {
    return res.status(400).json({ error: 'Datos inválidos', details: errors });
  }

  const newItem = store.create(data as CreateGlassesDto);
  res.status(201).json(newItem);
});

router.put('/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const data: Partial<CreateGlassesDto> = req.body;
  const errors = validateGlassesData(data);

  if (errors.length > 0) {
    return res.status(400).json({ error: 'Datos inválidos', details: errors });
  }

  const updated = store.update(id, data as CreateGlassesDto);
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
