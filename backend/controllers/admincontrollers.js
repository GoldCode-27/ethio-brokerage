// const User = require('../models/User');
// const Property = require('../models/Property');

// // Get system dashboard stats
// exports.getDashboardStats = async (req, res) => {
//     try {
//         const totalClients = await User.countDocuments({ role: 'client', isActive: true });
//         const totalProperties = await Property.countDocuments();
//         const activeListings = await Property.countDocuments({ status: 'available' });
//         const soldListings = await Property.countDocuments({ status: 'sold' });
        
//         // Recent activities (last 7 days)
//         const sevenDaysAgo = new Date();
//         sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        
//         const newClients = await User.countDocuments({ 
//             role: 'client', 
//             createdAt: { $gte: sevenDaysAgo } 
//         });
        
//         const newProperties = await Property.countDocuments({ 
//             createdAt: { $gte: sevenDaysAgo } 
//         });

//         res.json({
//             success: true,
//             stats: {
//                 totalClients,
//                 totalProperties,
//                 activeListings,
//                 soldListings,
//                 newClients,
//                 newProperties
//             }
//         });
//     } catch (error) {
//         console.error("Get dashboard stats error:", error);
//         res.status(500).json({ success: false, message: "Server error" });
//     }
// };

// // Manage users (suspend/activate)
// exports.manageUser = async (req, res) => {
//     try {
//         const { userId, action } = req.body; // action: 'suspend' or 'activate'
        
//         const user = await User.findById(userId);
//         if (!user) {
//             return res.status(404).json({ success: false, message: "User not found" });
//         }

//         // Prevent modifying admin or broker
//         if (user.role === 'admin' || user.role === 'broker') {
//             return res.status(403).json({ 
//                 success: false, 
//                 message: "Cannot modify admin or broker accounts" 
//             });
//         }

//         if (action === 'suspend') {
//             user.isActive = false;
//             await user.save();
            
//             return res.json({ 
//                 success: true, 
//                 message: "User suspended successfully" 
//             });
//         } else if (action === 'activate') {
//             user.isActive = true;
//             await user.save();
            
//             return res.json({ 
//                 success: true, 
//                 message: "User activated successfully" 
//             });
//         }
        
//     } catch (error) {
//         console.error("Manage user error:", error);
//         res.status(500).json({ success: false, message: "Server error" });
//     }
// };

// // Get all clients for admin
// exports.getAllClients = async (req, res) => {
//     try {
//         const { page = 1, limit = 10, search = '' } = req.query;
        
//         let filter = { role: 'client' };
        
//         if (search) {
//             filter.$or = [
//                 { fname: new RegExp(search, 'i') },
//                 { lname: new RegExp(search, 'i') },
//                 { email: new RegExp(search, 'i') }
//             ];
//         }
        
//         const clients = await User.find(filter)
//             .select('-password')
//             .limit(limit * 1)
//             .skip((page - 1) * limit)
//             .sort({ createdAt: -1 });
            
//         const total = await User.countDocuments(filter);
        
//         res.json({
//             success: true,
//             clients,
//             totalPages: Math.ceil(total / limit),
//             currentPage: page,
//             total
//         });
//     } catch (error) {
//         console.error("Get all clients error:", error);
//         res.status(500).json({ success: false, message: "Server error" });
//     }
// };

const User = require('../models/User');
const Property = require('../models/Property');
const sendEmail = require('../config/nodemailer');

