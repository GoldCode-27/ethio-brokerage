// // backend/controllers/authController.js
// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');
// const userModel = require('../models/User'); // Assuming this path is correct for your Mongoose User model
// const sendEmail = require('../config/nodemailer'); // Updated import path
// exports.registerUser = async (req, res) => {
//     try {
//         // --- Role Assignment Logic (Admin, Broker, Client) ---
//         let userRole = 'client'; 
//         const userCount = await userModel.countDocuments();
//         if (userCount === 0) {
//             userRole = 'admin'; 
//         } else if (userCount === 1) {
//             userRole = 'broker'; 
//         }

//         const { fname, lname, email, password, phone, city, tinNumber } = req.body;

//         if (!fname || !lname || !email || !password || !phone || !city || !tinNumber) {
//             return res.status(400).json({ success: false, message: "All fields are required" });
//         }
//         const existingUser = await userModel.findOne({ email });
//         if (existingUser) {
//             return res.status(400).json({ success: false, message: "User already exists" });
//         }

//         const hashedPassword = await bcrypt.hash(password, 10);
//         const user = await userModel.create({
//             fname, lname, email, password: hashedPassword, phone, city, tinNumber, role: userRole,
//             isVerifyOtp: false // Initial state is unverified
//         });

//         const registrationMessage = `
//             <h1>Welcome to ETHIO-BROKER-M4S!</h1>
//             <p>Dear ${user.fname} ${user.lname},</p>
//             <p>Your account has been successfully created with the role: <strong>${userRole.toUpperCase()}</strong>.</p>
//             <p>You can now log in using your registered email and password.</p>
//             <br>
//             <p>Thank you for joining us!</p>
//             <p>The ETHIO-BROKER-M4S Team</p>
//         `;

//         // Send welcome email (non-blocking)
//         sendEmail({
//             email: user.email,
//             subject: 'Account Registration Successful',
//             message: registrationMessage 
//         }).catch(err => {
//             console.error(`Error sending welcome email to ${user.email}:`, err.message);
//         });
        
//         const token = jwt.sign({ id: user._id, role: userRole }, process.env.JWT_SECRET, { expiresIn: '1d' });
//         res.cookie('token', token, {
//             httpOnly: true,
//             secure: process.env.NODE_ENV === 'production',
//             sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
//             maxAge: 24 * 60 * 60 * 1000
//         });

//         res.status(201).json({
//             success: true,
//             message: "User registered successfully.",
//             user: { id: user._id, fname: user.fname, lname: user.lname, email: user.email, phone: user.phone, city: user.city, tinNumber: user.tinNumber, role: userRole, isApproved: user.isApproved, isVerifyOtp: user.isVerifyOtp },
//             token
//         });
//     } catch (err) {
//         console.error("Registration function error:", err);
//         res.status(500).json({ success: false, message: "Server error" });
//     }
// };
// exports.loginUser = async (req, res) => {
//     try {
//         const { email, password } = req.body;
//         if (!email || !password) {
//             return res.status(400).json({ success: false, message: "All fields are required" });
//         }
//         // Select password to enable comparison
//         const user = await userModel.findOne({ email }).select('+password');
//         if (!user) {
//             return res.status(400).json({ success: false, message: "Invalid credentials" });
//         }
        
//         const isMatch = await bcrypt.compare(password, user.password);
//         if (!isMatch) {
//             return res.status(400).json({ success: false, message: "Invalid credentials" });
//         }

//         const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
//         res.cookie('token', token, {
//             httpOnly: true,
//             secure: process.env.NODE_ENV === 'production',
//             sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
//             maxAge: 24 * 60 * 60 * 1000
//         });

//         res.status(200).json({
//             success: true,
//             message: `Welcome back, ${user.fname}!`,
//             user: { id: user._id, fname: user.fname, lname: user.lname, email: user.email, phone: user.phone, city: user.city, tinNumber: user.tinNumber, role: user.role, isApproved: user.isApproved, isVerifyOtp: user.isVerifyOtp },
//             token
//         });
//     } catch (err) {
//         console.error("Login function error:", err);
//         res.status(500).json({ success: false, message: "Server error" });
//     }
// };
// exports.logoutUser = async (req, res) => {
//     try {
//         // Clear the token cookie
//         res.clearCookie('token', {
//             httpOnly: true,
//             secure: process.env.NODE_ENV === 'production',
//             sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
//         });
//         res.status(200).json({ success: true, message: "User logged out successfully" });
//     } catch (err) {
//         console.error("Logout function error:", err);
//         res.status(500).json({ success: false, message: "Server error" });
//     }
// };


// exports.sendVerfyOtp = async (req, res) => {
//     try {
//         // --- SECURE: Using ID from verified token ---
//         const user = await userModel.findById(req.user.id); 

//         if (!user) {
//              return res.status(404).json({ success: false, message: "User not found" });
//         }
        
//         if (user.isVerifyOtp) {
//              return res.status(400).json({ success: false, message: "User already verified" });
//         }
    
//         const otp = Math.floor(100000 + Math.random() * 900000).toString();
        
