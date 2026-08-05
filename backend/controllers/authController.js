const User = require("../models/User");
const bcrypt = require("bcrypt");

// ======================
// Register User
// ======================
const registerUser = async (req, res) => {
    try {
        // Extract data
        const { fullName, email, phoneNumber, password } = req.body;

        // Validate input
        if (!fullName || !email || !phoneNumber || !password) {
            return res.status(400).json({
                message: "Please fill all the required fields."
            });
        }

        // Check if email already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists."
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = new User({
            fullName,
            email,
            phoneNumber,
            password: hashedPassword
        });

        // Save to MongoDB
        await user.save();

        // Success response
        res.status(201).json({
            message: "User registered successfully!",
            user: {
                fullName,
                email,
                phoneNumber
            }
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Server Error"
        });
    }
};

// ======================
// Login User
// ======================
const loginUser = async (req, res) => {
    try {
        // Extract email and password
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({
                message: "Please enter email and password."
            });
        }

        // Check if user exists
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "User not found."
            });
        }

        // Compare passwords
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid password."
            });
        }

        // Login successful
        res.status(200).json({
            message: "Login successful!",
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                phoneNumber: user.phoneNumber
            }
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Server Error"
        });
    }
};

module.exports = {
    registerUser,
    loginUser
};