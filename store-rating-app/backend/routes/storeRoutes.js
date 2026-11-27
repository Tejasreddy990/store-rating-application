import express from 'express';
import { listStores } from '../controllers/storeController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { allowRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();
router.get('/', authMiddleware, allowRoles('user'), listStores);
export default router;
