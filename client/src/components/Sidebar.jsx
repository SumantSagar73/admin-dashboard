/**
 * Sidebar Component
 * 
 * Professional Sidebar - Clean & Neutral
 */

import { Link, useLocation } from 'react-router-dom';
import { FiGrid, FiUsers, FiPieChart, FiFileText, FiSettings, FiX } from 'react-icons/fi';

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const location = useLocation();

    const navItems = [
        { path: '/dashboard', icon: <FiGrid size={20} />, label: 'Dashboard' },
        { path: '/users', icon: <FiUsers size={20} />, label: 'User Management' },
        { path: '/analytics', icon: <FiPieChart size={20} />, label: 'Analytics' },
        { path: '/reports', icon: <FiFileText size={20} />, label: 'Reports' },
        { path: '/settings', icon: <FiSettings size={20} />, label: 'Settings' }
    ];

    return (
        <>
            {/* Overlay for mobile */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    onClick={toggleSidebar}
                ></div>
            )}

            {/* Sidebar */}
            <aside className={`
                fixed left-0 top-0 h-screen w-64 bg-slate-900 text-white flex flex-col 
                transition-transform duration-200 z-50 shadow-xl
                ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
            `}>
                {/* Header */}
                <div className="h-16 flex items-center justify-between px-6 border-b border-slate-800 bg-slate-900">
                    <div className="flex items-center gap-3">
                        <span className="text-lg font-bold tracking-wide text-white">Admin Panel</span>
                    </div>
                    <button className="md:hidden text-gray-400 hover:text-white" onClick={toggleSidebar}>
                        <FiX size={24} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto py-6 space-y-1">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`
                                    flex items-center gap-3 px-6 py-3 border-l-4 transition-all duration-200 group
                                    ${isActive
                                        ? 'border-primary-500 bg-slate-800 text-white'
                                        : 'border-transparent text-gray-400 hover:bg-slate-800 hover:text-white'
                                    }
                                `}
                                onClick={() => window.innerWidth < 768 && toggleSidebar()}
                            >
                                <span className={`${isActive ? 'text-primary-500' : 'group-hover:text-white'}`}>
                                    {item.icon}
                                </span>
                                <span className="font-medium text-sm">{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                {/* Footer */}
                <div className="p-4 bg-slate-900 border-t border-slate-800">
                    <p className="text-xs text-center text-gray-500">Admin Dashboard v1.0</p>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