//         user.verifyOtp = otp;
//         user.verifyOtpExpireDate = Date.now() + 10 * 60 * 1000; // 10 minutes expiry
//         await user.save();
        
//         const otpMessage = `
//             <h1>Your Verification OTP</h1>
//             <p>Dear ${user.fname} ${user.lname},</p>
//             <p>Your OTP for account verification is: <strong>${otp}</strong></p>
//             <p>This OTP is valid for 10 minutes.</p>
//             <br>
//             <p>If you did not request this, please ignore this email.</p>
//             <p>The ETHIO-BROKER-M4S Team</p>
//         `;

//         sendEmail({
//             email: user.email,
//             subject: 'Account Verification OTP',
//             message: otpMessage 
//         }).catch(err => {
//             console.error(`Error sending OTP email to ${user.email}:`, err.message);
//         });

//         res.status(200).json({ success: true, message: "OTP sent to email" });
//     } catch (err) {
//         console.error("Send OTP function error:", err);
//         res.status(500).json({ success: false, message: "Server error" });
//     }
// };

// exports.verifyOtp = async (req, res) => {
//     try {
//         // --- SECURE: Using ID from verified token ---
//         const user = await userModel.findById(req.user.id);
//         const { otp } = req.body; 

//         if (!user) {
//              return res.status(404).json({ success: false, message: "User not found" });
//         }

//         if (!otp) {
//             return res.status(400).json({ success: false, message: "OTP is required" });
//         }

//         // 1. Check if OTP matches
//         if (!user.verifyOtp || user.verifyOtp !== otp) {
//             return res.status(400).json({ success: false, message: "Invalid OTP" });
//         }

//         // 2. Check if OTP has expired
//         if (user.verifyOtpExpireDate && user.verifyOtpExpireDate < Date.now()) {
//             // Clear the expired OTP fields
//             user.verifyOtp = undefined;
//             user.verifyOtpExpireDate = undefined;
//             await user.save(); 
//             return res.status(400).json({ success: false, message: "OTP expired" });
//         }

//         // 3. OTP is valid! Mark user as verified
//         user.isVerifyOtp = true; 
//         user.verifyOtp = undefined; 
//         user.verifyOtpExpireDate = undefined;
//         await user.save();

//         res.status(200).json({ success: true, message: "Email verified successfully", isVerifyOtp: user.isVerifyOtp });

//     } catch (err) {
//         console.error("Verify OTP function error:", err);
//         res.status(500).json({ success: false, message: "Server error" });
//     }
// };

// //check user isuserauthenticated
// exports.isUserAuthenticated = async (req, res) => {
//     try {
//         return res.status(200).json({ success: true, message: "User is authenticated", user: req.user });
//     } catch (err) {
//         console.error("Authentication check function error:", err);
//         res.status(500).json({ success: false, message: "Server error" });
//     }

// };

// exports.sendPasswordResetOtp = async (req, res) => {
//     try {
//         const { email} = req.body;
//         if (!email) {
//             return res.status(400).json({ success: false, message: "Email is required" });
//         }
//         const user = await userModel.findOne({ email });
//         if (!user) {
//             // It's a common security practice to return 200/success even if the user isn't found 
//             // to prevent email enumeration, but here we return 404 for clarity based on your initial code structure.
//             return res.status(404).json({ success: false, message: "User not found" });
//         }

//         // Generate and save new OTP
//         const otp = Math.floor(100000 + Math.random() * 900000).toString();
//         user.resetPasswordOtp = otp;
//         user.resetPasswordOtpExpireDate = Date.now() + 10 * 60 * 1000; // 10 minutes expiry
//         await user.save();

//         // Prepare and send email (non-blocking)
//         const otpMessage = `
//             <h1>Password Reset OTP</h1>
//             <p>Dear ${user.fname} ${user.lname},</p>
//             <p>Your OTP for password reset verification is: <strong>${otp}</strong></p>
//             <p>This OTP is valid for 10 minutes.</p>
//             <br>
//             <p>If you did not request a password reset, please ignore this email.</p>
//             <p>The ETHIO-BROKER-M4S Team</p>
//         `;

//             sendEmail({
//                 email: user.email,
//                 subject: 'Password Reset Verification OTP',
//                 message: otpMessage 
//             }).catch(err => {
//                 console.error(`Error sending password reset OTP to ${user.email}:`, err.message);
//             });
    
//             res.status(200).json({ success: true, message: "Password reset OTP sent to email" });
//         } catch (err) {
//             console.error("Send password reset OTP function error:", err);
//             res.status(500).json({ success: false, message: "Server error" });
//         }
//     };

        
//     //reset password
//     exports.resetPassword = async (req, res) => {
//     try {
//         const {  otp, newPassword } = req.body;
//         if (!otp || !newPassword) {
//             return res.status(400).json({ success: false, message: "All fields are required" });
//         }
//         const user = await userModel.findOne({ resetPasswordOtp: otp }).select('+password');
//         if (!user) {
//             return res.status(404).json({ success: false, message: "Invalid OTP" });
//         }
//         if (user.resetPasswordOtpExpireDate < Date.now()) {
//             user.resetPasswordOtp = undefined;
//             user.resetPasswordOtpExpireDate = undefined;
//             await user.save();
//             return res.status(400).json({ success: false, message: "OTP expired" });
//         }
//         const hashedPassword = await bcrypt.hash(newPassword, 10);
//         user.password = hashedPassword;
//         user.resetPasswordOtp = undefined;
//         user.resetPasswordOtpExpireDate = undefined;
//         await user.save();
//         res.status(200).json({ success: true, message: "Password reset successfully" });
//     } catch (err) {
//         console.error("Reset password function error:", err);
//         res.status(500).json({ success: false, message: "Server error" });
//     }
// };


