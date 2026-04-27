import { Router } from 'express';
import { login, register, refresh, logout } from '../controllers/authController';

const router = Router();

router.post('/login', login);
router.post('/register', register); // Should be protected in production
router.post('/refresh', refresh);
router.post('/logout', logout);

export default router;
