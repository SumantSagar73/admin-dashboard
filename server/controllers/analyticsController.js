/**
 * Analytics Controller
 * 
 * Handles analytics and metrics API endpoints with MongoDB aggregation.
 */

const User = require('../models/User');
const Activity = require('../models/Activity');

/**
 * @desc    Get dashboard metrics
 * @route   GET /api/analytics/metrics
 * @access  Private/Admin
 */
const getDashboardMetrics = async (req, res) => {
    try {
        // Total users count
        const totalUsers = await User.countDocuments();

        // Active users count
        const activeUsers = await User.countDocuments({ isActive: true });

        // Get sign-ups in the last 30 days
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const newSignups = await User.countDocuments({
            createdAt: { $gte: thirtyDaysAgo }
        });

        // Get total sales amount
        const salesAggregation = await Activity.aggregate([
            { $match: { type: 'sale' } },
            { $group: { _id: null, total: { $sum: '$amount' } } }
        ]);

        const totalSales = salesAggregation.length > 0 ? salesAggregation[0].total : 0;

        res.status(200).json({
            success: true,
            data: {
                totalUsers,
                activeUsers,
                newSignups,
                totalSales
            }
        });

    } catch (error) {
        console.error('❌ Get Metrics Error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching dashboard metrics',
            error: error.message
        });
    }
};

/**
 * @desc    Get user growth data (for line chart)
 * @route   GET /api/analytics/user-growth
 * @access  Private/Admin
 */
const getUserGrowth = async (req, res) => {
    try {
        const { days = 30 } = req.query;

        const startDate = new Date();
        startDate.setDate(startDate.getDate() - parseInt(days));

        const userGrowth = await User.aggregate([
            {
                $match: {
                    createdAt: { $gte: startDate }
                }
            },
            {
                $group: {
                    _id: {
                        year: { $year: '$createdAt' },
                        month: { $month: '$createdAt' },
                        day: { $dayOfMonth: '$createdAt' }
                    },
                    count: { $sum: 1 }
                }
            },
            {
                $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 }
            },
            {
                $project: {
                    _id: 0,
                    date: {
                        $concat: [
                            { $toString: '$_id.year' },
                            '-',
                            { $toString: '$_id.month' },
                            '-',
                            { $toString: '$_id.day' }
                        ]
                    },
                    count: 1
                }
            }
        ]);

        res.status(200).json({
            success: true,
            data: userGrowth
        });

    } catch (error) {
        console.error('❌ Get User Growth Error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching user growth data',
            error: error.message
        });
    }
};

/**
 * @desc    Get monthly sales data (for bar chart)
 * @route   GET /api/analytics/monthly-sales
 * @access  Private/Admin
 */
const getMonthlySales = async (req, res) => {
    try {
        const { months = 6 } = req.query;

        const startDate = new Date();
        startDate.setMonth(startDate.getMonth() - parseInt(months));

        const monthlySales = await Activity.aggregate([
            {
                $match: {
                    type: 'sale',
                    createdAt: { $gte: startDate }
                }
            },
            {
                $group: {
                    _id: {
                        year: { $year: '$createdAt' },
                        month: { $month: '$createdAt' }
                    },
                    total: { $sum: '$amount' },
                    count: { $sum: 1 }
                }
            },
            {
                $sort: { '_id.year': 1, '_id.month': 1 }
            },
            {
                $project: {
                    _id: 0,
                    month: {
                        $concat: [
                            { $toString: '$_id.year' },
                            '-',
                            {
                                $cond: [
                                    { $lt: ['$_id.month', 10] },
                                    { $concat: ['0', { $toString: '$_id.month' }] },
                                    { $toString: '$_id.month' }
                                ]
                            }
                        ]
                    },
                    total: 1,
                    count: 1
                }
            }
        ]);

        res.status(200).json({
            success: true,
            data: monthlySales
        });

    } catch (error) {
        console.error('❌ Get Monthly Sales Error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching monthly sales data',
            error: error.message
        });
    }
};

/**
 * @desc    Get user status distribution (for pie chart)
 * @route   GET /api/analytics/user-status
 * @access  Private/Admin
 */
const getUserStatus = async (req, res) => {
    try {
        const statusDistribution = await User.aggregate([
            {
                $group: {
                    _id: '$isActive',
                    count: { $sum: 1 }
                }
            },
            {
                $project: {
                    _id: 0,
                    status: {
                        $cond: ['$_id', 'Active', 'Inactive']
                    },
                    count: 1
                }
            }
        ]);

        res.status(200).json({
            success: true,
            data: statusDistribution
        });

    } catch (error) {
        console.error('❌ Get User Status Error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching user status data',
            error: error.message
        });
    }
};

module.exports = {
    getDashboardMetrics,
    getUserGrowth,
    getMonthlySales,
    getUserStatus
};