// // // backend/controllers/authController.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userModel = require('../models/User');
const sendEmail = require('../config/nodemailer');

exports.registerUser = async (req, res) => {
    try {
        const { fname, lname, email, password, phone, city, tinNumber } = req.body;

        // 1. Robust Input Validation
        if (!fname || !lname || !email || !password || !phone || !city || !tinNumber) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        // Apply trimming to all relevant string inputs
        const trimmedEmail = email.trim();
        const trimmedFname = fname.trim();
        const trimmedLname = lname.trim();
        const trimmedCity = city.trim();
        const trimmedTinNumber = tinNumber.trim();
        const trimmedPhone = phone.trim();

        // Schema's 'match' validators will handle format, but a client-side check is still good
        // for immediate feedback. For brevity, I'll rely on schema for backend format validation here.

        // 2. Check for existing user (using the trimmed email)
        const existingUser = await userModel.findOne({ email: trimmedEmail });
        if (existingUser) {
            return res.status(400).json({ success: false, message: "User with this email already exists" });
        }

        // 3. Hash Password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 4. Create User
        // Note: 'role', 'isApproved', 'tinVerified' are intentionally omitted here.
        // They will be automatically set by the pre('save') middleware in the schema.
        // 'isVerified' also has a default of false in the schema.
        const user = await userModel.create({
            fname: trimmedFname,
            lname: trimmedLname,
            email: trimmedEmail,
            password: hashedPassword, // Store hashed password
            phone: trimmedPhone,
            city: trimmedCity,
            tinNumber: trimmedTinNumber,
            // role, isApproved, tinVerified, isVerified are handled by schema's pre-save middleware/defaults
        });

        // Defensive check, though userModel.create typically throws on failure
        if (!user) {
            return res.status(500).json({ success: false, message: "Failed to create user in database." });
        }

        const registrationMessage = `
            <h1>Welcome to ETHIO-BROKER-M4S!</h1>
            <p>Dear ${user.fname} ${user.lname},</p>
            <p>Your account has been successfully created with the role: <strong>${user.role ? user.role.toUpperCase() : 'UNKNOWN'}</strong>.</p>
            <p>You can now log in using your registered email and password.</p>
            <br>
            <p>Thank for joining us!</p>
            <p>The ETHIO-BROKER-M4S Team</p>
        `;

        // 5. Send Welcome Email (with error handling)
        try {
            await sendEmail({
                email: user.email,
                subject: 'Account Registration Successful',
                message: registrationMessage
            });
            console.log(`Welcome email sent to ${user.email}`);
        } catch (emailErr) {
            console.error("Error sending welcome email (non-critical for registration success):", emailErr);
            // Decide if email failure should prevent successful registration response.
            // For now, it logs and proceeds as registration (account creation) is successful.
        }

        // 6. Generate JWT Token
        if (!process.env.JWT_SECRET) {
            console.error("JWT_SECRET is not defined in environment variables!");
            return res.status(500).json({ success: false, message: "Server configuration error (JWT_SECRET missing)." });
        }
        // Use the role that was actually assigned by the pre('save') middleware
        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

        // 7. Set Cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 24 * 60 * 60 * 1000 // 1 day
        });

        // 8. Send Success Response
        res.status(201).json({
            success: true,
            message: "User registered successfully.",
            user: {
                id: user._id,
                fname: user.fname,
                lname: user.lname,
                email: user.email,
                phone: user.phone,
                city: user.city,
                tinNumber: user.tinNumber,
                role: user.role, // Return the role assigned by the schema
                isApproved: user.isApproved, // Return the isApproved assigned by the schema
                isVerified: user.isVerified, // Return the isVerified (default: false)
                tinVerified: user.tinVerified, // Return the tinVerified assigned by the schema
                profileCompleted: user.profileCompleted, // Default: false
                registrationStep: user.registrationStep // Default: 1
            },
            token
        });

    } catch (err) {
        console.error("Registration function error:", err);

        // Handle specific Mongoose/MongoDB errors for better client feedback
        if (err.name === 'ValidationError') {
            const messages = Object.values(err.errors).map(val => val.message);
            return res.status(400).json({ success: false, message: messages.join(', ') });
        }
        if (err.code === 11000) { // Duplicate key error (e.g., email or tinNumber already exists)
            const field = Object.keys(err.keyValue)[0];
            const value = err.keyValue[field];
            return res.status(400).json({ success: false, message: `A user with this ${field} '${value}' already exists.` });
        }

        res.status(500).json({ success: false, message: "Server error during registration. Please try again later." });
    }
};

