/**
 * Dashboard Page
 * 
 * Professional Overview - Indian Corporate Style (Clean, White, Navy)
 */

import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import analyticsService from '../services/analyticsService';
import { FiUsers, FiActivity, FiDollarSign, FiClock, FiCheckCircle } from 'react-icons/fi';
import AdminLayout from '../components/AdminLayout';
import MetricCard from '../components/MetricCard';

const Dashboard = () => {
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [metrics, setMetrics] = useState({
        totalUsers: 0,
        activeUsers: 0,
        newSignups: 0,
        totalSales: 0
    });

    useEffect(() => {
        const fetchMetrics = async () => {
            try {
                const data = await analyticsService.getDashboardMetrics();
                setMetrics({
                    totalUsers: data.totalUsers,
                    activeUsers: data.activeUsers,
                    newSignups: data.newSignups,
                    totalSales: data.totalSales
                });
            } catch (error) {
                console.error("Failed to fetch dashboard metrics:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchMetrics();
    }, []);

    return (
        <AdminLayout>
            <div className="max-w-7xl mx-auto space-y-6 animate-fadeIn">
                {/* Clean Welcome Header - No Gradients */}
                <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-navy-900">Good Morning, {user?.name?.split(' ')[0]}</h1>
                        <p className="text-gray-500 mt-1">Here is what's happening in your business today.</p>
                    </div>
                    <div className="flex gap-3">
                        <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50">
                            Download Report
                        </button>
                        <button className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded hover:bg-primary-700 shadow-sm">
                            + Add New Record
                        </button>
                    </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 transition-all">
                    <MetricCard
                        title="Total Staff"
                        value={loading ? '...' : metrics.totalUsers.toLocaleString()}
                        icon={<FiUsers size={20} />}
                        trend="up"
                        trendValue="+5.2%"
                        loading={loading}
                        color="navy"
                    />
                    <MetricCard
                        title="Active Sessions"
                        value={loading ? '...' : metrics.activeUsers.toLocaleString()}
                        icon={<FiCheckCircle size={20} />}
                        trend="up"
                        trendValue="+2.1%"
                        loading={loading}
                        color="green"
                    />
                    <MetricCard
                        title="Total Revenue"
                        value={loading ? '...' : `₹${metrics.totalSales.toLocaleString()}`}
                        icon={<FiDollarSign size={20} />}
                        trend="up"
                        trendValue="+12.5%"
                        loading={loading}
                        color="orange"
                    />
                    <MetricCard
                        title="Pending Tasks"
                        value={loading ? '...' : '12'}
                        icon={<FiClock size={20} />}
                        trend="down"
                        trendValue="-2"
                        loading={loading}
                        color="red"
                    />
                </div>

                {/* Recent Activity / Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 shadow-sm p-6">
                        <h3 className="font-bold text-gray-800 mb-4 text-lg">System Status</h3>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 bg-gray-50 rounded border border-gray-100">
                                <div>
                                    <p className="font-semibold text-gray-800">Database Server</p>
                                    <p className="text-sm text-gray-500">Mumbai_Region_1</p>
                                </div>
                                <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">Operational</span>
                            </div>
                            <div className="flex items-center justify-between p-4 bg-gray-50 rounded border border-gray-100">
                                <div>
                                    <p className="font-semibold text-gray-800">API Gateway</p>
                                    <p className="text-sm text-gray-500">Latency: 45ms</p>
                                </div>
                                <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">Operational</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
                        <h3 className="font-bold text-gray-800 mb-4 text-lg">Quick Actions</h3>
                        <div className="space-y-2">
                            <button className="w-full text-left p-3 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded flex items-center gap-2">
                                <span className="w-2 h-2 bg-primary-500 rounded-full"></span> Generate Invoice
                            </button>
                            <button className="w-full text-left p-3 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded flex items-center gap-2">
                                <span className="w-2 h-2 bg-navy-500 rounded-full"></span> Add New Staff
                            </button>
                            <button className="w-full text-left p-3 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded flex items-center gap-2">
                                <span className="w-2 h-2 bg-purple-500 rounded-full"></span> Update Policy
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default Dashboard;
