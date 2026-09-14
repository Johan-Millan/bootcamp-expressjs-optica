import { Router } from 'express';
import { glassesController } from '../controllers/glasses.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
export const glassesRouter = Router();
glassesRouter.use(authMiddleware);
glassesRouter.get('/', glassesController.getAll);
glassesRouter.get('/:id', glassesController.getById);
glassesRouter.post('/', glassesController.create);
glassesRouter.put('/:id', glassesController.update);
glassesRouter.delete('/:id', glassesController.delete);
//# sourceMappingURL=glasses.routes.js.map