// exports.registerUser = async (req, res) => {
//     try {
        

//         const { fname, lname, email, password, phone, city, tinNumber } = req.body;

//         if (!fname || !lname || !email || !password || !phone || !city || !tinNumber) {
//             return res.status(400).json({ success: false, message: "All fields are required" });
//         }
//         const existingUser = await userModel.findOne({ email });
//         if (existingUser) {
//             return res.status(400).json({ success: false, message: "User already exists" });
//         }

//         const hashedPassword = await bcrypt.hash(password, 10);
//         const user = await userModel.create({
//             fname, lname, email, password: hashedPassword, phone, city, tinNumber,
//             isVerifyOtp: false
//         });

//         const registrationMessage = `
//             <h1>Welcome to ETHIO-BROKER-M4S!</h1>
//             <p>Dear ${user.fname} ${user.lname},</p>
//             <p>Your account has been successfully </p>
//             <p>You can now log in using your registered email and password.</p>
//             <br>
//             <p>Thank you for joining us!</p>
//             <p>The ETHIO-BROKER-M4S Team</p>
//         `;

//         // Send welcome email (no .catch needed with temporary email)
//         sendEmail({
//             email: user.email,
//             subject: 'Account Registration Successful',
//             message: registrationMessage 
//         });
        
//         const token = jwt.sign({ id: user._id, role: role }, process.env.JWT_SECRET, { expiresIn: '1d' });
//         res.cookie('token', token, {
//             httpOnly: true,
//             secure: process.env.NODE_ENV === 'production',
//             sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
//             maxAge: 24 * 60 * 60 * 1000
//         });

//         res.status(201).json({
//             success: true,
//             message: "User registered successfully.",
//             user: { id: user._id, fname: user.fname, lname: user.lname, email: user.email, phone: user.phone, city: user.city, tinNumber: user.tinNumber, role: user.role, isApproved: user.isApproved, isVerifyOtp: user.isVerifyOtp },
//             token
//         });
//     } catch (err) {
//         console.error("Registration function error:", err);
//         res.status(500).json({ success: false, message: "Server error" });
//     }
// };

// // exports.loginUser = async (req, res) => {
// //     try {
// //         const { email, password } = req.body;
// //         if (!email || !password) {
// //             return res.status(400).json({ success: false, message: "All fields are required" });
// //         }
// //         const user = await userModel.findOne({ email }).select('+password');
// //         if (!user) {
// //             return res.status(400).json({ success: false, message: "Invalid credentials" });
// //         }
        
// //         const isMatch = await bcrypt.compare(password, user.password);
// //         if (!isMatch) {
// //             return res.status(400).json({ success: false, message: "Invalid credentials" });
// //         }

// //         const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
// //         res.cookie('token', token, {
// //             httpOnly: true,
// //             secure: process.env.NODE_ENV === 'production',
// //             sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
// //             maxAge: 24 * 60 * 60 * 1000
// //         });

// //         res.status(200).json({
// //             success: true,
// //             message: `Welcome back, ${user.fname}!`,
// //             user: { id: user._id, fname: user.fname, lname: user.lname, email: user.email, phone: user.phone, city: user.city, tinNumber: user.tinNumber, role: user.role, isApproved: user.isApproved, isVerifyOtp: user.isVerifyOtp },
// //             token
// //         });
// //     } catch (err) {
// //         console.error("Login function error:", err);
// //         res.status(500).json({ success: false, message: "Server error" });
// //     }
// // };

// // exports.logoutUser = async (req, res) => {
// //     try {
// //         res.clearCookie('token', {
// //             httpOnly: true,
// //             secure: process.env.NODE_ENV === 'production',
// //             sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
// //         });
// //         res.status(200).json({ success: true, message: "User logged out successfully" });
// //     } catch (err) {
// //         console.error("Logout function error:", err);
// //         res.status(500).json({ success: false, message: "Server error" });
// //     }
// // };

// // exports.sendVerifyOtp = async (req, res) => {
// //     try {
// //         const user = await userModel.findById(req.user.id); 

// //         if (!user) {
// //              return res.status(404).json({ success: false, message: "User not found" });
// //         }
        
// //         if (user.isVerifyOtp) {
// //              return res.status(400).json({ success: false, message: "User already verified" });
// //         }
    
// //         const otp = Math.floor(100000 + Math.random() * 900000).toString();
        
// //         user.verifyOtp = otp;
// //         user.verifyOtpExpireDate = Date.now() + 10 * 60 * 1000;
// //         await user.save();
        
// //         const otpMessage = `
// //             <h1>Your Verification OTP</h1>
// //             <p>Dear ${user.fname} ${user.lname},</p>
// //             <p>Your OTP for account verification is: <strong>${otp}</strong></p>
// //             <p>This OTP is valid for 10 minutes.</p>
// //             <br>
// //             <p>If you did not request this, please ignore this email.</p>
// //             <p>The ETHIO-BROKER-M4S Team</p>
// //         `;

