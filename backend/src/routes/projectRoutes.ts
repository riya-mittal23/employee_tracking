import { Router } from 'express';
import { getProjects, createProject } from '../controllers/projectController';
import { authenticate, authorize } from '../middleware/authMiddleware';

const router = Router();

router.get('/', authenticate, getProjects);
router.post('/', authenticate, authorize(['admin']), createProject);

export default router;
