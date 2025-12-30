/**
 * User Model
 * 
 * Defines the schema for users in the admin dashboard system.
 * Includes authentication fields, role-based access, and activity tracking.
 */

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        // Basic Information
        name: {
            type: String,
            required: [true, 'Please provide a name'],
            trim: true,
            maxlength: [50, 'Name cannot be more than 50 characters']
        },

        // Email (used for login)
        email: {
            type: String,
            required: [true, 'Please provide an email'],
            unique: true,
            lowercase: true,
            trim: true,
            match: [
                /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                'Please provide a valid email'
            ]
        },

        // Password (will be hashed before saving)
        password: {
            type: String,
            required: [true, 'Please provide a password'],
            minlength: [6, 'Password must be at least 6 characters'],
            select: false // Don't return password by default in queries
        },

        // Role-Based Access Control
        role: {
            type: String,
            enum: {
                values: ['admin', 'user'],
                message: 'Role must be either admin or user'
            },
            default: 'user'
        },

        // Account Status
        isActive: {
            type: Boolean,
            default: true
        },

        // Activity Tracking
        lastLogin: {
            type: Date,
            default: null
        }
    },
    {
        // Automatically add createdAt and updatedAt fields
        timestamps: true
    }
);

// Indexes for optimized queries
userSchema.index({ email: 1 }); // Index for faster email lookups
userSchema.index({ role: 1 }); // Index for role-based queries
userSchema.index({ isActive: 1 }); // Index for filtering active users
userSchema.index({ createdAt: -1 }); // Index for sorting by registration date

/**
 * Pre-save middleware to hash password before saving
 * Note: Password hashing will be handled in the controller using bcrypt
 * This is just a placeholder comment for future implementation
 */

// Create and export the User model
const User = mongoose.model('User', userSchema);

module.exports = User;