// //         sendEmail({
// //             email: user.email,
// //             subject: 'Account Verification OTP',
// //             message: otpMessage 
// //         });

// //         res.status(200).json({ success: true, message: "OTP sent to email" });
// //     } catch (err) {
// //         console.error("Send OTP function error:", err);
// //         res.status(500).json({ success: false, message: "Server error" });
// //     }
// // };

// // exports.verifyOtp = async (req, res) => {
// //     try {
// //         const user = await userModel.findById(req.user.id);
// //         const { otp } = req.body; 

// //         if (!user) {
// //              return res.status(404).json({ success: false, message: "User not found" });
// //         }

// //         if (!otp) {
// //             return res.status(400).json({ success: false, message: "OTP is required" });
// //         }

// //         if (!user.verifyOtp || user.verifyOtp !== otp) {
// //             return res.status(400).json({ success: false, message: "Invalid OTP" });
// //         }

// //         if (user.verifyOtpExpireDate && user.verifyOtpExpireDate < Date.now()) {
// //             user.verifyOtp = undefined;
// //             user.verifyOtpExpireDate = undefined;
// //             await user.save(); 
// //             return res.status(400).json({ success: false, message: "OTP expired" });
// //         }

// //         user.isVerifyOtp = true; 
// //         user.verifyOtp = undefined; 
// //         user.verifyOtpExpireDate = undefined;
// //         await user.save();

// //         res.status(200).json({ success: true, message: "Email verified successfully", isVerifyOtp: user.isVerifyOtp });

// //     } catch (err) {
// //         console.error("Verify OTP function error:", err);
// //         res.status(500).json({ success: false, message: "Server error" });
// //     }
// // };

// // exports.isUserAuthenticated = async (req, res) => {
// //     try {
// //         return res.status(200).json({ success: true, message: "User is authenticated", user: req.user });
// //     } catch (err) {
// //         console.error("Authentication check function error:", err);
// //         res.status(500).json({ success: false, message: "Server error" });
// //     }
// // };

// // exports.sendPasswordResetOtp = async (req, res) => {
// //     try {
// //         const { email } = req.body;
// //         if (!email) {
// //             return res.status(400).json({ success: false, message: "Email is required" });
// //         }
// //         const user = await userModel.findOne({ email });
// //         if (!user) {
// //             return res.status(404).json({ success: false, message: "User not found" });
// //         }

// //         const otp = Math.floor(100000 + Math.random() * 900000).toString();
// //         user.resetPasswordOtp = otp;
// //         user.resetPasswordOtpExpireDate = Date.now() + 10 * 60 * 1000;
// //         await user.save();

// //         const otpMessage = `
// //             <h1>Password Reset OTP</h1>
// //             <p>Dear ${user.fname} ${user.lname},</p>
// //             <p>Your OTP for password reset verification is: <strong>${otp}</strong></p>
// //             <p>This OTP is valid for 10 minutes.</p>
// //             <br>
// //             <p>If you did not request a password reset, please ignore this email.</p>
// //             <p>The ETHIO-BROKER-M4S Team</p>
// //         `;

// //         sendEmail({
// //             email: user.email,
// //             subject: 'Password Reset Verification OTP',
// //             message: otpMessage 
// //         });
    
// //         res.status(200).json({ success: true, message: "Password reset OTP sent to email" });
// //     } catch (err) {
// //         console.error("Send password reset OTP function error:", err);
// //         res.status(500).json({ success: false, message: "Server error" });
// //     }
// // };

// // exports.resetPassword = async (req, res) => {
// //     try {
// //         const { otp, newPassword } = req.body;
// //         if (!otp || !newPassword) {
// //             return res.status(400).json({ success: false, message: "All fields are required" });
// //         }
// //         const user = await userModel.findOne({ resetPasswordOtp: otp }).select('+password');
// //         if (!user) {
// //             return res.status(404).json({ success: false, message: "Invalid OTP" });
// //         }
// //         if (user.resetPasswordOtpExpireDate < Date.now()) {
// //             user.resetPasswordOtp = undefined;
// //             user.resetPasswordOtpExpireDate = undefined;
// //             await user.save();
// //             return res.status(400).json({ success: false, message: "OTP expired" });
// //         }
// //         const hashedPassword = await bcrypt.hash(newPassword, 10);
// //         user.password = hashedPassword;
// //         user.resetPasswordOtp = undefined;
// //         user.resetPasswordOtpExpireDate = undefined;
// //         await user.save();
// //         res.status(200).json({ success: true, message: "Password reset successfully" });
// //     } catch (err) {
// //         console.error("Reset password function error:", err);
// //         res.status(500).json({ success: false, message: "Server error" });
// //     }
// // };
// // backend/controllers/authController.js

// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');
// const userModel = require('../models/User');
// const sendEmail = require('../config/nodemailer');

// exports.registerUser = async (req, res) => {
//     try {
//         const { fname, lname, email, password, phone, city, tinNumber, tinImage } = req.body;

//         if (!fname || !lname || !email || !password || !phone || !city || !tinNumber || !tinImage) {
//             return res.status(400).json({ success: false, message: "All fields are required" });
//         }

