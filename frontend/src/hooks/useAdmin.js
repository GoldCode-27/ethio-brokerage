import { useState, useCallback } from 'react';
import adminService from '../services/adminService';
import { toast } from 'react-toastify';

export const useAdmin = () => {
    const [loading, setLoading] = useState(false);
    const [stats, setStats] = useState(null);
    const [users, setUsers] = useState([]);
    const [pendingUsers, setPendingUsers] = useState([]);

    // Dashboard stats
    const fetchDashboardStats = useCallback(async () => {
        setLoading(true);
        try {
            const res = await adminService.getDashboardStats();
            if (res.success) {
                setStats(res.stats);
            }
            return res;
        } catch (error) {
            console.error('Fetch dashboard stats error:', error);
            toast.error('Failed to load dashboard statistics');
            return { success: false, message: error.response?.data?.message || 'Failed to load stats' };
        } finally {
            setLoading(false);
        }
    }, []);

    // User management
    const fetchAllUsers = useCallback(async (params = {}) => {
        setLoading(true);
        try {
            const res = await adminService.getAllUsers(params);
            if (res.success) {
                setUsers(res.users);
            }
            return res;
        } catch (error) {
            console.error('Fetch users error:', error);
            toast.error('Failed to load users');
            return { success: false, message: error.response?.data?.message || 'Failed to load users' };
        } finally {
            setLoading(false);
        }
    }, []);

    const fetchPendingApprovals = useCallback(async (page = 1, limit = 10) => {
        setLoading(true);
        try {
            const res = await adminService.getPendingApprovals(page, limit);
            if (res.success) {
                setPendingUsers(res.pendingUsers);
            }
            return res;
        } catch (error) {
            console.error('Fetch pending approvals error:', error);
            toast.error('Failed to load pending approvals');
            return { success: false, message: error.response?.data?.message || 'Failed to load pending approvals' };
        } finally {
            setLoading(false);
        }
    }, []);

    const approveUser = useCallback(async (userId, reason = '') => {
        setLoading(true);
        try {
            const res = await adminService.manageUserApproval(userId, 'approve', reason);
            if (res.success) {
                toast.success('User approved successfully');
                // Refresh the lists
                fetchPendingApprovals();
                fetchAllUsers();
            }
            return res;
        } catch (error) {
            console.error('Approve user error:', error);
            toast.error(error.response?.data?.message || 'Failed to approve user');
            return { success: false, message: error.response?.data?.message || 'Failed to approve user' };
        } finally {
            setLoading(false);
        }
    }, [fetchPendingApprovals, fetchAllUsers]);

    const rejectUser = useCallback(async (userId, reason = '') => {
        setLoading(true);
        try {
            const res = await adminService.manageUserApproval(userId, 'reject', reason);
            if (res.success) {
                toast.success('User rejected successfully');
                fetchPendingApprovals();
                fetchAllUsers();
            }
            return res;
        } catch (error) {
            console.error('Reject user error:', error);
            toast.error(error.response?.data?.message || 'Failed to reject user');
            return { success: false, message: error.response?.data?.message || 'Failed to reject user' };
        } finally {
            setLoading(false);
        }
    }, [fetchPendingApprovals, fetchAllUsers]);

    const suspendUser = useCallback(async (userId) => {
        setLoading(true);
        try {
            const res = await adminService.manageUserStatus(userId, 'suspend');
            if (res.success) {
                toast.success('User suspended successfully');
                fetchAllUsers();
            }
            return res;
        } catch (error) {
            console.error('Suspend user error:', error);
            toast.error(error.response?.data?.message || 'Failed to suspend user');
            return { success: false, message: error.response?.data?.message || 'Failed to suspend user' };
        } finally {
            setLoading(false);
        }
    }, [fetchAllUsers]);

    const activateUser = useCallback(async (userId) => {
        setLoading(true);
        try {
            const res = await adminService.manageUserStatus(userId, 'activate');
            if (res.success) {
                toast.success('User activated successfully');
                fetchAllUsers();
            }
            return res;
        } catch (error) {
            console.error('Activate user error:', error);
            toast.error(error.response?.data?.message || 'Failed to activate user');
            return { success: false, message: error.response?.data?.message || 'Failed to activate user' };
        } finally {
            setLoading(false);
        }
    }, [fetchAllUsers]);

    const changeUserRole = useCallback(async (userId, newRole) => {
        setLoading(true);
        try {
            const res = await adminService.updateUserRole(userId, newRole);
            if (res.success) {
                toast.success(`User role updated to ${newRole}`);
                fetchAllUsers();
            }
            return res;
        } catch (error) {
            console.error('Change user role error:', error);
            toast.error(error.response?.data?.message || 'Failed to change user role');
            return { success: false, message: error.response?.data?.message || 'Failed to change user role' };
        } finally {
            setLoading(false);
        }
    }, [fetchAllUsers]);

    const generateReport = useCallback(async (reportType, startDate, endDate) => {
        setLoading(true);
        try {
            const res = await adminService.generateSystemReport(reportType, startDate, endDate);
            if (res.success) {
                toast.success('Report generated successfully');
            }
            return res;
        } catch (error) {
            console.error('Generate report error:', error);
            toast.error(error.response?.data?.message || 'Failed to generate report');
            return { success: false, message: error.response?.data?.message || 'Failed to generate report' };
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        loading,
        stats,
        users,
        pendingUsers,
        fetchDashboardStats,
        fetchAllUsers,
        fetchPendingApprovals,
        approveUser,
        rejectUser,
        suspendUser,
        activateUser,
        changeUserRole,
        generateReport
    };
};