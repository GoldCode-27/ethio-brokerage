import api from './api';

const userService = {
    // Get current user profile
    getCurrentUser: async () => {
        const response = await api.get('/users/profile');
        return response.data;
    },

    // Update user profile
    updateProfile: async (profileData) => {
        const response = await api.put('/users/profile', profileData);
        return response.data;
    },

    // Change password
    changePassword: async (passwordData) => {
        const response = await api.put('/users/change-password', passwordData);
        return response.data;
    },

    // Get public user profile (for property listings)
    getPublicProfile: async (userId) => {
        const response = await api.get(`/users/public/${userId}`);
        return response.data;
    }
};

export default userService;