// src/pages/PendingApprovalsPage.jsx
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import Navbar from '../components/Common/Navbar';
import AdminSidebar from '../components/Admin/AdminSidebar';
import PendingApprovals from '../components/Admin/PendingApprovals';

const PendingApprovalsPage = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!user || user.role !== 'admin') {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <Navbar />
            <div className="flex flex-1">
                <AdminSidebar />
                <main className="flex-1 overflow-auto">
                    <PendingApprovals />
                </main>
            </div>
        </div>
    );
};

export default PendingApprovalsPage;