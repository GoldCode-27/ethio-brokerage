import React from 'react';
import Navbar from '../components/Common/Navbar';
import Footer from '../components/Common/Footer';

const AboutPage = () => {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <Navbar />
            <main className="flex-grow">
                {/* Hero Section */}
                <div className="bg-blue-600 text-white py-16">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">About ETHIO-BROKER-M4S</h1>
                        <p className="text-xl opacity-90 max-w-2xl mx-auto">
                            Your trusted partner in Ethiopian real estate and property brokerage
                        </p>
                    </div>
                </div>

                {/* Content Section */}
                <div className="container mx-auto px-4 py-16">
                    <div className="max-w-4xl mx-auto">
                        {/* Mission & Vision */}
                        <div className="grid md:grid-cols-2 gap-8 mb-12">
                            <div className="bg-white p-8 rounded-lg shadow-md">
                                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                                <p className="text-gray-600">
                                    To revolutionize the real estate industry in Ethiopia by providing a transparent, 
                                    efficient, and trustworthy platform that connects property seekers with verified 
                                    listings and professional brokers.
                                </p>
                            </div>

                            <div className="bg-white p-8 rounded-lg shadow-md">
                                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                                <p className="text-gray-600">
                                    To become Ethiopia's leading digital brokerage platform, setting new standards 
                                    for property transactions through innovation, integrity, and exceptional service.
                                </p>
                            </div>
                        </div>

                        {/* Our Story */}
                        <div className="bg-white rounded-lg shadow-md p-8 mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
                            <div className="prose prose-lg text-gray-600">
                                <p className="mb-4">
                                    ETHIO-BROKER-M4S was founded in 2024 with a simple yet powerful vision: to transform 
                                    how Ethiopians buy, sell, and rent properties. We recognized the challenges in the 
                                    traditional real estate market and set out to create a solution that benefits everyone.
                                </p>
                                <p className="mb-4">
                                    Our platform brings together cutting-edge technology with deep local market knowledge 
                                    to provide a seamless experience for property seekers, sellers, and brokers alike.
                                </p>
                                <p>
                                    Today, we're proud to be at the forefront of Ethiopia's digital real estate revolution, 
                                    helping thousands of users find their perfect properties while maintaining the highest 
                                    standards of trust and professionalism.
                                </p>
                            </div>
                        </div>

                        {/* Values */}
                        <div className="bg-white rounded-lg shadow-md p-8">
                            <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Values</h2>
                            <div className="grid md:grid-cols-3 gap-6">
                                <div className="text-center">
                                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                        </svg>
                                    </div>
                                    <h4 className="text-xl font-semibold text-gray-900 mb-2">Trust & Transparency</h4>
                                    <p className="text-gray-600">We believe in open, honest communication and verified listings.</p>
                                </div>

                                <div className="text-center">
                                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                    </div>
                                    <h4 className="text-xl font-semibold text-gray-900 mb-2">Innovation</h4>
                                    <p className="text-gray-600">We continuously improve our platform to serve you better.</p>
                                </div>

                                <div className="text-center">
                                    <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                        </svg>
                                    </div>
                                    <h4 className="text-xl font-semibold text-gray-900 mb-2">Community Focus</h4>
                                    <p className="text-gray-600">We're committed to serving the Ethiopian community.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default AboutPage;