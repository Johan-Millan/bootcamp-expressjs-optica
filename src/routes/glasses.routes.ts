import { Router } from 'express';
import {
  getAllGlasses,
  getGlassById,
  createGlass,
  updateGlass,
  deleteGlass,
} from '../controllers/glasses.controller.js';

const router = Router();

router.get('/', getAllGlasses);
router.get('/:id', getGlassById);
router.post('/', createGlass);
router.put('/:id', updateGlass);
router.delete('/:id', deleteGlass);

export default router;
