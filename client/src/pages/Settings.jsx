/**
 * Settings Page
 * 
 * System and profile settings configuration.
 */
import { useState } from 'react';
import AdminLayout from '../components/AdminLayout';
import { FiSave, FiLock, FiUser, FiBell, FiGlobe } from 'react-icons/fi';

const Settings = () => {
    const [activeTab, setActiveTab] = useState('profile');

    return (
        <AdminLayout>
            <div className="max-w-4xl mx-auto">
                <h1 className="text-2xl font-bold text-navy-900 mb-6">Settings</h1>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 min-h-[500px] flex flex-col md:flex-row">
                    {/* Settings Sidebar */}
                    <div className="w-full md:w-64 border-r border-gray-200 bg-gray-50">
                        <nav className="p-4 space-y-1">
                            {[
                                { id: 'profile', label: 'Profile Settings', icon: <FiUser /> },
                                { id: 'security', label: 'Security & Password', icon: <FiLock /> },
                                { id: 'notifications', label: 'Notifications', icon: <FiBell /> },
                                { id: 'general', label: 'General', icon: <FiGlobe /> },
                            ].map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveTab(item.id)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-md transition-colors ${activeTab === item.id
                                        ? 'bg-white text-navy-900 shadow-sm ring-1 ring-gray-200'
                                        : 'text-gray-600 hover:bg-white hover:text-gray-900'
                                        }`}
                                >
                                    {item.icon}
                                    {item.label}
                                </button>
                            ))}
                        </nav>
                    </div>

                    {/* Content Area */}
                    <div className="flex-1 p-8">
                        {activeTab === 'profile' && (
                            <div className="space-y-6 animate-fadeIn">
                                <div>
                                    <h2 className="text-lg font-bold text-gray-900 mb-1">Profile Information</h2>
                                    <p className="text-sm text-gray-500">Update your account details and public profile.</p>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="w-20 h-20 bg-navy-900 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                                            A
                                        </div>
                                        <button className="px-4 py-2 border border-gray-300 rounded text-sm font-medium hover:bg-gray-50">
                                            Change Photo
                                        </button>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                                            <input type="text" defaultValue="Admin" className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-primary-500 outline-none" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                                            <input type="text" defaultValue="User" className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-primary-500 outline-none" />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                            <input type="email" defaultValue="admin@admin.com" className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-primary-500 outline-none" />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Designation</label>
                                            <input type="text" defaultValue="Senior Administrator" className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-primary-500 outline-none" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'security' && (
                            <div className="space-y-6 animate-fadeIn">
                                <div>
                                    <h2 className="text-lg font-bold text-gray-900 mb-1">Security & Password</h2>
                                    <p className="text-sm text-gray-500">Manage your password and security preferences.</p>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                                        <input type="password" placeholder="••••••••" className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-primary-500 outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                                        <input type="password" placeholder="••••••••" className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-primary-500 outline-none" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                                        <input type="password" placeholder="••••••••" className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-primary-500 outline-none" />
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'notifications' && (
                            <div className="space-y-6 animate-fadeIn">
                                <div>
                                    <h2 className="text-lg font-bold text-gray-900 mb-1">Notifications</h2>
                                    <p className="text-sm text-gray-500">Choose what you want to be notified about.</p>
                                </div>
                                <div className="space-y-4">
                                    {['Email Notifications', 'Push Notifications', 'Weekly Reports', 'New User Signups'].map((item, idx) => (
                                        <div key={idx} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
                                            <span className="text-sm font-medium text-gray-700">{item}</span>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input type="checkbox" className="sr-only peer" defaultChecked={idx < 2} />
                                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'general' && (
                            <div className="space-y-6 animate-fadeIn">
                                <div>
                                    <h2 className="text-lg font-bold text-gray-900 mb-1">General Settings</h2>
                                    <p className="text-sm text-gray-500">Configure general system preferences.</p>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Time Zone</label>
                                        <select className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-primary-500 outline-none">
                                            <option>UTC (Coordinated Universal Time)</option>
                                            <option>IST (Indian Standard Time)</option>
                                            <option>EST (Eastern Standard Time)</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
                                        <select className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-primary-500 outline-none">
                                            <option>English (US)</option>
                                            <option>English (UK)</option>
                                            <option>Hindi</option>
                                        </select>
                                    </div>
                                    <div className="flex items-center gap-2 mt-4">
                                        <input type="checkbox" id="maintenance" className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500" />
                                        <label htmlFor="maintenance" className="text-sm text-gray-700">Enable Maintenance Mode</label>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Save Button (Common) */}
                        <div className="pt-6 mt-6 border-t border-gray-100 flex justify-end">
                            <button className="flex items-center gap-2 px-6 py-2 bg-navy-900 text-white rounded font-medium hover:bg-navy-800 transition-colors shadow-sm">
                                <FiSave /> Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default Settings;
