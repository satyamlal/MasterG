import { Router } from 'express';
import { authController } from '../controllers/authController';
import rateLimit from 'express-rate-limit';

const router = Router();

// Rate limiting for auth routes
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts per window
  message: {
    error: 'Too many authentication attempts, please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Auth routes
router.post('/login', authLimiter, authController.login.bind(authController));
router.post('/register', authLimiter, authController.register.bind(authController));
router.post('/logout', authController.logout.bind(authController));

export default router;