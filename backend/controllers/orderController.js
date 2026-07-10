const Order = require("../models/orderModel");


exports.createOrder = async (req, res) => {

    try {

        const orderData = {
            user_id: req.user.id,
            total_amount: req.body.total_amount,
            status: "Pending"
        };

        const result = await Order.create(orderData);

        return res.json({
            success: true,
            message: "Order created successfully",
            orderId: result.insertId
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Order creation failed"
        });

    }

};


exports.getOrders = async (req, res) => {

    try {

        const userId = req.user.id;

        const orders = await Order.getUserOrders(userId);

        return res.json({
            success: true,
            orders
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch orders"
        });

    }

};