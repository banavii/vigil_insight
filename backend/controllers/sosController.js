const SosAlert = require("../models/SosAlert");

// ============================================
// CREATE SOS ALERT
// POST /api/sos
// ============================================
const createSosAlert = async (req, res) => {
    try {
        const { userId, latitude, longitude } = req.body;

        if (!userId || latitude === undefined || longitude === undefined) {
            return res.status(400).json({
                message: "User ID, latitude and longitude are required."
            });
        }

        const sosAlert = new SosAlert({
            userId,

            currentLocation: {
                latitude,
                longitude
            },

            locationHistory: [
                {
                    latitude,
                    longitude
                }
            ],

            status: "active"
        });

        await sosAlert.save();

        return res.status(201).json({
            message: "SOS activated successfully!",
            sosAlert
        });

    } catch (error) {
        console.error("SOS Error:", error);

        return res.status(500).json({
            message: "Failed to activate SOS",
            error: error.message
        });
    }
};


// ============================================
// UPDATE LIVE SOS LOCATION
// PATCH /api/sos/:id/location
// ============================================
const updateSosLocation = async (req, res) => {
    try {
        const { id } = req.params;
        const { latitude, longitude } = req.body;

        if (latitude === undefined || longitude === undefined) {
            return res.status(400).json({
                message: "Latitude and longitude are required."
            });
        }

        const sosAlert = await SosAlert.findById(id);

        if (!sosAlert) {
            return res.status(404).json({
                message: "SOS alert not found."
            });
        }

        if (sosAlert.status !== "active") {
            return res.status(400).json({
                message: "SOS is no longer active."
            });
        }

        sosAlert.currentLocation = {
            latitude,
            longitude
        };

        sosAlert.locationHistory.push({
            latitude,
            longitude
        });

        await sosAlert.save();

        return res.status(200).json({
            message: "Live location updated successfully!",
            sosAlert
        });

    } catch (error) {
        console.error("Location Update Error:", error);

        return res.status(500).json({
            message: "Failed to update live location",
            error: error.message
        });
    }
};


// ============================================
// STOP SOS
// PATCH /api/sos/:id/stop
// ============================================
const stopSosAlert = async (req, res) => {
    try {
        const { id } = req.params;

        // Find the SOS alert
        const sosAlert = await SosAlert.findById(id);

        if (!sosAlert) {
            return res.status(404).json({
                message: "SOS alert not found."
            });
        }

        // Check if it is already stopped
        if (sosAlert.status !== "active") {
            return res.status(400).json({
                message: `SOS is already ${sosAlert.status}.`
            });
        }

        // Stop/resolve the SOS
        sosAlert.status = "resolved";

        await sosAlert.save();

        return res.status(200).json({
            message: "SOS stopped successfully!",
            sosAlert
        });

    } catch (error) {
        console.error("Stop SOS Error:", error);

        return res.status(500).json({
            message: "Failed to stop SOS",
            error: error.message
        });
    }
};


// Export all functions
module.exports = {
    createSosAlert,
    updateSosLocation,
    stopSosAlert
};