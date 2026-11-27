import express from 'express';
import { dashboard, getUsers, createUser, getStores, createStore, getUserDetails } from '../controllers/adminController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { allowRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();
router.use(authMiddleware, allowRoles('admin'));
router.get('/dashboard', dashboard);
router.get('/users', getUsers);
router.post('/users', createUser);
router.get('/users/:id', getUserDetails);
router.get('/stores', getStores);
router.post('/stores', createStore);
export default router;
