import express from 'express';
import { ownerDashboard } from '../controllers/ownerController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { allowRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();
router.get('/dashboard', authMiddleware, allowRoles('owner'), ownerDashboard);
export default router;
