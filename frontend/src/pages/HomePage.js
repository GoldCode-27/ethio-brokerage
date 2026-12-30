// src/pages/HomePage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Common/Navbar';
import Footer from '../components/Common/Footer'; // We'll create this next

const HomePage = () => {
    const { isAuthenticated, user } = useAuth();

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="relative flex-grow overflow-hidden bg-gradient-to-br from-blue-700 via-blue-500 to-indigo-700 text-white">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_35%)]" />
                <div className="relative mx-auto flex min-h-[520px] max-w-7xl items-center px-6 py-20 sm:px-10">
                    <div className="max-w-3xl">
                        <p className="mb-4 inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">
                            Ethiopia's trusted brokerage platform
                        </p>
                        <h1 className="mb-6 text-4xl font-extrabold leading-tight sm:text-6xl">
                            Connect with confidence.
                            <span className="block text-blue-100">Trade with clarity.</span>
                        </h1>
                        <p className="mb-9 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl">
                            ETHIO-BROKER-M4S brings buyers, sellers, brokers, and administrators together in one secure, easy-to-use marketplace.
                        </p>
                    {!isAuthenticated ? (
                        <div className="flex flex-col gap-4 sm:flex-row">
                            <Link
                                to="/register"
                                className="inline-flex items-center justify-center rounded-xl bg-white px-8 py-3.5 font-bold text-blue-700 shadow-xl transition duration-300 hover:-translate-y-0.5 hover:bg-blue-50 focus:outline-none focus:ring-4 focus:ring-white/50"
                            >
                                Create an account
                            </Link>
                            <Link
                                to="/login"
                                className="inline-flex items-center justify-center rounded-xl border-2 border-white/80 px-8 py-3.5 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-indigo-700 focus:outline-none focus:ring-4 focus:ring-white/50"
                            >
                                Sign in
                            </Link>
                        </div>
                    ) : (
                        <div>
                            <p className="mb-5 text-2xl">Welcome back, <span className="font-bold">{user.fname}.</span></p>
                            <Link
                                to="/dashboard"
                                className="inline-flex items-center justify-center rounded-xl bg-white px-8 py-3.5 font-bold text-indigo-700 shadow-xl transition duration-300 hover:-translate-y-0.5 hover:bg-blue-50 focus:outline-none focus:ring-4 focus:ring-white/50"
                            >
                                Go to Dashboard
                            </Link>
                        </div>
                    )}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default HomePage;