const mongoose = require("mongoose");

const locationSchema = new mongoose.Schema(
    {
        latitude: Number,
        longitude: Number,
        timestamp: {
            type: Date,
            default: Date.now
        }
    },
    { _id: false }
);

const sosAlertSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        currentLocation: {
            latitude: {
                type: Number,
                required: true
            },
            longitude: {
                type: Number,
                required: true
            }
        },

        locationHistory: [locationSchema],

        status: {
            type: String,
            enum: ["active", "resolved", "cancelled"],
            default: "active"
        }
    },
    {
        timestamps: true
    }
);

const SosAlert = mongoose.model("SosAlert", sosAlertSchema);

module.exports = SosAlert;