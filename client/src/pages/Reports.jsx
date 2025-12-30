/**
 * Reports Page
 * 
 * Reports lists and export functionality.
 */
import { FiFileText, FiDownload, FiFilter } from 'react-icons/fi';
import AdminLayout from '../components/AdminLayout';

const Reports = () => {
    const reports = [
        { id: 1, name: 'Monthly Sales Report - Oct 2024', date: '01 Nov 2024', type: 'PDF', size: '2.4 MB' },
        { id: 2, name: 'User Activity Log - Q3 2024', date: '15 Oct 2024', type: 'CSV', size: '4.1 MB' },
        { id: 3, name: 'Revenue Forecast 2025', date: '10 Oct 2024', type: 'Excel', size: '1.2 MB' },
        { id: 4, name: 'System Performance Audit', date: '05 Oct 2024', type: 'PDF', size: '3.5 MB' },
        { id: 5, name: 'Employee Attendance Report', date: '01 Oct 2024', type: 'Excel', size: '0.8 MB' },
    ];

    return (
        <AdminLayout>
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-navy-900">System Reports</h1>
                        <p className="text-gray-500">View and download generated system reports.</p>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                    {/* Toolbar */}
                    <div className="p-4 border-b border-gray-100 bg-gray-50 flex gap-2">
                        <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-300 rounded text-sm text-gray-700 hover:bg-gray-50">
                            <FiFilter size={14} /> Filter
                        </button>
                        <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-300 rounded text-sm text-gray-700 hover:bg-gray-50">
                            Month: October
                        </button>
                    </div>

                    {/* Table */}
                    <table className="w-full text-left">
                        <thead className="bg-white border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Report Name</th>
                                <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Generated On</th>
                                <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Type</th>
                                <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Size</th>
                                <th className="px-6 py-4 font-semibold text-gray-600 text-sm text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {reports.map((report) => (
                                <tr key={report.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-navy-50 text-navy-600 rounded">
                                                <FiFileText size={18} />
                                            </div>
                                            <span className="font-medium text-gray-800">{report.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600">{report.date}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded ${report.type === 'PDF' ? 'bg-red-50 text-red-700' :
                                                report.type === 'Excel' ? 'bg-green-50 text-green-700' :
                                                    'bg-blue-50 text-blue-700'
                                            }`}>
                                            {report.type}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600">{report.size}</td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center justify-end gap-1 ml-auto">
                                            <FiDownload size={16} /> Download
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
};

export default Reports;