//         const existingUser = await userModel.findOne({ email });
//         if (existingUser) {
//             return res.status(400).json({ success: false, message: "User already exists" });
//         }

//         const hashedPassword = await bcrypt.hash(password, 10);
//         const user = await userModel.create({
//             fname, lname, email, password: hashedPassword, phone, city, tinNumber
//             // Role and approval status are automatically handled by schema pre-save middleware
//         });

//         const registrationMessage = `
//             <h1>Welcome to ETHIO-BROKER-M4S!</h1>
//             <p>Dear ${user.fname} ${user.lname},</p>
//             <p>Your account has been successfully created with the role: <strong>${user.role.toUpperCase()}</strong>.</p>
//             <p>You can now log in using your registered email and password.</p>
//             <br>
//             <p>Thank you for joining us!</p>
//             <p>The ETHIO-BROKER-M4S Team</p>
//         `;

//         sendEmail({
//             email: user.email,
//             subject: 'Account Registration Successful',
//             message: registrationMessage 
//         }).catch(err => {
//             console.error(`Error sending welcome email to ${user.email}:`, err.message);
//         });
        
//         const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
//         res.cookie('token', token, {
//             httpOnly: true,
//             secure: process.env.NODE_ENV === 'production',
//             sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
//             maxAge: 24 * 60 * 60 * 1000
//         });

//         res.status(201).json({
//             success: true,
//             message: "User registered successfully.",
//             user: { 
//                 id: user._id, 
//                 fname: user.fname, 
//                 lname: user.lname, 
//                 email: user.email, 
//                 phone: user.phone, 
//                 city: user.city, 
//                 tinNumber: user.tinNumber, 
//                 role: user.role, 
//                 isApproved: user.isApproved, 
//                 isVerified: user.isVerified,
//                 tinVerified: user.tinVerified
//             },
//             token
//         });
//     } catch (err) {
//         console.error("Registration function error:", err);
//         res.status(500).json({ success: false, message: "Server error" });
//     }
// };

// exports.registerUser = async (req, res) => {
//     try {
//         const { fname, lname, email, password, phone, city, tinNumber, tinImage } = req.body;

//         // Validation
//         if (!fname || !lname || !email || !password || !phone || !city || !tinNumber || !tinImage) {
//             return res.status(400).json({ 
//                 success: false, 
//                 message: "All fields are required" 
//             });
//         }

//         // Check if user already exists
//         const existingUser = await User.findOne({ email });
//         if (existingUser) {
//             return res.status(400).json({ 
//                 success: false, 
//                 message: "User already exists with this email" 
//             });
//         }

//         // Check if TIN number already exists
//         const existingTin = await User.findOne({ tinNumber });
//         if (existingTin) {
//             return res.status(400).json({ 
//                 success: false, 
//                 message: "TIN number already registered" 
//             });
//         }

//         const hashedPassword = await bcrypt.hash(password, 10);
        
//         // Create user - role will be auto-assigned by schema
//         const user = await User.create({
//             fname, 
//             lname, 
//             email, 
//             password: hashedPassword, 
//             phone, 
//             city, 
//             tinNumber, 
//             tinImage: req.file.path 
           
//         });

//         // Send welcome email
//         const registrationMessage = `
//             <h1>Welcome to ETHIO-BROKER-M4S!</h1>
//             <p>Dear ${user.fname} ${user.lname},</p>
//             <p>Your account has been successfully created with the role: <strong>${user.role.toUpperCase()}</strong>.</p>
//             <p>You can now log in using your registered email and password.</p>
//             <br>
//             <p>Thank you for joining us!</p>
//             <p>The ETHIO-BROKER-M4S Team</p>
//         `;

//         try {
//             await sendEmail({
//                 email: user.email,
//                 subject: 'Account Registration Successful',
//                 message: registrationMessage 
//             });
//         } catch (emailError) {
//             console.error(`Error sending welcome email:`, emailError.message);
//             // Don't fail registration if email fails
//         }
        
//         // Generate token
//         const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { 
//             expiresIn: '1d' 
//         });

//         // Set cookie
//         res.cookie('token', token, {
//             httpOnly: true,
//             secure: process.env.NODE_ENV === 'production',
//             sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
//             maxAge: 24 * 60 * 60 * 1000
//         });

//         // Success response
//         res.status(201).json({
//             success: true,
//             message: "User registered successfully.",
//             user: { 
//                 id: user._id, 
//                 fname: user.fname, 
//                 lname: user.lname, 
//                 email: user.email, 
//                 phone: user.phone, 
//                 city: user.city, 
//                 tinNumber: user.tinNumber, 
//                 role: user.role, 
//                 isApproved: user.isApproved, 
//                 isVerified: user.isVerified,
//                 tinVerified: user.tinVerified
//             },
//             token
//         });

//     } catch (err) {
//         console.error("Registration error details:", err);
        
//         // Handle duplicate key errors
//         if (err.code === 11000) {
//             const field = Object.keys(err.keyPattern)[0];
//             const message = field === 'email' 
//                 ? "Email already registered" 
//                 : "TIN number already registered";
//             return res.status(400).json({ 
//                 success: false, 
//                 message 
//             });
//         }

