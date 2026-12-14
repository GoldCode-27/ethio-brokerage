// routes/propertyRoutes.js

const express = require("express");
const propertyRoutes = express.Router();
const {
  createProperty,
  deleteProperty,
  updateProperty
} = require("../controllers/propertycontrollers");

// 🔑 Assuming your middleware file is named 'authMiddleware.js'
// Note: You must ensure the path and file name (e.g., 'authomiddlware') matches your structure
const { protect } = require("../middlware/authomiddlware"); 

// POST /api/properties
propertyRoutes.post("/", protect, createProperty);

// PUT /api/properties/:id
propertyRoutes.put("/:id", protect, updateProperty);

// DELETE /api/properties/:id
propertyRoutes.delete("/:id", protect, deleteProperty);

module.exports = propertyRoutes;