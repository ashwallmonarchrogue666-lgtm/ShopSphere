const authenticate = require("../middleware/authMiddleware");
const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");

// Test Route
router.get("/test", (req, res) => {
    return res.json({
        success: true,
        message: "Auth routes are working!"
    });
});

// Register User
router.post("/register", authController.register);
// Login User
router.post("/login", authController.login);
// Get Logged-in User
router.get("/profile", authenticate, authController.getProfile);

module.exports = router;