const User = require('../models/User');

// Get current user profile - ESSENTIAL for frontend
exports.getCurrentUser = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password -verifyOtp -resetPasswordOtp');
        
        if (!user) {
            return res.status(404).json({ 
                success: false, 
                message: "User not found" 
            });
        }

        res.json({
            success: true,
            user: {
                id: user._id,
                fname: user.fname,
                lname: user.lname,
                email: user.email,
                phone: user.phone,
                city: user.city,
                tinNumber: user.tinNumber,
                role: user.role,
                isApproved: user.isApproved,
                isVerifyOtp: user.isVerifyOtp,
                isLocked: user.isLocked,
                createdAt: user.createdAt
            }
        });

    } catch (error) {
        console.error("Get current user error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Update user profile
exports.updateProfile = async (req, res) => {
    try {
        const { fname, lname, phone, city } = req.body;
        
        // Validate input
        if (!fname && !lname && !phone && !city) {
            return res.status(400).json({ 
                success: false, 
                message: "At least one field is required to update" 
            });
        }

        const updateData = {};
        if (fname) updateData.fname = fname;
        if (lname) updateData.lname = lname;
        if (phone) updateData.phone = phone;
        if (city) updateData.city = city;

        const user = await User.findByIdAndUpdate(
            req.user.id,
            updateData,
            { new: true, runValidators: true }
        ).select('-password -verifyOtp -resetPasswordOtp');

        res.json({
            success: true,
            message: "Profile updated successfully",
            user: {
                id: user._id,
                fname: user.fname,
                lname: user.lname,
                email: user.email,
                phone: user.phone,
                city: user.city,
                tinNumber: user.tinNumber,
                role: user.role,
                isApproved: user.isApproved,
                isVerifyOtp: user.isVerifyOtp
            }
        });

    } catch (error) {
        console.error("Update profile error:", error);
        
        // Handle validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({ 
                success: false, 
                message: messages.join(', ') 
            });
        }
        
        // Handle duplicate key errors
        if (error.code === 11000) {
            return res.status(400).json({ 
                success: false, 
                message: "Phone number already exists" 
            });
        }
        
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Change password
exports.changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({ 
                success: false, 
                message: "Current password and new password are required" 
            });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({ 
                success: false, 
                message: "New password must be at least 6 characters long" 
            });
        }

        // Get user with password
        const user = await User.findById(req.user.id).select('+password');
        
        // Verify current password
        const bcrypt = require('bcryptjs');
        const isMatch = await bcrypt.compare(currentPassword, user.password);
        
        if (!isMatch) {
            return res.status(400).json({ 
                success: false, 
                message: "Current password is incorrect" 
            });
        }

        // Hash new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        await user.save();

        res.json({
            success: true,
            message: "Password changed successfully"
        });

    } catch (error) {
        console.error("Change password error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Get public user profile (for property listings)
exports.getPublicProfile = async (req, res) => {
    try {
        const user = await User.findById(req.params.userId)
            .select('fname lname phone email city createdAt');
            
        if (!user) {
            return res.status(404).json({ 
                success: false, 
                message: "User not found" 
            });
        }

        res.json({
            success: true,
            user: {
                id: user._id,
                fname: user.fname,
                lname: user.lname,
                phone: user.phone,
                email: user.email,
                city: user.city,
                memberSince: user.createdAt
            }
        });
        
    } catch (error) {
        console.error("Get public profile error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};