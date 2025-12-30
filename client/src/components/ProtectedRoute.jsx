/**
 * Protected Route Component
 * 
 * Wraps routes that require authentication and specific roles.
 * Redirects unauthorized users to login page.
 */

import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, requireAdmin = false }) => {
    const { user, loading } = useAuth();

    // Show loading state while checking authentication
    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading...</p>
            </div>
        );
    }

    // Redirect to login if not authenticated
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // Check if admin role is required
    if (requireAdmin && user.role !== 'admin') {
        return (
            <div className="unauthorized-container">
                <h1>403 - Unauthorized</h1>
                <p>You don't have permission to access this page.</p>
                <p>This page is restricted to administrators only.</p>
            </div>
        );
    }

    // User is authenticated and authorized
    return children;
};

export default ProtectedRoute;
