import { useState, useCallback } from 'react';
import userService from '../services/userService';
import { toast } from 'react-toastify';

export const useUser = () => {
    const [loading, setLoading] = useState(false);
    const [user, setUser] = useState(null);

    // Get current user profile
    const fetchCurrentUser = useCallback(async () => {
        setLoading(true);
        try {
            const res = await userService.getCurrentUser();
            if (res.success) {
                setUser(res.user);
            }
            return res;
        } catch (error) {
            console.error('Fetch user profile error:', error);
            toast.error('Failed to load user profile');
            return { success: false, message: error.response?.data?.message || 'Failed to load profile' };
        } finally {
            setLoading(false);
        }
    }, []);

    // Update user profile
    const updateProfile = useCallback(async (profileData) => {
        setLoading(true);
        try {
            const res = await userService.updateProfile(profileData);
            if (res.success) {
                setUser(res.user);
                toast.success('Profile updated successfully');
            }
            return res;
        } catch (error) {
            console.error('Update profile error:', error);
            toast.error(error.response?.data?.message || 'Failed to update profile');
            return { success: false, message: error.response?.data?.message || 'Failed to update profile' };
        } finally {
            setLoading(false);
        }
    }, []);

    // Change password
    const changePassword = useCallback(async (currentPassword, newPassword) => {
        setLoading(true);
        try {
            const res = await userService.changePassword({ currentPassword, newPassword });
            if (res.success) {
                toast.success('Password changed successfully');
            }
            return res;
        } catch (error) {
            console.error('Change password error:', error);
            toast.error(error.response?.data?.message || 'Failed to change password');
            return { success: false, message: error.response?.data?.message || 'Failed to change password' };
        } finally {
            setLoading(false);
        }
    }, []);

    // Get public profile
    const getPublicProfile = useCallback(async (userId) => {
        setLoading(true);
        try {
            const res = await userService.getPublicProfile(userId);
            return res;
        } catch (error) {
            console.error('Get public profile error:', error);
            toast.error('Failed to load user profile');
            return { success: false, message: error.response?.data?.message || 'Failed to load profile' };
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        loading,
        user,
        fetchCurrentUser,
        updateProfile,
        changePassword,
        getPublicProfile
    };
};