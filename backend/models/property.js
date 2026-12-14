const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    // 🔹 Property Owner
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // 🔹 General Property Info
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
    },

    propertyType: {
      type: String,
      required: true,
      enum: ["Home", "Car", "Electronics"],
    },

    purpose: {
      type: String,
      required: true,
      enum: ["Sale", "Rent"],
    },

    price: {
      type: Number,
      required: true,
    },

    city: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    images: {
      type: [String],
      required: true,
    },

    // 🔹 Property Status + Order State
    status: {
      type: String,
      enum: ["Available", "Ordered", "Sold", "Rented", "Cancelled", "Pending"],
      default: "Available",
    },

    orderInfo: {
      orderedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", // Who placed the order
      },
      orderDate: { type: Date },
      paymentStatus: {
        type: String,
        enum: ["Pending", "Paid", "Failed"],
        default: "Pending",
      },
      paymentMethod: {
        type: String,
        enum: ["Chapa", "Cash", "Bank Transfer"],
      },
      approvedByAdmin: {
        type: Boolean,
        default: false,
      },
    },

    // 🔹 Home-specific details
    homeDetails: {
      size: { type: Number }, // in square meters
      bedrooms: { type: Number },
      bathrooms: { type: Number },
      floors: { type: Number },
      furnished: { type: Boolean, default: false },
      yearBuilt: { type: Number },
      amenities: [{ type: String }], // ["Water", "Electricity", "WiFi"]
      condition: {
        type: String,
        enum: ["New", "Good", "Needs Renovation"],
      },
    },

    // 🔹 Car-specific details
    carDetails: {
      brand: { type: String },
      model: { type: String },
      year: { type: Number },
      mileage: { type: Number },
      fuelType: {
        type: String,
        enum: ["Petrol", "Diesel", "Electric", "Hybrid"],
      },
      transmission: { type: String, enum: ["Manual", "Automatic"] },
      color: { type: String },
      condition: { type: String, enum: ["New", "Used"] },
      registered: { type: Boolean, default: true },
      plateNumber: { type: String },
    },

    // 🔹 Electronics-specific details
    electronicsDetails: {
      category: { type: String }, // e.g. "Phone", "Laptop", "TV"
      brand: { type: String },
      model: { type: String },
      specs: { type: String }, // e.g. "Core i7, 16GB RAM, 512GB SSD"
      condition: {
        type: String,
        enum: ["New", "Used", "Refurbished"],
      },
      warranty: { type: Boolean, default: false },
      warrantyPeriod: { type: String }, // e.g. "6 months"
    },

    // 🔹 Optional: Rent-specific fields (only used when purpose = Rent)
    rentDetails: {
      rentDuration: { type: String }, // e.g. "Monthly", "Yearly"
      deposit: { type: Number },
    },
  },
  { timestamps: true }
);

const Property = mongoose.model("Property", propertySchema);
module.exports = Property;