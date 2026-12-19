import api from './api';

const adminService = {
    // Dashboard stats
    getDashboardStats: async () => {
        const response = await api.get('/admin/dashboard/stats');
        return response.data;
    },

    // User management
    getAllUsers: async (params = {}) => {
        const response = await api.get('/admin/users', { params });
        return response.data;
    },

    getPendingApprovals: async (page = 1, limit = 10) => {
        const response = await api.get('/admin/users/pending', {
            params: { page, limit }
        });
        return response.data;
    },

    getUserDetails: async (userId) => {
        const response = await api.get(`/admin/users/${userId}`);
        return response.data;
    },

    manageUserApproval: async (userId, action, reason = '') => {
        const response = await api.put('/admin/users/approval', {
            userId, action, reason
        });
        return response.data;
    },

    manageUserStatus: async (userId, action) => {
        const response = await api.put('/admin/users/status', {
            userId, action
        });
        return response.data;
    },

    updateUserRole: async (userId, newRole) => {
        const response = await api.put('/admin/users/role', {
            userId, newRole
        });
        return response.data;
    },

    bulkApproveUsers: async (userIds) => {
        const response = await api.post('/admin/users/bulk-approve', {
            userIds
        });
        return response.data;
    },

    // Reports
    generateSystemReport: async (reportType, startDate, endDate) => {
        const response = await api.post('/admin/reports/generate', {
            reportType, startDate, endDate
        });
        return response.data;
    }
};

export default adminService;