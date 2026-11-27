import express from 'express';
import { saveRating } from '../controllers/ratingController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { allowRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();
router.put('/:storeId', authMiddleware, allowRoles('user'), saveRating);
export default router;
