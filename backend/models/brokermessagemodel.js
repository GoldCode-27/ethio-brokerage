const mongoose = require("mongoose");

const brokerMessageSchema = new mongoose.Schema(
  {
    // 🔑 Participant 1: The Broker (Required for context and filtering)
    broker: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // 🔑 Participant 2: The Client (Required for context and filtering)
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    
    // 🔑 NEW: Who initiated the message in this conversation instance
    // Crucial for display: was it the 'broker' or the 'client'?
    initiatedBy: {
        type: String, 
        enum: ["broker", "client"],
        required: true, 
    },

    // 💬 Message text (required if no file)
    message: {
      type: String,
      trim: true,
      maxlength: 2000,
      required: function () {
        return !this.attachment; 
      },
    },

    // 📎 Optional attachment (assuming you have this structure)
    attachment: {
        url: { type: String }, 
        type: {
            type: String,
            enum: ["image", "document", "pdf", "other"],
            default: "other",
        },
        fileName: { type: String },
    },
    
    // 📊 Message status tracking
    status: {
      type: String,
      enum: ["sent", "delivered", "read"],
      default: "sent",
    },

    readAt: { type: Date },

    // 🔄 Relationship to property (optional)
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property",
    },

    // 🗑️ Soft delete
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt automatically
  }
);

// ✅ Automatically set status to "delivered" when receiver fetches it
brokerMessageSchema.methods.markAsDelivered = function () {
  if (this.status === "sent") {
    this.status = "delivered";
    this.save();
  }
};

// ✅ Mark message as read
brokerMessageSchema.methods.markAsRead = function () {
  if (this.status !== "read") {
    this.status = "read";
    this.readAt = new Date();
    this.save();
  }
};

// ✅ Hide deleted messages when fetching
brokerMessageSchema.pre(/^find/, function (next) {
  this.where({ isDeleted: false });
  next();
});

module.exports = mongoose.model("BrokerMessage", brokerMessageSchema);