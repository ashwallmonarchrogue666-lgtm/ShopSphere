const jwt = require("jsonwebtoken");

function authenticate(req, res, next) {

    console.log("========== AUTH MIDDLEWARE ==========");

    try {

        const authHeader = req.headers.authorization;

        console.log("Authorization Header:", authHeader);

        if (!authHeader) {
            console.log("❌ No Authorization Header");

            return res.status(401).json({
                success: false,
                message: "Access denied. No token provided."
            });
        }

        const token = authHeader.split(" ")[1];

        console.log("Extracted Token:", token);

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        console.log("Decoded JWT:", decoded);

        req.user = decoded;

        console.log("✅ Authentication Successful");
        console.log("===================================");

        next();

    } catch (error) {

        console.log("❌ JWT Authentication Error");
        console.log(error);

        return res.status(401).json({
            success: false,
            message: "Invalid or expired token."
        });

    }
}

module.exports = authenticate;