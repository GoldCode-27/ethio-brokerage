// src/pages/SystemReportsPage.jsx
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import Navbar from '../components/Common/Navbar';
import AdminSidebar from '../components/Admin/AdminSidebar';
import SystemReports from '../components/Admin/SystemReports';

const SystemReportsPage = () => {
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
                    <SystemReports />
                </main>
            </div>
        </div>
    );
};

export default SystemReportsPage;