import React, { useState } from 'react';
import { useAdmin } from '../../hooks/useAdmin';
import LoadingSpinner from '../Common/LoadingSpinner';

const SystemReports = () => {
    const { loading, generateReport } = useAdmin();
    const [reportType, setReportType] = useState('user-registration');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [reportData, setReportData] = useState(null);

    const handleGenerateReport = async () => {
        const res = await generateReport(reportType, startDate, endDate);
        if (res.success) {
            setReportData(res.report);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString();
    };

    return (
        <div className="p-6">
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900">System Reports</h1>
                <p className="text-gray-600">Generate and view system analytics</p>
            </div>

            {/* Report Generator */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Generate Report</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Report Type</label>
                        <select
                            value={reportType}
                            onChange={(e) => setReportType(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="user-registration">User Registration</option>
                            <option value="property-listings">Property Listings</option>
                            <option value="system-activity">System Activity</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                        <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                        <input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>
                <button
                    onClick={handleGenerateReport}
                    disabled={loading}
                    className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                >
                    {loading ? 'Generating...' : 'Generate Report'}
                </button>
            </div>

            {/* Report Display */}
            {reportData && (
                <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-semibold text-gray-900">
                            {reportData.type === 'user-registration' && 'User Registration Report'}
                            {reportData.type === 'property-listings' && 'Property Listings Report'}
                            {reportData.type === 'system-activity' && 'System Activity Report'}
                        </h3>
                        <span className="text-sm text-gray-500">
                            Generated: {formatDate(reportData.generatedAt)}
                        </span>
                    </div>

                    {reportData.type === 'user-registration' && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="bg-blue-50 p-4 rounded-lg">
                                    <h4 className="text-sm font-medium text-blue-800">Total Registrations</h4>
                                    <p className="text-2xl font-bold text-blue-900">
                                        {reportData.data.totalRegistrations}
                                    </p>
                                </div>
                                <div className="bg-green-50 p-4 rounded-lg">
                                    <h4 className="text-sm font-medium text-green-800">Period</h4>
                                    <p className="text-lg font-semibold text-green-900">
                                        {formatDate(reportData.period.start)} - {formatDate(reportData.period.end)}
                                    </p>
                                </div>
                            </div>
                            
                            <h4 className="font-semibold text-gray-900">Role Breakdown</h4>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {reportData.data.roleBreakdown?.map((role) => (
                                    <div key={role._id} className="bg-gray-50 p-3 rounded-lg">
                                        <span className="capitalize font-medium text-gray-900">{role._id}:</span>
                                        <span className="ml-2 text-gray-600">{role.count}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {reportData.type === 'property-listings' && (
                        <div className="space-y-4">
                            <h4 className="font-semibold text-gray-900">Property Statistics</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                {reportData.data.properties?.map((property, index) => (
                                    <div key={index} className="bg-gray-50 p-4 rounded-lg">
                                        <h5 className="font-medium text-gray-900 capitalize">
                                            {property._id.propertyType} ({property._id.transactionType})
                                        </h5>
                                        <p className="text-sm text-gray-600">Count: {property.count}</p>
                                        <p className="text-sm text-gray-600">
                                            Total Value: ${property.totalValue?.toLocaleString()}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {reportData.type === 'system-activity' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="bg-blue-50 p-4 rounded-lg">
                                <h4 className="text-sm font-medium text-blue-800">Total Users</h4>
                                <p className="text-2xl font-bold text-blue-900">{reportData.data.totalUsers}</p>
                            </div>
                            <div className="bg-green-50 p-4 rounded-lg">
                                <h4 className="text-sm font-medium text-green-800">Total Properties</h4>
                                <p className="text-2xl font-bold text-green-900">{reportData.data.totalProperties}</p>
                            </div>
                            <div className="bg-purple-50 p-4 rounded-lg">
                                <h4 className="text-sm font-medium text-purple-800">Approved Users</h4>
                                <p className="text-2xl font-bold text-purple-900">{reportData.data.approvedUsers}</p>
                            </div>
                            <div className="bg-yellow-50 p-4 rounded-lg">
                                <h4 className="text-sm font-medium text-yellow-800">Approval Rate</h4>
                                <p className="text-2xl font-bold text-yellow-900">{reportData.data.approvalRate}%</p>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default SystemReports;