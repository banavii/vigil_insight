const express = require("express");

const router = express.Router();

const {
    createSosAlert,
    updateSosLocation,
    stopSosAlert
} = require("../controllers/sosController");


// ============================================
// START SOS
// POST /api/sos
// ============================================
router.post("/", createSosAlert);


// ============================================
// UPDATE LIVE LOCATION
// PATCH /api/sos/:id/location
// ============================================
router.patch("/:id/location", updateSosLocation);


// ============================================
// STOP SOS
// PATCH /api/sos/:id/stop
// ============================================
router.patch("/:id/stop", stopSosAlert);


module.exports = router;