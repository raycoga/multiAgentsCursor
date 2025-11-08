import { Router } from 'express';
import EgresoController from '../controllers/egresos.controller';

const router = Router();

router.post('/', EgresoController.create);
router.get('/', EgresoController.getAll);
router.get('/:id', EgresoController.getById);
router.put('/:id', EgresoController.update);
router.delete('/:id', EgresoController.delete);

export default router;

