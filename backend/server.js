const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const cors = require("cors");
// Corrected import line:

const connectDB = require("./config/db");
const CookieParser = require("cookie-parser");

const app=express();
app.use(CookieParser());
const PORT = process.env.PORT || 5000;

connectDB();
const corsOptions = {
    origin: 'http://localhost:3000', // Allow only your frontend origin
    credentials: true, // Allow cookies to be sent with requests
    methods: ['GET', 'POST', 'PUT', 'DELETE'], // Allowed HTTP methods
    allowedHeaders: ['Content-Type', 'Authorization'], // Allowed request headers
};

app.use(cors(corsOptions));
app.use(express.json());
app.get("/", (req, res) => {
  res.send("API is running...");
});
app.use('/api/auth',require('./routes/authRoutes'))
app.use('/api/admin', require('./routes/adminRoutes'));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