// Get admin dashboard statistics
exports.getDashboardStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalClients = await User.countDocuments({ role: 'client' });
        const totalBrokers = await User.countDocuments({ role: 'broker' });
        const pendingApprovals = await User.countDocuments({ isApproved: false });
        const totalProperties = await Property.countDocuments();
        
        // Recent activities (last 7 days)
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        
        const newUsers = await User.countDocuments({ 
            createdAt: { $gte: sevenDaysAgo } 
        });
        
        const newProperties = await Property.countDocuments({ 
            createdAt: { $gte: sevenDaysAgo } 
        });

        // Property status breakdown
        const availableProperties = await Property.countDocuments({ status: 'available' });
        const pendingProperties = await Property.countDocuments({ status: 'pending' });
        const soldProperties = await Property.countDocuments({ status: 'sold' });
        const rentedProperties = await Property.countDocuments({ status: 'rented' });

        res.json({
            success: true,
            stats: {
                totalUsers,
                totalClients,
                totalBrokers,
                pendingApprovals,
                totalProperties,
                newUsers,
                newProperties,
                propertyStatus: {
                    available: availableProperties,
                    pending: pendingProperties,
                    sold: soldProperties,
                    rented: rentedProperties
                }
            }
        });
    } catch (error) {
        console.error("Get dashboard stats error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Get all users with filtering and pagination
exports.getAllUsers = async (req, res) => {
    try {
        const { 
            page = 1, 
            limit = 10, 
            role, 
            isApproved, 
            search = '',
            sortBy = 'createdAt',
            sortOrder = 'desc'
        } = req.query;
        
        // Build filter object
        let filter = {};
        
        if (role) filter.role = role;
        if (isApproved !== undefined) filter.isApproved = isApproved === 'true';
        
        // Search in name, email, or phone
        if (search) {
            filter.$or = [
                { fname: new RegExp(search, 'i') },
                { lname: new RegExp(search, 'i') },
                { email: new RegExp(search, 'i') },
                { phone: new RegExp(search, 'i') }
            ];
        }
        
        // Sort options
        const sortOptions = {};
        sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1;

        const users = await User.find(filter)
            .select('-password -verifyOtp -resetPasswordOtp') // Exclude sensitive fields
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .sort(sortOptions);
            
        const total = await User.countDocuments(filter);
        
        res.json({
            success: true,
            users,
            totalPages: Math.ceil(total / limit),
            currentPage: parseInt(page),
            total
        });
    } catch (error) {
        console.error("Get all users error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Approve/Reject user
exports.manageUserApproval = async (req, res) => {
    try {
        const { userId, action, reason } = req.body; // action: 'approve' or 'reject'
        
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ 
                success: false, 
                message: "User not found" 
            });
        }

        // Prevent modifying admin accounts
        if (user.role === 'admin') {
            return res.status(403).json({ 
                success: false, 
                message: "Cannot modify admin accounts" 
            });
        }

        if (action === 'approve') {
            user.isApproved = true;
            await user.save();
            
            // Send approval email notification
            const approvalMessage = `
                <h1>Account Approved</h1>
                <p>Dear ${user.fname} ${user.lname},</p>
                <p>Your account has been approved by the administrator.</p>
                <p>You can now access all features of ETHIO-BROKER-M4S.</p>
                <br>
                <p>Thank you for choosing our platform!</p>
                <p>The ETHIO-BROKER-M4S Team</p>
            `;
            
            sendEmail({
                email: user.email,
                subject: 'Account Approved - ETHIO-BROKER-M4S',
                message: approvalMessage
            }).catch(err => {
                console.error(`Error sending approval email:`, err.message);
            });
            
            return res.json({ 
                success: true, 
                message: "User approved successfully",
                user: {
                    id: user._id,
                    fname: user.fname,
                    lname: user.lname,
                    email: user.email,
                    role: user.role,
                    isApproved: user.isApproved
                }
            });
            
        } else if (action === 'reject') {
            user.isApproved = false;
            await user.save();
            
            const rejectionMessage = `
                <h1>Account Registration Not Approved</h1>
                <p>Dear ${user.fname} ${user.lname},</p>
                <p>We regret to inform you that your account registration has not been approved.</p>
                ${reason ? `<p><strong>Reason:</strong> ${reason}</p>` : ''}
                <p>Tin number was Invalid.</p>
                <br>
                <p>The ETHIO-BROKER-M4S Team</p>
            `;
           
            sendEmail({
                email: user.email,
                subject: 'Account Registration Update - ETHIO-BROKER-M4S',
                message: rejectionMessage
            }).catch(err => {
                console.error(`Error sending rejection email:`, err.message);
            });
            
            return res.json({ 
                success: true, 
                message: "User rejected successfully",
                reason: reason || 'No reason provided'
            });
        } else {
            return res.status(400).json({ 
                success: false, 
                message: "Invalid action. Use 'approve' or 'reject'" 
            });
        }
        
    } catch (error) {
        console.error("Manage user approval error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Suspend/Activate user
exports.manageUserStatus = async (req, res) => {
    try {
        const { userId, action } = req.body; // action: 'suspend' or 'activate'
        
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ 
                success: false, 
                message: "User not found" 
            });
        }

        // Prevent modifying admin accounts
        if (user.role === 'admin') {
            return res.status(403).json({ 
                success: false, 
                message: "Cannot modify admin accounts" 
            });
        }

        if (action === 'suspend') {
            user.isLocked = true;
            user.lockUntil = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days
            await user.save();
            
            return res.json({ 
                success: true, 
                message: "User suspended successfully",
                suspendedUntil: user.lockUntil
            });
            
        } else if (action === 'activate') {
            user.isLocked = false;
            user.lockUntil = undefined;
            user.loginAttempts = 0;
            await user.save();
            
            return res.json({ 
                success: true, 
                message: "User activated successfully" 
            });
        } else {
            return res.status(400).json({ 
                success: false, 
                message: "Invalid action. Use 'suspend' or 'activate'" 
            });
        }
        
    } catch (error) {
        console.error("Manage user status error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Update user role
exports.updateUserRole = async (req, res) => {
    try {
        const { userId, newRole } = req.body;
        
        if (!['client', 'broker'].includes(newRole)) {
            return res.status(400).json({ 
                success: false, 
                message: "Invalid role. Use 'client' or 'broker'" 
            });
        }
        
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ 
                success: false, 
                message: "User not found" 
            });
        }

        // Prevent modifying admin accounts and changing to admin
        if (user.role === 'admin' || newRole === 'admin') {
            return res.status(403).json({ 
                success: false, 
                message: "Cannot modify admin role" 
            });
        }

        const oldRole = user.role;
        user.role = newRole;
        
        // Auto-approve when changing to broker role
        if (newRole === 'broker') {
            user.isApproved = true;
        }
        
        await user.save();
        
        return res.json({ 
            success: true, 
            message: `User role updated from ${oldRole} to ${newRole}`,
            user: {
                id: user._id,
                fname: user.fname,
                lname: user.lname,
                email: user.email,
                role: user.role,
                isApproved: user.isApproved
            }
        });
        
    } catch (error) {
        console.error("Update user role error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Get pending approvals
exports.getPendingApprovals = async (req, res) => {
    try {
        const { page = 1, limit = 10 } = req.query;
        
        const pendingUsers = await User.find({ isApproved: false })
            .select('-password -verifyOtp -resetPasswordOtp')
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .sort({ createdAt: -1 });
            
        const total = await User.countDocuments({ isApproved: false });
        
        res.json({
            success: true,
            pendingUsers,
            totalPages: Math.ceil(total / limit),
            currentPage: parseInt(page),
            total
        });
    } catch (error) {
        console.error("Get pending approvals error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Get user details
exports.getUserDetails = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .select('-password -verifyOtp -resetPasswordOtp');
            
        if (!user) {
            return res.status(404).json({ 
                success: false, 
                message: "User not found" 
            });
        }
        
        // Get user's properties if any
        const userProperties = await Property.find({ owner: req.user.id })
            .select('title propertyType transactionType price status createdAt');
            
        res.json({
            success: true,
            user,
            properties: userProperties,
            propertiesCount: userProperties.length
        });
        
    } catch (error) {
        console.error("Get user details error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Bulk approve users
exports.bulkApproveUsers = async (req, res) => {
    try {
        const { userIds } = req.body; // Array of user IDs
        
        if (!Array.isArray(userIds) || userIds.length === 0) {
            return res.status(400).json({ 
                success: false, 
                message: "User IDs array is required" 
            });
        }
        
        const result = await User.updateMany(
            { 
                _id: { $in: userIds },
                role: { $ne: 'admin' } // Don't update admins
            },
            { isApproved: true }
        );
        
        res.json({
            success: true,
            message: `${result.modifiedCount} users approved successfully`,
            modifiedCount: result.modifiedCount
        });
        
    } catch (error) {
        console.error("Bulk approve users error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Generate system reports
exports.generateSystemReport = async (req, res) => {
    try {
        const { reportType, startDate, endDate } = req.body;
        
        let reportData = {};
        const start = startDate ? new Date(startDate) : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000); // Default 30 days
        const end = endDate ? new Date(endDate) : new Date();
        
        switch (reportType) {
            case 'user-registration':
                reportData = await generateUserRegistrationReport(start, end);
                break;
            case 'property-listings':
                reportData = await generatePropertyListingReport(start, end);
                break;
            case 'system-activity':
                reportData = await generateSystemActivityReport(start, end);
                break;
            default:
                return res.status(400).json({ 
                    success: false, 
                    message: "Invalid report type" 
                });
        }
        
        res.json({
            success: true,
            report: {
                type: reportType,
                period: { start, end },
                generatedAt: new Date(),
                data: reportData
            }
        });
        
    } catch (error) {
        console.error("Generate system report error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Helper functions for reports
const generateUserRegistrationReport = async (start, end) => {
    const users = await User.aggregate([
        {
            $match: {
                createdAt: { $gte: start, $lte: end }
            }
        },
        {
            $group: {
                _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
                count: { $sum: 1 },
                roles: {
                    $push: "$role"
                }
            }
        },
        {
            $sort: { _id: 1 }
        }
    ]);
    
    const roleBreakdown = await User.aggregate([
        {
            $match: {
                createdAt: { $gte: start, $lte: end }
            }
        },
        {
            $group: {
                _id: "$role",
                count: { $sum: 1 }
            }
        }
    ]);
    
    return {
        totalRegistrations: users.reduce((sum, day) => sum + day.count, 0),
        dailyRegistrations: users,
        roleBreakdown
    };
};

const generatePropertyListingReport = async (start, end) => {
    const properties = await Property.aggregate([
        {
            $match: {
                createdAt: { $gte: start, $lte: end }
            }
        },
        {
            $group: {
                _id: { 
                    transactionType: "$transactionType",
                    propertyType: "$propertyType"
                },
                count: { $sum: 1 },
                totalValue: { $sum: "$price" }
            }
        }
    ]);
    
    const statusBreakdown = await Property.aggregate([
        {
            $match: {
                createdAt: { $gte: start, $lte: end }
            }
        },
        {
            $group: {
                _id: "$status",
                count: { $sum: 1 }
            }
        }
    ]);
    
    return {
        properties,
        statusBreakdown
    };
};

const generateSystemActivityReport = async (start, end) => {
    const totalUsers = await User.countDocuments({
        createdAt: { $gte: start, $lte: end }
    });
    
    const totalProperties = await Property.countDocuments({
        createdAt: { $gte: start, $lte: end }
    });
    
    const approvedUsers = await User.countDocuments({
        isApproved: true,
        updatedAt: { $gte: start, $lte: end }
    });
    
    return {
        totalUsers,
        totalProperties,
        approvedUsers,
        approvalRate: totalUsers > 0 ? (approvedUsers / totalUsers * 100).toFixed(2) : 0
    };
};