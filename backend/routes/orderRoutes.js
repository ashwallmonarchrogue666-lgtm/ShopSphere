const express = require("express");
const router = express.Router();

const {
    createOrder,
    getOrders
} = require("../controllers/orderController");

const protect = require("../middleware/authMiddleware");


router.post("/", protect, (req, res) => {
    console.log("POST /api/orders reached");
    createOrder(req, res);
});

router.get("/", protect, getOrders);


module.exports = router;