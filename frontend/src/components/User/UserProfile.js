import React from 'react';
import { useAuth } from '../../context/AuthContext';

const UserProfile = () => {
    const { user } = useAuth();

    const getRoleBadgeColor = (role) => {
        switch (role) {
            case 'admin': return 'bg-purple-100 text-purple-800';
            case 'broker': return 'bg-green-100 text-green-800';
            case 'client': return 'bg-blue-100 text-blue-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusBadgeColor = (isVerified, isApproved) => {
        if (isVerified && isApproved) return 'bg-green-100 text-green-800';
        if (!isVerified) return 'bg-yellow-100 text-yellow-800';
        if (!isApproved) return 'bg-red-100 text-red-800';
        return 'bg-gray-100 text-gray-800';
    };

    const getStatusText = (isVerified, isApproved) => {
        if (isVerified && isApproved) return 'Active';
        if (!isVerified) return 'Email Not Verified';
        if (!isApproved) return 'Pending Approval';
        return 'Unknown';
    };

    return (
        <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex flex-col md:flex-row md:items-start md:space-x-6">
                {/* Avatar and Basic Info */}
                <div className="flex flex-col items-center mb-6 md:mb-0">
                    <div className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-blue-500 mb-4">
                        <span className="text-3xl font-medium text-white">
                            {user?.fname?.[0]?.toUpperCase() || 'U'}
                        </span>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 text-center">
                        {user?.fname} {user?.lname}
                    </h2>
                    <div className="flex flex-wrap gap-2 mt-2">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getRoleBadgeColor(user?.role)}`}>
                            {user?.role?.toUpperCase()}
                        </span>
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusBadgeColor(user?.isVerifyOtp, user?.isApproved)}`}>
                            {getStatusText(user?.isVerifyOtp, user?.isApproved)}
                        </span>
                    </div>
                </div>

                {/* User Details */}
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Personal Information */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Personal Information</h3>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-500">Email Address</label>
                            <p className="mt-1 text-lg text-gray-900">{user?.email}</p>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-500">Phone Number</label>
                            <p className="mt-1 text-lg text-gray-900">{user?.phone}</p>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-500">City</label>
                            <p className="mt-1 text-lg text-gray-900">{user?.city}</p>
                        </div>
                    </div>

                    {/* Account Information */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Account Information</h3>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-500">TIN Number</label>
                            <p className="mt-1 text-lg text-gray-900">{user?.tinNumber}</p>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-500">Member Since</label>
                            <p className="mt-1 text-lg text-gray-900">
                                {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                            </p>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-500">Account Status</label>
                            <div className="mt-1 space-y-2">
                                <div className="flex items-center">
                                    <div className={`w-3 h-3 rounded-full mr-2 ${user?.isVerifyOtp ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                                    <span className="text-sm text-gray-700">
                                        Email {user?.isVerifyOtp ? 'Verified' : 'Not Verified'}
                                    </span>
                                </div>
                                <div className="flex items-center">
                                    <div className={`w-3 h-3 rounded-full mr-2 ${user?.isApproved ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                                    <span className="text-sm text-gray-700">
                                        Account {user?.isApproved ? 'Approved' : 'Pending Approval'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex flex-wrap gap-4">
                    <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-150">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Edit Profile
                    </button>
                    
                    <button className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 transition duration-150">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                        Change Password
                    </button>

                    {!user?.isVerifyOtp && (
                        <button className="inline-flex items-center px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition duration-150">
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            Verify Email
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default UserProfile;