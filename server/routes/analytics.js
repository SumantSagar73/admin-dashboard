/**
 * Analytics Routes
 * 
 * Routes for analytics and metrics endpoints.
 */

const express = require('express');
const router = express.Router();
const {
    getDashboardMetrics,
    getUserGrowth,
    getMonthlySales,
    getUserStatus
} = require('../controllers/analyticsController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/roleMiddleware');

// All analytics routes require authentication and admin role
router.use(protect, adminOnly);

// Analytics endpoints
router.get('/metrics', getDashboardMetrics);
router.get('/user-growth', getUserGrowth);
router.get('/monthly-sales', getMonthlySales);
router.get('/user-status', getUserStatus);

module.exports = router;
