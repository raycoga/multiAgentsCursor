import { Router } from 'express';
import TotalesController from '../controllers/totales.controller';

const router = Router();

router.get('/', TotalesController.getTotales);

export default router;

