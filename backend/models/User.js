// // models/User.js

// const mongoose = require("mongoose");
// const bcrypt = require("bcryptjs");

// const userSchema = new mongoose.Schema(
//   {
//     fname: { type: String, required: true, trim: true },
//     lname: { type: String, required: true, trim: true },
//     email: { type: String, required: true, unique: true, lowercase: true },
    
//     // CRITICAL: Keep select: false for security
//     password: { type: String, required: true, select: false }, 
    
//     role: {
//       type: String,
//       enum: ["admin", "broker", "client"],
//       default: "client",
//     },
//     phone: {
//       type: String,
//       required: true,
//       match: [/^\+251\d{9}$/ , "Please enter a valid Ethiopian phone number"],
//     },
//     city: {
//       type: String,
//       required: true,
//     },

//     tinNumber: {
//       type: String,
//       required: true,
//       unique: true,
//       match: [/^\d{10}$/, "TIN must be a valid 10-digit number"],
//     },
//     tinVerified: {
//       type: Boolean,
//       default: false,
//     },
//     isApproved: {
//       type: Boolean,
//       default: false,
//     },
//     verifyOtp:{
//       type:String,
//       default:''
//     },
//     verifyOtpExpireDate:{
//       type:Number,
//       default:0
//     },
//     isVerifyOtp:{ type:Boolean, default:'false' },
//     resetPasswordOtp:{type:String,default:''},
//     resetPasswordOtpExpireDate:{type:Number,default:0},
//     loginAttempts: { type: Number, required: true, default: 0 },
//     isLocked: { type: Boolean, required: true, default: false },
//     lockUntil: { type: Date },

//   },
//   { timestamps: true }
// );
//     const userModel=mongoose.models.user||mongoose.model("User", userSchema);

// module.exports = userModel



const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    fname: { 
      type: String, 
      required: true, 
      trim: true 
    },
    lname: { 
      type: String, 
      required: true, 
      trim: true 
    },
    email: { 
      type: String, 
      required: true, 
      unique: true, // This creates an index automatically
      lowercase: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, "Please enter a valid email"]
    },
    
    password: { 
      type: String, 
      required: true, 
      select: false 
    }, 
    
    role: {
      type: String,
      enum: ["admin", "broker", "client"],
      default: "client",
    },
    phone: {
      type: String,
      required: true,
      match: [/^\+251\d{9}$/, "Please enter a valid Ethiopian phone number (+251XXXXXXXXX)"],
    },
    city: {
      type: String,
      required: true,
      trim: true
    },

    tinNumber: {
      type: String,
      required: true,
      unique: true, // This creates an index automatically
      match: [/^\d{10}$/, "TIN must be a valid 10-digit number"],
    },
    tinVerified: {
      type: Boolean,
      default: false,
    },
    isApproved: {
      type: Boolean,
      default: false,
    },
    verifyOtp: {
      type: String,
      default: ''
    },
    verifyOtpExpireDate: {
      type: Date,
      default: null
    },
    isVerified: {
      type: Boolean, 
      default: false 
    },
    resetPasswordOtp: {
      type: String,
      default: ''
    },
    resetPasswordOtpExpireDate: {
      type: Date,
      default: null
    },
    loginAttempts: { 
      type: Number, 
      default: 0 
    },
    isLocked: { 
      type: Boolean, 
      default: false 
    },
    lockUntil: { 
      type: Date,
      default: null 
    },
    lastLogin: {
      type: Date,
      default: null
    },
    profileCompleted: {
      type: Boolean,
      default: false
    },
    registrationStep: {
      type: Number,
      default: 1
    }

  },
  { 
    timestamps: true,
    toJSON: {
      transform: function(doc, ret) {
        delete ret.password;
        delete ret.verifyOtp;
        delete ret.verifyOtpExpireDate;
        delete ret.resetPasswordOtp;
        delete ret.resetPasswordOtpExpireDate;
        return ret;
      }
    }
  }
);

// ONLY define indexes that are NOT already created by 'unique: true'
// Remove the duplicate email and tinNumber indexes
userSchema.index({ role: 1, isApproved: 1 });
userSchema.index({ isLocked: 1, lockUntil: 1 });
userSchema.index({ createdAt: 1 });

// Virtual for full name
userSchema.virtual('fullName').get(function() {
  return `${this.fname} ${this.lname}`;
});

// Method to check if account is locked
userSchema.methods.isAccountLocked = function() {
  if (this.lockUntil && this.lockUntil > Date.now()) {
    this.isLocked = true;
    return true;
  }
  if (this.isLocked && (!this.lockUntil || this.lockUntil <= Date.now())) {
    this.isLocked = false;
    this.loginAttempts = 0;
    this.lockUntil = null;
  }
  return this.isLocked;
};

// Method to increment login attempts
userSchema.methods.incrementLoginAttempts = function() {
  if (this.lockUntil && this.lockUntil < Date.now()) {
    this.loginAttempts = 1;
    this.isLocked = false;
    this.lockUntil = null;
    return this.save();
  }
  
  this.loginAttempts += 1;
  
  if (this.loginAttempts >= 5) {
    this.isLocked = true;
    this.lockUntil = new Date(Date.now() + 30 * 60 * 1000); // 30 minutes
  }
  
  return this.save();
};

// Method to reset login attempts
userSchema.methods.resetLoginAttempts = function() {
  if (this.loginAttempts > 0 || this.isLocked) {
    this.loginAttempts = 0;
    this.isLocked = false;
    this.lockUntil = null;
    this.lastLogin = new Date();
    return this.save();
  }
  return Promise.resolve(this);
};

// Static method to find by email with password
userSchema.statics.findByEmailWithPassword = function(email) {
  return this.findOne({ email }).select('+password');
};

// Static method to get user count
userSchema.statics.getUserCount = function() {
  return this.countDocuments();
};

// Pre-save middleware
userSchema.pre('save', async function(next) {
  if (this.isNew) {
    const userCount = await this.constructor.getUserCount();
    
    if (userCount === 0) {
      this.role = 'admin';
      this.isApproved = true;
      this.tinVerified = true;
    } else if (userCount === 1) {
      this.role = 'broker';
      this.isApproved = false;
      this.tinVerified = false;
    } else {
      this.role = 'client';
      this.isApproved = false;
      this.tinVerified = false;
    }
  }

  if (this.isModified('isApproved') && this.isApproved === true) {
    this.tinVerified = true;
  }

  if (this.isModified('role') && !this.isNew) {
    if (this.role === 'admin') {
      this.isApproved = true;
      this.tinVerified = true;
    }
  }

  next();
});

// Method to check if user can be approved
userSchema.methods.canBeApproved = function() {
  return this.tinImage && this.fname && this.lname && this.phone && this.city;
};

// Virtual for approval status
userSchema.virtual('approvalStatus').get(function() {
  if (this.isApproved) return 'approved';
  if (this.tinImage && this.canBeApproved()) return 'pending_approval';
  return 'incomplete_registration';
});

// Export the model
const User = mongoose.models.User || mongoose.model("User", userSchema);

module.exports = User;