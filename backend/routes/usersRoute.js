// const express = require('express');
// const { requireRole } = require('../middleware/roleAuth');
// const {
//     getCurrentUser,
//     updateProfile,
//     changePassword,
//     getPublicProfile
// } = require('../controllers/userController');

// const router = express.Router();
// router.get('/profile', requireRole(['client', 'admin', 'broker']), getCurrentUser);
// router.put('/profile', requireRole(['client', 'admin', 'broker']), updateProfile);
// router.put('/change-password', requireRole(['client', 'admin', 'broker']), changePassword);
// router.get('/public/:userId', getPublicProfile);

// module.exports = router;

const express = require('express');
const userController = require('../controllers/userController');
const { requireRole } = require('../middleware/roleAuth');

const router = express.Router();

// Get current user profile (ESSENTIAL for frontend)
router.get('/profile', requireRole(['client', 'admin', 'broker']), userController.getCurrentUser);

// Update user profile
router.put('/profile', requireRole(['client', 'admin', 'broker']), userController.updateProfile);

// Change password
router.put('/change-password', requireRole(['client', 'admin', 'broker']), userController.changePassword);

// Public route - get user info for property listings
router.get('/public/:userId', userController.getPublicProfile);

module.exports = router;