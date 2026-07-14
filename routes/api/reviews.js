import { Router } from 'express';
import * as ctrl from '../../controllers/reviewController.js';
import validateBody from '../../middleware/validateBody.js';
import { createReviewSchema } from '../../schemas/reviewSchema.js';

const router = Router();

router.get('/', ctrl.getAll);
router.post('/', validateBody(createReviewSchema), ctrl.addOne);

export default router;
