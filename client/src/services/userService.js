/**
 * User Service
 * 
 * Handles all user management API calls.
 */

import api from './api';

const userService = {
    /**
     * Get all users with pagination and filters
     * @param {Object} params - Query parameters
     * @returns {Promise} API response
     */
    getAllUsers: async (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        const response = await api.get(`/users?${queryString}`);
        return response.data;
    },

    /**
     * Get single user
     * @param {string} id - User ID
     * @returns {Promise} API response
     */
    getUser: async (id) => {
        const response = await api.get(`/users/${id}`);
        return response.data;
    },

    /**
     * Update user role
     * @param {string} id - User ID
     * @param {string} role - New role (admin/user)
     * @returns {Promise} API response
     */
    updateUserRole: async (id, role) => {
        const response = await api.put(`/users/${id}/role`, { role });
        return response.data;
    },

    /**
     * Toggle user active status
     * @param {string} id - User ID
     * @returns {Promise} API response
     */
    toggleUserStatus: async (id) => {
        const response = await api.put(`/users/${id}/status`);
        return response.data;
    },

    /**
     * Delete user
     * @param {string} id - User ID
     * @returns {Promise} API response
     */
    deleteUser: async (id) => {
        const response = await api.delete(`/users/${id}`);
        return response.data;
    }
};

export default userService;
