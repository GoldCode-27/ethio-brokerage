// import React from 'react';
// import { useAuth } from '../context/AuthContext';
// import { Navigate } from 'react-router-dom';
// import Navbar from '../components/Common/Navbar';
// import AdminSidebar from '../components/Admin/AdminSidebar';
// import AdminDashboard from '../components/Admin/AdminDashboard';

// const AdminDashboardPage = () => {
//     const { user, loading } = useAuth();

//     if (loading) {
//         return <div>Loading...</div>;
//     }

//     if (!user || user.role !== 'admin') {
//         return <Navigate to="/" replace />;
//     }

//     return (
//         <div className="flex flex-col min-h-screen bg-gray-50">
//             <Navbar />
//             <div className="flex flex-1">
//                 <AdminSidebar />
//                 <main className="flex-1 overflow-auto">
//                     <AdminDashboard />
//                 </main>
//             </div>
//         </div>
//     );
// };

// export default AdminDashboardPage;

// src/pages/AdminDashboardPage.jsx
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import Navbar from '../components/Common/Navbar';
import AdminSidebar from '../components/Admin/AdminSidebar';
import AdminDashboard from '../components/Admin/AdminDashboard';

const AdminDashboardPage = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return <div>Loading...</div>;
    }

    // ✅ Redirect non-admin users to their respective dashboards
    if (!user) {
        return <Navigate to="/login" replace />;
    }
    if (user.role === 'client') {
        return <Navigate to="/client/dashboard" replace />;
    }
    if (user.role === 'broker') {
        return <Navigate to="/broker/dashboard" replace />;
    }

    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <Navbar />
            <div className="flex flex-1">
                <AdminSidebar />
                <main className="flex-1 overflow-auto">
                    <AdminDashboard />
                </main>
            </div>
        </div>
    );
};

export default AdminDashboardPage;