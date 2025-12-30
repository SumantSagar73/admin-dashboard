/**
 * Activity Model
 * 
 * Tracks user activities and analytics data such as signups, logins, and sales.
 * Optimized for analytics queries and aggregation pipelines.
 */

const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema(
    {
        // User Reference
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User ID is required'],
            index: true // Index for faster user-based queries
        },

        // Activity Type
        type: {
            type: String,
            enum: {
                values: ['signup', 'login', 'sale', 'logout', 'profile_update'],
                message: 'Type must be signup, login, sale, logout, or profile_update'
            },
            required: [true, 'Activity type is required'],
            index: true // Index for filtering by activity type
        },

        // Amount (for sales transactions)
        amount: {
            type: Number,
            default: 0,
            min: [0, 'Amount cannot be negative'],
            // Only required for 'sale' type activities
            validate: {
                validator: function (value) {
                    // If type is 'sale', amount must be greater than 0
                    if (this.type === 'sale') {
                        return value > 0;
                    }
                    return true;
                },
                message: 'Amount must be greater than 0 for sales'
            }
        },

        // Additional metadata (optional)
        metadata: {
            type: Map,
            of: String,
            default: {}
        },

        // Timestamp
        createdAt: {
            type: Date,
            default: Date.now,
            index: true // Index for time-based queries and sorting
        }
    },
    {
        // Disable automatic timestamps since we're handling createdAt manually
        timestamps: false
    }
);

// Compound indexes for optimized analytics queries
activitySchema.index({ type: 1, createdAt: -1 }); // Filter by type and sort by date
activitySchema.index({ userId: 1, createdAt: -1 }); // User activity timeline
activitySchema.index({ type: 1, userId: 1 }); // User-specific activity type

// Index for date range queries (crucial for analytics)
activitySchema.index({ createdAt: 1, type: 1 });

/**
 * Static method to get activity counts by type
 * @param {Date} startDate - Start date for the query
 * @param {Date} endDate - End date for the query
 * @returns {Promise<Array>} - Array of activity counts grouped by type
 */
activitySchema.statics.getActivityStats = async function (startDate, endDate) {
    return this.aggregate([
        {
            $match: {
                createdAt: {
                    $gte: startDate,
                    $lte: endDate
                }
            }
        },
        {
            $group: {
                _id: '$type',
                count: { $sum: 1 },
                totalAmount: { $sum: '$amount' }
            }
        }
    ]);
};

/**
 * Static method to get daily activity trends
 * @param {number} days - Number of days to look back
 * @returns {Promise<Array>} - Daily activity data
 */
activitySchema.statics.getDailyTrends = async function (days = 30) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    return this.aggregate([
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
                count: { $sum: 1 },
                totalSales: {
                    $sum: {
                        $cond: [{ $eq: ['$type', 'sale'] }, '$amount', 0]
                    }
                }
            }
        },
        {
            $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 }
        }
    ]);
};

// Create and export the Activity model
const Activity = mongoose.model('Activity', activitySchema);

module.exports = Activity;
