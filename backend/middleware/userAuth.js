const jwt = require('jsonwebtoken');

const userAuth = async (req, res, next) => {
    // 1. Try to get the token from the HTTP-only cookie (set during login)
    let token = req.cookies.token;
    
    // 2. If no cookie, try to get the token from the Authorization header (e.g., Postman/mobile app)
    if (!token && req.header('Authorization')) {
        token = req.header('Authorization').replace('Bearer ', '');
    }

    if (!token) {
        // This is the error message you were receiving!
        return res.status(401).json({ success: false, message: "Unauthorized: Invalid token (Login required)" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = { 
            id: decoded.id, 
            role: decoded.role 
        };
        
        next();
    } catch (err) {
        console.error("JWT Verification Failed:", err.message);
        res.status(401).json({ success: false, message: "Unauthorized: Invalid token" });
    }
};
module.exports=userAuth;
