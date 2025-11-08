import { Router } from 'express';
import IngresoController from '../controllers/ingresos.controller';

const router = Router();

router.post('/', IngresoController.create);
router.get('/', IngresoController.getAll);
router.get('/:id', IngresoController.getById);
router.put('/:id', IngresoController.update);
router.delete('/:id', IngresoController.delete);

export default router;

