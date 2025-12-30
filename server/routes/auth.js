/**
 * Authentication Routes
 * 
 * Handles user authentication endpoints:
 * - Register
 * - Login
 * - Get current user
 */

const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const {
    validateRegister,
    validateLogin,
    handleValidationErrors
} = require('../middleware/validator');

// Public routes
router.post('/register', validateRegister, handleValidationErrors, registerUser);
router.post('/login', validateLogin, handleValidationErrors, loginUser);

// Protected routes (requires authentication)
router.get('/me', protect, getMe);

module.exports = router;
