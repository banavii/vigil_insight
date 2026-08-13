// ============================================
// IMPORT REQUIRED PACKAGES
// ============================================

const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();


// ============================================
// IMPORT ROUTES
// ============================================

const authRoutes = require("./routes/authRoutes");
const sosRoutes = require("./routes/sosRoutes");


// ============================================
// CREATE EXPRESS APP
// ============================================

const app = express();


// ============================================
// MIDDLEWARE
// ============================================

// Allows Express to read JSON data
app.use(express.json());


// ============================================
// REGISTER ROUTES
// ============================================

// Authentication routes
app.use("/api/auth", authRoutes);

// SOS routes
app.use("/api/sos", sosRoutes);


// ============================================
// HOME ROUTE
// ============================================

app.get("/", (req, res) => {
    res.send("Welcome to Vigil Insight Backend");
});


// ============================================
// MONGODB CONNECTION
// ============================================

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("✅ MongoDB Connected Successfully!");
    })
    .catch((err) => {
        console.error("❌ MongoDB Connection Failed");
        console.error(err);
    });


// ============================================
// START SERVER
// ============================================

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});