//         // Handle validation errors
//         if (err.name === 'ValidationError') {
//             const messages = Object.values(err.errors).map(error => error.message);
//             return res.status(400).json({ 
//                 success: false, 
//                 message: messages.join(', ') 
//             });
//         }

//         res.status(500).json({ 
//             success: false, 
//             message: "Server error during registration" 
//         });
//     }
// };

// backend/controllers/authController.js
// exports.registerUser = async (req, res) => {
//     try {
//         console.log('Registration request received:', req.body);
//         console.log('Uploaded file:', req.file);

//         const { fname, lname, email, password, phone, city, tinNumber } = req.body;
        
//         // Check if file was uploaded
//         if (!req.file) {
//             return res.status(400).json({ 
//                 success: false, 
//                 message: "TIN image is required" 
//             });
//         }

//         // Validate required fields
//         if (!fname || !lname || !email || !password || !phone || !city || !tinNumber) {
//             return res.status(400).json({ 
//                 success: false, 
//                 message: "All fields are required" 
//             });
//         }

//         const existingUser = await User.findOne({ email });
//         if (existingUser) {
//             return res.status(400).json({ 
//                 success: false, 
//                 message: "User already exists with this email" 
//             });
//         }

//         const existingTin = await User.findOne({ tinNumber });
//         if (existingTin) {
//             return res.status(400).json({ 
//                 success: false, 
//                 message: "TIN number already registered" 
//             });
//         }

//         const hashedPassword = await bcrypt.hash(password, 10);
//         const user = await User.create({
//             fname, 
//             lname, 
//             email, 
//             password: hashedPassword, 
//             phone, 
//             city, 
//             tinNumber, 
//             tinImage: req.file.path
//         });

//         // Send welcome email
//         const registrationMessage = `
//             <h1>Welcome to ETHIO-BROKER-M4S!</h1>
//             <p>Dear ${user.fname} ${user.lname},</p>
//             <p>Your account has been successfully created with the role: <strong>${user.role.toUpperCase()}</strong>.</p>
//             <p>You can now log in using your registered email and password.</p>
//             <br>
//             <p>Thank you for joining us!</p>
//             <p>The ETHIO-BROKER-M4S Team</p>
//         `;

//         try {
//             await sendEmail({
//                 email: user.email,
//                 subject: 'Account Registration Successful',
//                 message: registrationMessage 
//             });
//         } catch (emailError) {
//             console.error('Email sending failed:', emailError);
//         }
        
//         // Generate token
//         const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { 
//             expiresIn: '1d' 
//         });

//         // Set cookie
//         res.cookie('token', token, {
//             httpOnly: true,
//             secure: process.env.NODE_ENV === 'production',
//             sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
//             maxAge: 24 * 60 * 60 * 1000
//         });

//         res.status(201).json({
//             success: true,
//             message: "User registered successfully.",
//             user: { 
//                 id: user._id, 
//                 fname: user.fname, 
//                 lname: user.lname, 
//                 email: user.email, 
//                 phone: user.phone, 
//                 city: user.city, 
//                 tinNumber: user.tinNumber, 
//                 role: user.role, 
//                 isApproved: user.isApproved, 
//                 isVerified: user.isVerified,
//                 tinVerified: user.tinVerified
//             },
//             token
//         });

//     } catch (err) {
//         console.error("Registration error:", err);
        
//         // Handle multer errors
//         if (err.code === 'LIMIT_FILE_SIZE') {
//             return res.status(400).json({ 
//                 success: false, 
//                 message: "File too large. Maximum size is 5MB." 
//             });
//         }
        
//         // Handle duplicate key errors
//         if (err.code === 11000) {
//             const field = Object.keys(err.keyPattern)[0];
//             const message = field === 'email' 
//                 ? "Email already registered" 
//                 : "TIN number already registered";
//             return res.status(400).json({ 
//                 success: false, 
//                 message 
//             });
//         }

//         // Handle validation errors
//         if (err.name === 'ValidationError') {
//             const messages = Object.values(err.errors).map(error => error.message);
//             return res.status(400).json({ 
//                 success: false, 
//                 message: messages.join(', ') 
//             });
//         }

//         res.status(500).json({ 
//             success: false, 
//             message: "Server error during registration" 
//         });
//     }
// };

exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }
        
        // Use schema static method to get user with password
        const user = await userModel.findByEmailWithPassword(email);
        if (!user) {
            return res.status(400).json({ success: false, message: "Invalid credentials" });
        }
        
        // Check if account is locked using schema method
        if (user.isAccountLocked()) {
            return res.status(423).json({ 
                success: false, 
                message: "Account is temporarily locked. Try again later." 
            });
        }
        
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            // Use schema method to increment attempts
            await user.incrementLoginAttempts();
            return res.status(400).json({ success: false, message: "Invalid credentials" });
        }
        
        // Reset attempts on successful login using schema method
        await user.resetLoginAttempts();
        
        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 24 * 60 * 60 * 1000
        });

        res.status(200).json({
            success: true,
            message: `Welcome back, ${user.fname}!`,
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
                isVerified: user.isVerified,
                tinVerified: user.tinVerified
            },
            token
        });
    } catch (err) {
        console.error("Login function error:", err);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

exports.logoutUser = async (req, res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
        });
        res.status(200).json({ success: true, message: "User logged out successfully" });
    } catch (err) {
        console.error("Logout function error:", err);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

exports.sendVerfyOtp = async (req, res) => {
    try {
        const user = await userModel.findById(req.user.id); 

        if (!user) {
             return res.status(404).json({ success: false, message: "User not found" });
        }
        
        if (user.isVerified) {
             return res.status(400).json({ success: false, message: "User already verified" });
        }
    
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        
        user.verifyOtp = otp;
        user.verifyOtpExpireDate = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes expiry
        await user.save();
        
        const otpMessage = `
            <h1>Your Verification OTP</h1>
            <p>Dear ${user.fname} ${user.lname},</p>
            <p>Your OTP for account verification is: <strong>${otp}</strong></p>
            <p>This OTP is valid for 10 minutes.</p>
            <br>
            <p>If you did not request this, please ignore this email.</p>
            <p>The ETHIO-BROKER-M4S Team</p>
        `;

        sendEmail({
            email: user.email,
            subject: 'Account Verification OTP',
            message: otpMessage 
        }).catch(err => {
            console.error(`Error sending OTP email to ${user.email}:`, err.message);
        });

        res.status(200).json({ success: true, message: "OTP sent to email" });
    } catch (err) {
        console.error("Send OTP function error:", err);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

exports.verifyOtp = async (req, res) => {
    try {
        const user = await userModel.findById(req.user.id);
        const { otp } = req.body; 

        if (!user) {
             return res.status(404).json({ success: false, message: "User not found" });
        }

        if (!otp) {
            return res.status(400).json({ success: false, message: "OTP is required" });
        }

        // Check if OTP matches
        if (!user.verifyOtp || user.verifyOtp !== otp) {
            return res.status(400).json({ success: false, message: "Invalid OTP" });
        }

        // Check if OTP has expired
        if (user.verifyOtpExpireDate && user.verifyOtpExpireDate < new Date()) {
            // Clear the expired OTP fields
            user.verifyOtp = undefined;
            user.verifyOtpExpireDate = undefined;
            await user.save(); 
            return res.status(400).json({ success: false, message: "OTP expired" });
        }

        // OTP is valid! Mark user as verified
        user.isVerified = true; 
        user.verifyOtp = undefined; 
        user.verifyOtpExpireDate = undefined;
        await user.save();

        res.status(200).json({ 
            success: true, 
            message: "Email verified successfully", 
            isVerified: user.isVerified 
        });

    } catch (err) {
        console.error("Verify OTP function error:", err);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

exports.isUserAuthenticated = async (req, res) => {
    try {
        return res.status(200).json({ 
            success: true, 
            message: "User is authenticated", 
            user: req.user 
        });
    } catch (err) {
        console.error("Authentication check function error:", err);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

exports.sendPasswordResetOtp = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({ success: false, message: "Email is required" });
        }
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        // Generate and save new OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        user.resetPasswordOtp = otp;
        user.resetPasswordOtpExpireDate = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes expiry
        await user.save();

        // Prepare and send email
        const otpMessage = `
            <h1>Password Reset OTP</h1>
            <p>Dear ${user.fname} ${user.lname},</p>
            <p>Your OTP for password reset verification is: <strong>${otp}</strong></p>
            <p>This OTP is valid for 10 minutes.</p>
            <br>
            <p>If you did not request a password reset, please ignore this email.</p>
            <p>The ETHIO-BROKER-M4S Team</p>
        `;

        sendEmail({
            email: user.email,
            subject: 'Password Reset Verification OTP',
            message: otpMessage 
        }).catch(err => {
            console.error(`Error sending password reset OTP to ${user.email}:`, err.message);
        });
    
        res.status(200).json({ success: true, message: "Password reset OTP sent to email" });
    } catch (err) {
        console.error("Send password reset OTP function error:", err);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

exports.resetPassword = async (req, res) => {
    try {
        const { otp, newPassword } = req.body;
        if (!otp || !newPassword) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }
        
        const user = await userModel.findOne({ resetPasswordOtp: otp }).select('+password');
        if (!user) {
            return res.status(404).json({ success: false, message: "Invalid OTP" });
        }
        
        if (user.resetPasswordOtpExpireDate < new Date()) {
            user.resetPasswordOtp = undefined;
            user.resetPasswordOtpExpireDate = undefined;
            await user.save();
            return res.status(400).json({ success: false, message: "OTP expired" });
        }
        
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        user.resetPasswordOtp = undefined;
        user.resetPasswordOtpExpireDate = undefined;
        await user.save();
        
        res.status(200).json({ success: true, message: "Password reset successfully" });
    } catch (err) {
        console.error("Reset password function error:", err);
        res.status(500).json({ success: false, message: "Server error" });
    }
};