/**
 * Analytics Page
 * 
 * Displays charts and statistical data.
 */
import { useEffect, useState } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
    LineChart, Line, PieChart, Pie, Cell
} from 'recharts';
import AdminLayout from '../components/AdminLayout';
import analyticsService from '../services/analyticsService';
import { FiDownload } from 'react-icons/fi';

const Analytics = () => {
    const [data, setData] = useState({
        sales: [],
        users: [],
        status: []
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const [salesData, userGrowth, userStatus] = await Promise.all([
                    analyticsService.getMonthlySales(),
                    analyticsService.getUserGrowth(),
                    analyticsService.getUserStatus()
                ]);

                // Use dummy data for Revenue Overview as requested
                // Revenue Overview is now handling its own dummy data directly in JSX as requested

                const formattedGrowth = userGrowth.map(item => ({
                    // Backend returns 'date' (YYYY-MM-DD) and 'count'
                    name: item.date ? new Date(item.date).toLocaleDateString('default', { day: 'numeric', month: 'short' }) : 'N/A',
                    users: item.count || 0
                }));

                const formattedStatus = userStatus.map(item => ({
                    name: item.status || 'Unknown',
                    value: item.count || 0
                }));

                setData({
                    sales: [], // Unused, using direct dummy data
                    users: formattedGrowth,
                    status: formattedStatus
                });
            } catch (error) {
                console.error("Failed to fetch analytics:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchAnalytics();
    }, []);

    const COLORS = ['#0ea5e9', '#94a3b8', '#f97316']; // Navy/Blue, Grey, Saffron

    return (
        <AdminLayout>
            <div className="max-w-7xl mx-auto space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-navy-900">Analytics Dashboard</h1>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium hover:bg-gray-50 text-gray-700">
                        <FiDownload /> Download Reports
                    </button>
                </div>

                {/* Charts Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* Sales Bar Chart */}
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 min-w-0 min-h-0">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">
                            Revenue Overview (₹)
                        </h2>

                        <div style={{ width: '100%', height: '300px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={[
                                    { name: 'Jan', amt: 45000 },
                                    { name: 'Feb', amt: 52000 },
                                    { name: 'Mar', amt: 48000 },
                                    { name: 'Apr', amt: 61000 },
                                    { name: 'May', amt: 55000 },
                                    { name: 'Jun', amt: 67000 },
                                    { name: 'Jul', amt: 72000 },
                                    { name: 'Aug', amt: 69000 },
                                ]}>
                                    <defs>
                                        <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8} />
                                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                                    <Bar dataKey="amt" fill="url(#colorSales)" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>


                    {/* User Growth Line Chart */}
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 min-w-0">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">User Growth Trends</h2>
                        <div style={{ width: '100%', height: '300px' }}>
                            <ResponsiveContainer width="99%" height="100%">
                                <LineChart data={data.users}>
                                    <defs>
                                        <linearGradient id="colorGrowth" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#f97316" stopOpacity={0.8} />
                                            <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Line type="monotone" dataKey="users" stroke="#f97316" strokeWidth={3} dot={{ r: 4 }} fill="url(#colorGrowth)" />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* User Status Pie Chart */}
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 min-w-0">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">User Status Distribution</h2>
                        <div style={{ width: '100%', height: '300px' }}>
                            <ResponsiveContainer width="99%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={data.status}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        fill="#8884d8"
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {data.status.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend verticalAlign="bottom" height={36} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Quick Stats Table */}
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">Key Performance Indicators</h2>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                                <span className="text-gray-600">Total Revenue (YTD)</span>
                                <span className="font-bold text-navy-900">₹ 85,40,000</span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                                <span className="text-gray-600">Avg. Deal Size</span>
                                <span className="font-bold text-navy-900">₹ 45,000</span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                                <span className="text-gray-600">Conversion Rate</span>
                                <span className="font-bold text-green-600">12.5%</span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                                <span className="text-gray-600">Customer Satisfaction</span>
                                <span className="font-bold text-primary-600">4.8/5.0</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </AdminLayout>
    );
};

export default Analytics;
