// src/pages/ClientDashboardPage.jsx
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import Navbar from '../components/Common/Navbar';
import Footer from '../components/Common/Footer';

const ClientDashboardPage = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return <div>Loading...</div>;
    }

    // ✅ Redirect non-client users to their respective dashboards
    if (!user) {
        return <Navigate to="/login" replace />;
    }
    if (user.role === 'admin') {
        return <Navigate to="/admin/dashboard" replace />;
    }
    if (user.role === 'broker') {
        return <Navigate to="/broker/dashboard" replace />;
    }

    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <Navbar />
            <main className="flex-grow container mx-auto p-6 lg:p-12">
                <div className="bg-white rounded-lg shadow-xl p-8">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-6">
                        Welcome to Client Dashboard, {user?.fname}!
                    </h1>
                    <p className="text-lg text-gray-700 mb-4">
                        You are logged in as a <span className="font-bold text-blue-600">CLIENT</span>.
                    </p>
                    <p className="text-gray-600 mb-8">
                        Browse properties, save favorites, and manage your transactions.
                    </p>

                    {/* Client-specific features */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="bg-blue-50 p-6 rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold text-blue-800 mb-2">Browse Properties</h3>
                            <p className="text-gray-700 mb-4">Find your perfect property from our listings.</p>
                            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                                View Properties
                            </button>
                        </div>

                        <div className="bg-green-50 p-6 rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold text-green-800 mb-2">My Favorites</h3>
                            <p className="text-gray-700 mb-4">Manage your saved properties.</p>
                            <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
                                View Favorites
                            </button>
                        </div>

                        <div className="bg-purple-50 p-6 rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold text-purple-800 mb-2">My Transactions</h3>
                            <p className="text-gray-700 mb-4">Track your property inquiries and purchases.</p>
                            <button className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700">
                                View Transactions
                            </button>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default ClientDashboardPage;