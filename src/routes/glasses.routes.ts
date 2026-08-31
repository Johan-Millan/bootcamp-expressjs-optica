import { Router } from 'express';
import { glassesController } from '../controllers/glasses.controller';

const router = Router();
router.get('/', glassesController.list);
router.get('/:id', glassesController.getById);
router.post('/', glassesController.create);
router.put('/:id', glassesController.update);
router.delete('/:id', glassesController.remove);

export default router;