// src/pages/BrokerDashboardPage.jsx
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import Navbar from '../components/Common/Navbar';
import Footer from '../components/Common/Footer';

const BrokerDashboardPage = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return <div>Loading...</div>;
    }

    // ✅ Redirect non-broker users to their respective dashboards
    if (!user) {
        return <Navigate to="/login" replace />;
    }
    if (user.role === 'admin') {
        return <Navigate to="/admin/dashboard" replace />;
    }
    if (user.role === 'client') {
        return <Navigate to="/client/dashboard" replace />;
    }

    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <Navbar />
            <main className="flex-grow container mx-auto p-6 lg:p-12">
                <div className="bg-white rounded-lg shadow-xl p-8">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-6">
                        Welcome to Broker Dashboard, {user?.fname}!
                    </h1>
                    <p className="text-lg text-gray-700 mb-4">
                        You are logged in as a <span className="font-bold text-green-600">BROKER</span>.
                    </p>
                    <p className="text-gray-600 mb-8">
                        Manage your property listings, track commissions, and communicate with clients.
                    </p>

                    {/* Broker-specific features */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="bg-green-50 p-6 rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold text-green-800 mb-2">Manage Listings</h3>
                            <p className="text-gray-700 mb-4">Create and manage your property listings.</p>
                            <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
                                My Listings
                            </button>
                        </div>

                        <div className="bg-yellow-50 p-6 rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold text-yellow-800 mb-2">Commissions</h3>
                            <p className="text-gray-700 mb-4">Track your earnings and commissions.</p>
                            <button className="px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700">
                                View Commissions
                            </button>
                        </div>

                        <div className="bg-blue-50 p-6 rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold text-blue-800 mb-2">Client Inquiries</h3>
                            <p className="text-gray-700 mb-4">Manage client communications and inquiries.</p>
                            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                                View Inquiries
                            </button>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default BrokerDashboardPage;