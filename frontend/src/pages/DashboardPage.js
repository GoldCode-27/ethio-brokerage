// src/pages/DashboardPage.jsx
import React from 'react';
import Navbar from '../components/Common/Navbar';
import Footer from '../components/Common/Footer';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const DashboardPage = () => {
    const { user } = useAuth();

    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <Navbar />
            <main className="flex-grow container mx-auto p-6 lg:p-12">
                <div className="bg-white rounded-lg shadow-xl p-8">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-6">
                        Welcome to your Dashboard, {user?.fname}!
                    </h1>
                    <p className="text-lg text-gray-700 mb-4">
                        You are logged in as a <span className="font-bold text-blue-600">{user?.role?.toUpperCase()}</span>.
                    </p>
                    <p className="text-gray-600 mb-8">
                        This is your central hub for managing your brokerage activities.
                        Stay tuned for more features!
                    </p>

                    {/* Quick Action Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="bg-blue-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 ease-in-out transform hover:-translate-y-1">
                            <h3 className="text-xl font-semibold text-blue-800 mb-2">View Listings</h3>
                            <p className="text-gray-700 mb-4">Browse available properties and investment opportunities.</p>
                            <button className="px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-150 ease-in-out">
                                Go to Listings
                            </button>
                        </div>

                        <div className="bg-green-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 ease-in-out transform hover:-translate-y-1">
                            <h3 className="text-xl font-semibold text-green-800 mb-2">Manage Profile</h3>
                            <p className="text-gray-700 mb-4">Update your personal information and preferences.</p>
                            <button className="px-5 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition duration-150 ease-in-out">
                                Edit Profile
                            </button>
                        </div>

                        {user?.role === 'broker' && (
                            <div className="bg-yellow-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 ease-in-out transform hover:-translate-y-1">
                                <h3 className="text-xl font-semibold text-yellow-800 mb-2">Add New Property</h3>
                                <p className="text-gray-700 mb-4">List a new property for sale or rent.</p>
                                <button className="px-5 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 transition duration-150 ease-in-out">
                                    Add Property
                                </button>
                            </div>
                        )}

                        {user?.isVerifyOtp === false && (
                            <div className="bg-red-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 ease-in-out transform hover:-translate-y-1 col-span-full md:col-span-1">
                                <h3 className="text-xl font-semibold text-red-800 mb-2">Account Not Verified!</h3>
                                <p className="text-gray-700 mb-4">Please verify your email to unlock full features.</p>
                                <button
                                    onClick={() => { toast.info("Verification OTP sent to your email!"); }}
                                    className="px-5 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition duration-150 ease-in-out"
                                >
                                    Resend Verification OTP
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default DashboardPage;