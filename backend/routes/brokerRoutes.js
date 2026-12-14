const express = require("express");
const brokerRoutes = express.Router();
const {
    getApprovedClients,
    sendMessageToClient,
    getMessages,
   getBrokerDashboardData,
} = require("../controllers/brokercontrollers");

// FIX: Corrected middleware directory path typo
const { protect, brokerOnly } = require("../middlware/authomiddlware"); 

// Only logged-in brokers can access these routes
brokerRoutes.get("/clients", protect, brokerOnly, getApprovedClients);
brokerRoutes.get("/dashboard", protect, brokerOnly, getBrokerDashboardData);
brokerRoutes.post("/message", protect, brokerOnly, sendMessageToClient);
brokerRoutes.get("/messages/:clientId", protect, brokerOnly, getMessages);

module.exports = brokerRoutes;