// src/App.js - Update routes
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/Common/ProtectedRoute';
import ToastNotification from './components/Alerts/ToastNotification';

// Auth Components
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import ForgotPassword from './components/Auth/ForgotPassword';
import ResetPassword from './components/Auth/ResetPassword';

// Pages
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import NotFoundPage from './pages/NotFoundPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';

// Role-specific Dashboard Pages
import ClientDashboardPage from './pages/ClientDashboardPage';
import BrokerDashboardPage from './pages/BrokerDashboardPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import UserManagementPage from './pages/UserManagementPage';
import PendingApprovalsPage from './pages/PendingApprovalsPage';
import SystemReportsPage from './pages/SystemReportsPage';

function App() {
    return (
        <Router>
            <AuthProvider>
                <ToastNotification />
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route path="/reset-password-otp" element={<ResetPassword />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/privacy" element={<PrivacyPolicyPage />} />
                    <Route path="/terms" element={<TermsOfServicePage />} />

                    {/* Protected Routes for All Authenticated Users */}
                    <Route element={<ProtectedRoute />}>
                        <Route path="/profile" element={<ProfilePage />} />
                        {/* Role-specific dashboards */}
                        <Route path='/admin/dashboard' element ={<AdminDashboardPage/>}/>
                        <Route path="/client/dashboard" element={<ClientDashboardPage />} />
                        <Route path="/broker/dashboard" element={<BrokerDashboardPage />} />
                    </Route>

                    {/* Admin Only Routes */}
                    <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
                        <Route path="/admin/users" element={<UserManagementPage />} />
                        <Route path="/admin/pending-approvals" element={<PendingApprovalsPage />} />
                        <Route path="/admin/reports" element={<SystemReportsPage />} />
                    </Route>

                    {/* Redirect old dashboard route to appropriate dashboard */}
                    <Route path="/dashboard" element={<Navigate to="/client/dashboard" replace />} />

                    {/* Catch-all for 404 */}
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </AuthProvider>
        </Router>
    );
}

export default App;