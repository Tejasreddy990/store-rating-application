import express from 'express';
import { signup, login, changePassword } from '../controllers/authController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();
router.post('/signup', signup);
router.post('/login', login);
router.put('/password', authMiddleware, changePassword);
export default router;
