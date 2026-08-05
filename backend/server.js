// Import required libraries
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

// Import Routes
const authRoutes = require("./routes/authRoutes");

// Create Express App
const app = express();

// Middleware
// Allows Express to read JSON data sent by the frontend
app.use(express.json());

// Register Routes
// Any request starting with /api/auth will go to authRoutes.js
app.use("/api/auth", authRoutes);

// MongoDB Connection
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("✅ MongoDB Connected Successfully!");
    })
    .catch((err) => {
        console.error("❌ MongoDB Connection Failed");
        console.error(err);
    });

// Home Route (For Testing)
app.get("/", (req, res) => {
    res.send("Welcome to Vigil Insight Backend");
});

// Start the Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});