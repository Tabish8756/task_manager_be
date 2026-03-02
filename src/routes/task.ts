import Router from 'express';
import { authMiddleware } from '../middleware/authorization';
import { createTask, getTaskDetails } from '../controllers/task';


const router = Router();

router.post('/create', authMiddleware, createTask);
router.get('/details', authMiddleware, getTaskDetails);

export default router;