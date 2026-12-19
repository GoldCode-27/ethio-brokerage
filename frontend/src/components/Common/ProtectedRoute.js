// // src/components/Common/ProtectedRoute.jsx
// import React from 'react';
// import { Navigate, Outlet } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';
// import LoadingSpinner from './LoadingSpinner'; // We'll create this next

// const ProtectedRoute = ({ allowedRoles }) => {
//     const { isAuthenticated, loading, user } = useAuth();

//     if (loading) {
//         return <LoadingSpinner />; // Show a loading spinner while checking auth status
//     }

//     if (!isAuthenticated) {
//         return <Navigate to="/login" replace />;
//     }

//     // Optional: Role-based access control
//     if (allowedRoles && user && !allowedRoles.includes(user.role)) {
//         return <Navigate to="/unauthorized" replace />; // Redirect to an unauthorized page
//     }

//     return <Outlet />;
// };

// export default ProtectedRoute;
// src/components/Common/ProtectedRoute.jsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

const ProtectedRoute = ({ allowedRoles }) => {
    const { isAuthenticated, loading, user } = useAuth();

    if (loading) {
        return <LoadingSpinner />;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Role-based access control
    if (allowedRoles && user && !allowedRoles.includes(user.role)) {
        return <Navigate to="/unauthorized" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;