const express = require("express");
const router = express.Router();

const cartController = require("../controllers/cartController");
const authenticate = require("../middleware/authMiddleware");

// Add Product to Cart
router.post("/", authenticate, cartController.addToCart);

// Get Logged-in User Cart
router.get("/", authenticate, cartController.getCart);

// Update Quantity
router.put("/:id", authenticate, cartController.updateQuantity);

// Remove Item
router.delete("/:id", authenticate, cartController.removeFromCart);

module.exports = router;