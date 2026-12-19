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
            <main className="flex-grow bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center">
                <div className="text-center p-8 max-w-2xl">
                    <h1 className="text-5xl font-extrabold mb-4 leading-tight">
                        Welcome to ETHIO-BROKER-M4S
                    </h1>
                    <p className="text-xl mb-8 opacity-90">
                        Your trusted platform for online brokerage services in Ethiopia. Connecting buyers and sellers seamlessly.
                    </p>
                    {!isAuthenticated ? (
                        <div className="space-x-4">
                            <Link
                                to="/register"
                                className="inline-block bg-white text-blue-600 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-100 transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white focus:ring-opacity-50"
                            >
                                Get Started
                            </Link>
                            <Link
                                to="/login"
                                className="inline-block border-2 border-white text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-white hover:text-blue-600 transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white focus:ring-opacity-50"
                            >
                                Login
                            </Link>
                        </div>
                    ) : (
                        <div className="space-x-4">
                            <p className="text-2xl mb-4">Hello, <span className="font-bold">{user.fname}!</span></p>
                            <Link
                                to="/dashboard"
                                className="inline-block bg-white text-indigo-600 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-100 transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white focus:ring-opacity-50"
                            >
                                Go to Dashboard
                            </Link>
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default HomePage;