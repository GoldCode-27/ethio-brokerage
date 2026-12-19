import React, { useEffect, useState } from 'react';
import { useAdmin } from '../../hooks/useAdmin';
import LoadingSpinner from '../Common/LoadingSpinner';

const PendingApprovals = () => {
    const { loading, pendingUsers, fetchPendingApprovals, approveUser, rejectUser } = useAdmin();
    const [rejectReason, setRejectReason] = useState('');
    const [showRejectModal, setShowRejectModal] = useState(null);

    useEffect(() => {
        fetchPendingApprovals();
    }, [fetchPendingApprovals]);

    const handleApprove = async (userId) => {
        await approveUser(userId);
    };

    const handleReject = async (userId) => {
        await rejectUser(userId, rejectReason);
        setShowRejectModal(null);
        setRejectReason('');
    };

    if (loading && pendingUsers.length === 0) {
        return <LoadingSpinner />;
    }

    return (
        <div className="p-6">
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900">Pending Approvals</h1>
                <p className="text-gray-600">Review and approve new user registrations</p>
            </div>

            <div className="grid gap-6">
                {pendingUsers.map((user) => (
                    <div key={user._id} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-400">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                            <div className="flex items-center space-x-4 mb-4 md:mb-0">
                                <div className="flex-shrink-0 h-12 w-12 bg-yellow-500 rounded-full flex items-center justify-center">
                                    <span className="text-white font-medium">
                                        {user.fname[0]}{user.lname[0]}
                                    </span>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        {user.fname} {user.lname}
                                    </h3>
                                    <p className="text-gray-600">{user.email}</p>
                                    <p className="text-sm text-gray-500">
                                        Phone: {user.phone} | City: {user.city}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        TIN: {user.tinNumber} | Role: <span className="capitalize">{user.role}</span>
                                    </p>
                                    <p className="text-xs text-gray-400">
                                        Registered: {new Date(user.createdAt).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                            <div className="flex space-x-3">
                                <button
                                    onClick={() => handleApprove(user._id)}
                                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 transition duration-150"
                                >
                                    Approve
                                </button>
                                <button
                                    onClick={() => setShowRejectModal(user._id)}
                                    className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition duration-150"
                                >
                                    Reject
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                {pendingUsers.length === 0 && (
                    <div className="bg-white rounded-lg shadow-md p-8 text-center">
                        <div className="text-green-500 mb-4">
                            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">All Caught Up!</h3>
                        <p className="text-gray-600">There are no pending user approvals at the moment.</p>
                    </div>
                )}
            </div>

            {/* Reject Modal */}
            {showRejectModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Reject User Registration</h3>
                        <p className="text-gray-600 mb-4">Please provide a reason for rejecting this user:</p>
                        <textarea
                            value={rejectReason}
                            onChange={(e) => setRejectReason(e.target.value)}
                            placeholder="Enter rejection reason..."
                            rows="4"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 mb-4"
                        />
                        <div className="flex justify-end space-x-3">
                            <button
                                onClick={() => {
                                    setShowRejectModal(null);
                                    setRejectReason('');
                                }}
                                className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => handleReject(showRejectModal)}
                                disabled={!rejectReason.trim()}
                                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Confirm Reject
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PendingApprovals;