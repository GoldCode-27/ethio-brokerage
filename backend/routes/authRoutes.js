// const express = require('express');
// const authController = require('../controllers/authController');
// const userAuth = require('../middleware/userAuth');

// const authRouter = express.Router();

// // Public routes
// authRouter.post('/register', authController.registerUser);
// authRouter.post('/login', authController.loginUser);
// authRouter.post('/logout', authController.logoutUser);

// // Protected routes - require authentication
// // authRouter.post('/send-verify-otp', userAuth, authController.sendVerfyOtp);
// authRouter.post('/send-verify-otp', userAuth, authController.sendVerifyOtp);
// authRouter.post('/verify-otp', userAuth, authController.verifyOtp);
// authRouter.post('/is-authenticate', userAuth, authController.isUserAuthenticated);
// authRouter.post('/send-password-reset-otp', userAuth, authController.sendPasswordResetOtp);
// authRouter.post('/password-reset', userAuth, authController.resetPassword);

// module.exports = authRouter;

const express = require('express');
const authController = require('../controllers/authController');
const userAuth = require('../middleware/userAuth');
const authRouter = express.Router();

// Public routes
authRouter.post('/register', authController.registerUser);
authRouter.post('/login', authController.loginUser);
authRouter.post('/logout', authController.logoutUser);

// Protected routes - require authentication
authRouter.post('/send-verify-otp', userAuth, authController.sendVerfyOtp); // FIXED: sendVerfyOtp → sendVerifyOtp
authRouter.post('/verify-otp', userAuth, authController.verifyOtp);
authRouter.post('/is-authenticate', userAuth, authController.isUserAuthenticated);
authRouter.post('/send-password-reset-otp', userAuth, authController.sendPasswordResetOtp);
authRouter.post('/password-reset', userAuth, authController.resetPassword);

module.exports = authRouter;