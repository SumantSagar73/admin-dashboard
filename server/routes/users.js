/**
 * User Management Routes
 * 
 * Routes for admin user management operations.
 */

const express = require('express');
const router = express.Router();
const {
    getAllUsers,
    getUser,
    updateUserRole,
    toggleUserStatus,
    deleteUser
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/roleMiddleware');

// All user management routes require authentication and admin role
router.use(protect, adminOnly);

// User CRUD routes
router.get('/', getAllUsers);
router.get('/:id', getUser);
router.put('/:id/role', updateUserRole);
router.put('/:id/status', toggleUserStatus);
router.delete('/:id', deleteUser);

module.exports = router;
