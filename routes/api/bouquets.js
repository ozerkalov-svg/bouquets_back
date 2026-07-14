import { Router } from 'express';
import * as ctrl from '../../controllers/bouquetController.js';
import validateBody from '../../middleware/validateBody.js';
import photoUpload from '../../middleware/photoUpload.js';
import {
  createBouquetSchema,
  updateBouquetSchema,
  patchFavoriteSchema,
} from '../../schemas/bouquetSchema.js';

const router = Router();

router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getOne);
router.post('/', validateBody(createBouquetSchema), ctrl.addOne);
router.put('/:id', validateBody(updateBouquetSchema), ctrl.editOne);
router.delete('/:id', ctrl.removeOne);
router.patch('/:id/favorite', validateBody(patchFavoriteSchema), ctrl.toggleFavorite);
router.patch('/:id/photo', photoUpload.single('photo'), ctrl.uploadPhoto);

export default router;
