/**
 * Navbar Component
 * 
 * Professional top navigation bar with user profile and mobile toggle.
 */

import { useAuth } from '../context/AuthContext';
import { FiMenu, FiLogOut, FiUser, FiBell, FiSearch } from 'react-icons/fi';

const Navbar = ({ toggleSidebar }) => {
    const { user, logout } = useAuth();

    const handleLogout = () => {
        if (window.confirm('Are you sure you want to logout?')) {
            logout();
        }
    };

    return (
        <nav className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30 px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-all">
            <div className="flex items-center gap-4">
                <button
                    className="p-2 -ml-2 rounded-lg text-slate-500 hover:bg-slate-100 md:hidden focus:ring-2 focus:ring-indigo-500"
                    onClick={toggleSidebar}
                >
                    <FiMenu size={24} />
                </button>

                {/* Search Bar (Hidden on small mobile) */}
                <div className="hidden sm:flex items-center max-w-xs w-full relative">
                    <FiSearch className="absolute left-3 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all placeholder:text-slate-400"
                    />
                </div>
                <h1 className="md:hidden text-lg font-semibold text-slate-800">Dashboard</h1>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
                {/* Notifications */}
                <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full relative transition-colors">
                    <FiBell size={20} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                </button>

                <div className="h-8 w-px bg-slate-200 mx-1 hidden sm:block"></div>

                {/* User Menu */}
                <div className="flex items-center gap-3 pl-1">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-semibold text-slate-800 leading-none">{user?.name || 'User'}</p>
                        <p className="text-xs text-slate-500 mt-1 capitalize">{user?.role || 'Guest'}</p>
                    </div>

                    <div className="relative group">
                        <button className="flex items-center gap-2 focus:outline-none">
                            <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center border-2 border-white shadow-sm text-indigo-600">
                                {user?.role === 'admin' ? <FiUser size={18} /> : <span className="font-bold text-sm">U</span>}
                            </div>
                        </button>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                        title="Logout"
                    >
                        <FiLogOut size={20} />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
