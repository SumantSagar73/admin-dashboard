/**
 * Analytics Service
 * 
 * Handles all analytics-related API calls.
 */

import api from './api';

const analyticsService = {
    /**
     * Get dashboard metrics
     * @returns {Promise} API response
     */
    getDashboardMetrics: async () => {
        const response = await api.get('/analytics/metrics');
        return response.data.data;
    },

    /**
     * Get user growth data
     * @param {number} days - Number of days to look back
     * @returns {Promise} API response
     */
    getUserGrowth: async (days = 30) => {
        const response = await api.get(`/analytics/user-growth?days=${days}`);
        return response.data.data;
    },

    /**
     * Get monthly sales data
     * @param {number} months - Number of months to look back
     * @returns {Promise} API response
     */
    getMonthlySales: async (months = 6) => {
        const response = await api.get(`/analytics/monthly-sales?months=${months}`);
        return response.data.data;
    },

    /**
     * Get user status distribution
     * @returns {Promise} API response
     */
    getUserStatus: async () => {
        const response = await api.get('/analytics/user-status');
        return response.data.data;
    }
};

export default analyticsService;
