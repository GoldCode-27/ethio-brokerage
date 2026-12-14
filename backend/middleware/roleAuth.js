const requireRole = (allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ 
                success: false, 
                message: "Authentication required" 
            });
        }
        
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ 
                success: false, 
                message: "Insufficient permissions for this action" 
            });
        }
        
        // Additional check for locked accounts
        if (req.user.isLocked && req.user.lockUntil > new Date()) {
            return res.status(403).json({ 
                success: false, 
                message: "Account is temporarily suspended" 
            });
        }
        
        next();
    };
};

const requireAdmin = requireRole(['admin']);
const requireBroker = requireRole(['broker']);
const requireClient = requireRole(['client']);
const requireAdminOrBroker = requireRole(['admin', 'broker']);

module.exports = {
    requireRole,
    requireAdmin,
    requireBroker,
    requireClient,
    requireAdminOrBroker
};