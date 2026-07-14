import { Router } from 'express';
import * as ctrl from '../../controllers/orderController.js';
import validateBody from '../../middleware/validateBody.js';
import { createOrderSchema } from '../../schemas/orderSchema.js';

const router = Router();

router.get('/', ctrl.getAll);
router.post('/', validateBody(createOrderSchema), ctrl.addOne);

export default router;
