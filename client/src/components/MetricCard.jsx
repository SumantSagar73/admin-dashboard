/**
 * Metric Card Component
 * 
 * Clean, solid color cards for professional dashboard (No gradients)
 */

import { FiArrowUp, FiArrowDown, FiMinus } from 'react-icons/fi';

const MetricCard = ({
    title,
    value,
    icon,
    trend,
    trendValue,
    loading = false,
    color = 'navy'
}) => {
    if (loading) {
        return (
            <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-200 animate-pulse">
                <div className="h-4 w-24 bg-gray-100 rounded mb-4"></div>
                <div className="h-8 w-16 bg-gray-100 rounded"></div>
            </div>
        );
    }

    // Professional Solid Colors
    const colors = {
        navy: { iconBg: 'bg-navy-50', iconText: 'text-navy-700' },
        green: { iconBg: 'bg-green-50', iconText: 'text-green-700' },
        orange: { iconBg: 'bg-orange-50', iconText: 'text-orange-700' }, // Saffron
        red: { iconBg: 'bg-red-50', iconText: 'text-red-700' },
    };

    // Fallback
    const theme = colors[color] || colors.navy;

    return (
        <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-200 hover:border-gray-300 transition-colors">
            <div className="flex justify-between items-start mb-2">
                <div className={`p-2.5 rounded-md ${theme.iconBg} ${theme.iconText}`}>
                    {icon}
                </div>
                {trend && (
                    <div className={`flex items-center gap-1 text-xs font-semibold ${trend === 'up' ? 'text-green-600' : 'text-red-600'
                        }`}>
                        {trend === 'up' ? <FiArrowUp size={12} /> : <FiArrowDown size={12} />}
                        <span>{trendValue}</span>
                    </div>
                )}
            </div>
            <div>
                <p className="text-gray-500 text-xs font-medium uppercase tracking-wider">{title}</p>
                <h3 className="text-2xl font-bold text-gray-900 mt-1">{value}</h3>
            </div>
        </div>
    );
};

export default MetricCard;
