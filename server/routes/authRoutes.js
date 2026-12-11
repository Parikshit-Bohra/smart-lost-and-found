import { Router } from 'express';
import { registerUser, loginUser, getMe } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';
import { registerRules, loginRules } from '../validators/authValidators.js';

const router = Router();

// Register a new user
router.post('/register', registerRules, validate, registerUser);

// Login an existing user
router.post('/login', loginRules, validate, loginUser);

// Get the logged-in user's profile
router.get('/me', protect, getMe);

export default router;
