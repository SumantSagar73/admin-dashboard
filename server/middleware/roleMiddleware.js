/**
 * Role-Based Authorization Middleware
 * 
 * Checks if authenticated user has the required role to access a route.
 * Must be used after the 'protect' middleware.
 */

/**
 * Authorize specific roles
 * @param  {...string} roles - Allowed roles (e.g., 'admin', 'user')
 * @returns {Function} Middleware function
 */
const authorize = (...roles) => {
    return (req, res, next) => {
        // Check if user exists on request (should be set by protect middleware)
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Not authenticated. Please login first.'
            });
        }

        // Check if user's role is in the allowed roles array
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: `Access denied. This route is restricted to ${roles.join(', ')} only.`,
                userRole: req.user.role,
                requiredRoles: roles
            });
        }

        // User has the required role, proceed to next middleware
        next();
    };
};

/**
 * Admin-only authorization middleware
 * Shorthand for authorize('admin')
 */
const adminOnly = authorize('admin');

module.exports = { authorize, adminOnly };
