/**
 * JWT Token Generation Utility
 * 
 * Helper function to generate JWT tokens for authenticated users.
 */

const jwt = require('jsonwebtoken');

/**
 * Generate JWT token
 * @param {string} userId - User's MongoDB ObjectId
 * @param {string} role - User's role (admin/user)
 * @returns {string} JWT token
 */
const generateToken = (userId, role) => {
    // Ensure JWT_SECRET is defined
    if (!process.env.JWT_SECRET) {
        throw new Error('JWT_SECRET is not defined in environment variables');
    }

    // Create token payload
    const payload = {
        id: userId,
        role: role
    };

    // Sign and return token
    return jwt.sign(
        payload,
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRE || '24h'
        }
    );
};

module.exports = generateToken;
