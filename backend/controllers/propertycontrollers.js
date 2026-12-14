// controllers/propertycontroller.js

const Property = require("../models/property");
const asyncHandler = require("express-async-handler"); // Assuming you use this elsewhere

// ====================================================================
// POST /api/properties
// ====================================================================
exports.createProperty = asyncHandler(async (req, res) => {
    // Note: The try/catch block is removed since asyncHandler handles errors
    const { title, description, price, location, propertyType, status, size, images, city, purpose } = req.body;
    const userId = req.user._id; 

    // 1. Basic Validation Check (Optional, but good practice)
    if (!title || !price || !location || !propertyType || !city || !purpose) {
        res.status(400); 
        throw new Error("Please fill out all required fields: title, price, location, type, city, and purpose.");
    }

    const newProperty = await Property.create({
        title,
        description,
        price,          
        location,
        propertyType,
        status,
        size,
        images,
        city,     // Added missing required field
        purpose,  // Added missing required field
        owner: userId // 🔑 FIXED: Using 'owner' to satisfy schema requirement
    });
    
    res.status(201).json(newProperty);
});

// ====================================================================
// PUT /api/properties/:id (Owner Only)
// ====================================================================
exports.updateProperty = asyncHandler(async (req, res) => {
    const property = await Property.findById(req.params.id);

    if (!property) {
        res.status(404);
        throw new Error("Property not found.");
    }

    // Check if the authenticated user is the property owner
    const userId = req.user._id.toString();
    // 🔑 FIXED: Checking against the 'owner' field
    const propertyOwnerId = property.owner.toString(); 

    if (userId !== propertyOwnerId) {
        res.status(403);
        throw new Error("Not authorized. You can only update properties that you have created.");
    }

    // Perform the update
    const updatedFields = req.body;
    // Prevent changing the owner via the API
    delete updatedFields.owner; 
    
    const updatedProperty = await Property.findByIdAndUpdate(
        req.params.id, 
        { $set: updatedFields }, 
        { new: true, runValidators: true }
    );

    res.status(200).json(updatedProperty);
});

// ====================================================================
// DELETE /api/properties/:id (Owner Only)
// ====================================================================
exports.deleteProperty = asyncHandler(async (req, res) => {
    const property = await Property.findById(req.params.id);

    if (!property) {
        res.status(404);
        throw new Error("Property not found.");
    }

    // Check if the authenticated user is the property owner
    const userId = req.user._id.toString();
    // 🔑 FIXED: Checking against the 'owner' field
    const propertyOwnerId = property.owner.toString(); 

    if (userId !== propertyOwnerId) {
        res.status(403);
        throw new Error("Not authorized. You can only delete properties that you have created.");
    }

    await property.deleteOne(); 

    res.status(200).json({ message: "Property successfully removed." });
});