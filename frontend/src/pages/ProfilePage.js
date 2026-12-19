import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Common/Navbar';
import Footer from '../components/Common/Footer';
import UserProfile from '../components/User/UserProfile';
import EditProfile from '../components/User/EditProfile';
import ChangePassword from '../components/User/ChangePassword';

const ProfilePage = () => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('profile'); // 'profile', 'edit', 'password'

    const handleEditSuccess = () => {
        setActiveTab('profile');
    };

    const handlePasswordSuccess = () => {
        setActiveTab('profile');
    };

    if (!user) {
        return (
            <div className="flex flex-col min-h-screen bg-gray-50">
                <Navbar />
                <main className="flex-grow flex items-center justify-center">
                    <p className="text-xl text-red-600">User data not found. Please log in.</p>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <Navbar />
            <main className="flex-grow container mx-auto p-6 lg:p-12">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">My Profile</h1>
                        <p className="text-gray-600">Manage your account information and preferences</p>
                    </div>

                    {/* Tab Navigation */}
                    <div className="bg-white rounded-lg shadow-md mb-6">
                        <div className="border-b border-gray-200">
                            <nav className="flex -mb-px">
                                <button
                                    onClick={() => setActiveTab('profile')}
                                    className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                                        activeTab === 'profile'
                                            ? 'border-blue-500 text-blue-600'
                                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    }`}
                                >
                                    Profile Overview
                                </button>
                                <button
                                    onClick={() => setActiveTab('edit')}
                                    className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                                        activeTab === 'edit'
                                            ? 'border-blue-500 text-blue-600'
                                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    }`}
                                >
                                    Edit Profile
                                </button>
                                <button
                                    onClick={() => setActiveTab('password')}
                                    className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                                        activeTab === 'password'
                                            ? 'border-blue-500 text-blue-600'
                                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    }`}
                                >
                                    Change Password
                                </button>
                            </nav>
                        </div>
                    </div>

                    {/* Tab Content */}
                    <div>
                        {activeTab === 'profile' && <UserProfile />}
                        {activeTab === 'edit' && (
                            <EditProfile 
                                onCancel={() => setActiveTab('profile')} 
                                onSuccess={handleEditSuccess}
                            />
                        )}
                        {activeTab === 'password' && (
                            <ChangePassword 
                                onCancel={() => setActiveTab('profile')} 
                                onSuccess={handlePasswordSuccess}
                            />
                        )}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default ProfilePage;