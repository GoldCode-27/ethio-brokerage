// // src/services/authService.js
// import api from './api';

// // const authService = {
// //     register: async (userData) => {
// //         const response = await api.post('/auth/register', userData);
// //         return response.data;},
// const authService = {
//     register: async (userData, config = {}) => {
//         const response = await api.post('/auth/register', userData, config);
//         return response.data;
//     },
//     login: async (credentials) => {
//         const response = await api.post('/auth/login', credentials);
//         return response.data;
//     },
//     logout: async () => {
//         const response = await api.post('/auth/logout');
//         return response.data;
//     },
//     sendOtp: async () => {
//         const response = await api.post('/auth/send-verify-otp');
//         return response.data;
//     },
//     verifyOtp: async (otp) => {
//         const response = await api.post('/auth/verify-otp', { otp });
//         return response.data;
//     },
//     sendPasswordResetOtp: async (email) => {
//         const response = await api.post('/auth/send-password-reset-otp', { email });
//         return response.data;
//     },
//     resetPassword: async (otp, newPassword) => {
//         const response = await api.post('/auth/reset-password', { otp, newPassword });
//         return response.data;
//     },
//    getAuthenticatedUser: async () => {
//     const response = await api.get('/users/profile'); // This should point to your user controller
//     return response.data;
// }
// };

// export default authService;

// src/services/authService.js
import api from './api';

const authService = {
    register: async (userData) => {
        // Check if userData is FormData (file upload) or regular object
        if (userData instanceof FormData) {
            // For file uploads - use multipart/form-data
            const response = await api.post('/auth/register', userData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            return response.data;
        } else {
            // For regular JSON data
            const response = await api.post('/auth/register', userData);
            return response.data;
        }
    },
    
    login: async (credentials) => {
        const response = await api.post('/auth/login', credentials);
        return response.data;
    },
    
    logout: async () => {
        const response = await api.post('/auth/logout');
        return response.data;
    },
    
    sendOtp: async () => {
        const response = await api.post('/auth/send-verify-otp');
        return response.data;
    },
    
    verifyOtp: async (otp) => {
        const response = await api.post('/auth/verify-otp', { otp });
        return response.data;
    },
    
    sendPasswordResetOtp: async (email) => {
        const response = await api.post('/auth/send-password-reset-otp', { email });
        return response.data;
    },
    
    resetPassword: async (otp, newPassword) => {
        const response = await api.post('/auth/reset-password', { otp, newPassword });
        return response.data;
    },
    
    getAuthenticatedUser: async () => {
        const response = await api.get('/users/profile');
        return response.data;
    }
};

export default authService;