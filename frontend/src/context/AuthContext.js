// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import authService from '../services/authService';
import Cookies from 'js-cookie'; // Used for client-side token presence check
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const loadUser = useCallback(async () => {
        setLoading(true);
        try {
            // Check if token cookie exists before attempting to fetch user
            const token = Cookies.get('token');
            if (token) {
                const res = await authService.getAuthenticatedUser();
                if (res.success) {
                    setUser(res.user);
                    setIsAuthenticated(true);
                } else {
                    // Token might be invalid or expired even if present
                    Cookies.remove('token');
                    setUser(null);
                    setIsAuthenticated(false);
                }
            } else {
                setUser(null);
                setIsAuthenticated(false);
            }
        } catch (error) {
            console.error("Failed to load user:", error);
            Cookies.remove('token'); // Ensure token is cleared on auth error
            setUser(null);
            setIsAuthenticated(false);
            // toast.error("Session expired. Please log in again."); // Consider if this is too aggressive
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadUser();
    }, [loadUser]);

    // const login = async (credentials) => {
    //     setLoading(true);
    //     try {
    //         const res = await authService.login(credentials);
    //         if (res.success) {
    //             setUser(res.user);
    //             setIsAuthenticated(true);
    //             toast.success(res.message);
    //             navigate('/dashboard'); // Or wherever you want to redirect after login
    //         }
    //         return res;
    //     } catch (error) {
    //         console.error("Login error:", error.response?.data?.message || error.message);
    //         toast.error(error.response?.data?.message || "Login failed.");
    //         return { success: false, message: error.response?.data?.message || "Login failed." };
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    // const register = async (userData) => {
    //     setLoading(true);
    //     try {
    //         const res = await authService.register(userData);
    //         if (res.success) {
    //             setUser(res.user);
    //             setIsAuthenticated(true);
    //             toast.success(res.message);
    //             navigate('/dashboard'); // Or wherever you want to redirect after registration
    //         }
    //         return res;
    //     } catch (error) {
    //         console.error("Registration error:", error.response?.data?.message || error.message);
    //         toast.error(error.response?.data?.message || "Registration failed.");
    //         return { success: false, message: error.response?.data?.message || "Registration failed." };
    //     } finally {
    //         setLoading(false);
    //     }
    // };

// src/context/AuthContext.jsx - Update both login and register functions
const login = async (credentials) => {
    setLoading(true);
    try {
        const res = await authService.login(credentials);
        if (res.success) {
            setUser(res.user);
            setIsAuthenticated(true);
            toast.success(res.message);
            
            // ✅ Auto-redirect based on role
            switch (res.user.role) {
                case 'admin':
                    navigate('/admin/dashboard');
                    break;
                case 'broker':
                    navigate('/broker/dashboard');
                    break;
                case 'client':
                default:
                    navigate('/client/dashboard');
                    break;
            }
        }
        return res;
    } catch (error) {
        console.error("Login error:", error.response?.data?.message || error.message);
        toast.error(error.response?.data?.message || "Login failed.");
        return { success: false, message: error.response?.data?.message || "Login failed." };
    } finally {
        setLoading(false);
    }
};

const register = async (userData) => {
    setLoading(true);
    try {
        const res = await authService.register(userData);
        if (res.success) {
            setUser(res.user);
            setIsAuthenticated(true);
            toast.success(res.message);
            
            // ✅ Auto-redirect based on role
            switch (res.user.role) {
                case 'admin':
                    navigate('/admin/dashboard');
                    break;
                case 'broker':
                    navigate('/broker/dashboard');
                    break;
                case 'client':
                default:
                    navigate('/client/dashboard');
                    break;
            }
        }
        return res;
    } catch (error) {
        console.error("Registration error:", error.response?.data?.message || error.message);
        toast.error(error.response?.data?.message || "Registration failed.");
        return { success: false, message: error.response?.data?.message || "Registration failed." };
    } finally {
        setLoading(false);
    }
};
// const register = async (userData) => {
//     setLoading(true);
//     try {
//         // Check if userData is FormData (file upload) or regular object
//         let response;
        
//         if (userData instanceof FormData) {
//             // For file uploads with FormData
//             response = await fetch('/api/auth/register', {
//                 method: 'POST',
//                 body: userData, // FormData will set Content-Type automatically
//                 // Don't set Content-Type header when using FormData - browser does it automatically
//             });
//         } else {
//             // For regular JSON data (fallback)
//             response = await fetch('/api/auth/register', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify(userData),
//             });
//         }

//         const data = await response.json();

//         if (!response.ok) {
//             throw new Error(data.message || 'Registration failed');
//         }

//         if (data.success) {
//             setUser(data.user);
//             setIsAuthenticated(true);
//             toast.success(data.message);
            
//             // ✅ Auto-redirect based on role
//             switch (data.user.role) {
//                 case 'admin':
//                     navigate('/admin/dashboard');
//                     break;
//                 case 'broker':
//                     navigate('/broker/dashboard');
//                     break;
//                 case 'client':
//                 default:
//                     navigate('/client/dashboard');
//                     break;
//             }
//         } else {
//             throw new Error(data.message || 'Registration failed');
//         }
        
//         return data;
//     } catch (error) {
//         console.error("Registration error:", error.message);
//         toast.error(error.message || "Registration failed.");
//         return { success: false, message: error.message || "Registration failed." };
//     } finally {
//         setLoading(false);
//     }
// };

    const logout = async () => {
        setLoading(true);
        try {
            await authService.logout();
            Cookies.remove('token');
            setUser(null);
            setIsAuthenticated(false);
            toast.info("You have been logged out.");
            navigate('/login');
        } catch (error) {
            console.error("Logout error:", error.response?.data?.message || error.message);
            toast.error(error.response?.data?.message || "Logout failed.");
        } finally {
            setLoading(false);
        }
    };

    const value = {
        user,
        isAuthenticated,
        loading,
        login,
        register,
        logout,
        loadUser // Expose loadUser for refreshing user data if needed
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};