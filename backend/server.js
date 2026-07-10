require("dotenv").config();
// Load environment variables


// Import packages
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

// Create Express application
const db = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const checkoutRoutes = require("./routes/checkoutRoutes");
const app = express();

// =========================
// Middleware
// =========================

// Allow requests from frontend
app.use(cors());

// Parse JSON data
app.use(express.json());

// Parse URL encoded data
app.use(express.urlencoded({ extended: true }));

// Parse cookies
app.use(cookieParser());
// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/checkout", checkoutRoutes);
// =========================
// Test Route
// =========================

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to ShopSphere API 🚀"
    });
});

// =========================
// Start Server
// =========================

const PORT = process.env.PORT || 5000;
// Test MySQL Connection
async function testDatabase() {
    try {
        const connection = await db.getConnection();

        console.log("✅ Connected to MySQL Database");

        connection.release();
    } catch (error) {
        console.error("❌ Database Connection Failed");
        console.error(error.message);
    }
}

testDatabase();

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});