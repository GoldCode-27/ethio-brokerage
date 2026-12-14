const express = require('express');
const { requireAdmin } = require('../middleware/roleAuth');
const userAuth = require('../middleware/userAuth');
const {
    getDashboardStats,
    getAllUsers,
    manageUserApproval,
    manageUserStatus,
    updateUserRole,
    getPendingApprovals,
    getUserDetails,
    bulkApproveUsers,
    generateSystemReport
} = require('../controllers/admincontrollers');

const adminRoutes = express.Router();

// Dashboard and analytics
adminRoutes.get('/dashboard/stats',userAuth, requireAdmin, getDashboardStats);
adminRoutes.post('/reports/generate',userAuth, requireAdmin, generateSystemReport);

// User management
adminRoutes.get('/users', userAuth, requireAdmin, getAllUsers);
adminRoutes.get('/users/pending', userAuth, requireAdmin, getPendingApprovals);
adminRoutes.get('/users/:userId', userAuth, requireAdmin, getUserDetails);
adminRoutes.put('/users/approval', userAuth, requireAdmin, manageUserApproval);
adminRoutes.put('/users/status', userAuth, requireAdmin, manageUserStatus);
adminRoutes.put('/users/role', userAuth, requireAdmin, updateUserRole);
adminRoutes.post('/users/bulk-approve', userAuth, requireAdmin, bulkApproveUsers);

module.exports = adminRoutes;