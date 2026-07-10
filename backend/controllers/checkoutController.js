const Cart = require("../models/cartModel");
const Order = require("../models/orderModel");
const Product = require("../models/productModel");
const db = require("../config/db");

exports.checkout = async (req, res) => {

    let connection;

    try {

        connection = await db.getConnection();

        await connection.beginTransaction();

        const userId = req.user.id;


        console.log("req.user =", req.user);
        console.log("userId =", userId);


        // 1. Get user's cart
        const cart = await Cart.getCart(userId);

        if (cart.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Your cart is empty."
            });
        }

        // 2. Calculate total
        let totalAmount = 0;

        for (const item of cart) {
            totalAmount += Number(item.price) * item.quantity;
        }

        // 3. Create Order
       const result = await Order.create({
    user_id: userId,
    total_amount: totalAmount,
    status: "Pending"
}, connection);
        const orderId = result.insertId;

        // 4. Save every cart item into order_items
        for (const item of cart) {

    // Get latest product details
    const product = await Product.getProductById(item.product_id);

    // Check stock
    if (!product || product.stock < item.quantity) {

    await connection.rollback();
    connection.release();

    return res.status(400).json({
        success: false,
        message: `${item.name} is out of stock or has insufficient stock.`
    });
    }

    // Save order item
    await Order.addOrderItem({
        order_id: orderId,
        product_id: item.product_id,
        quantity: item.quantity,
        price: item.price
    }, connection);

    // Reduce stock
    await Product.reduceStock(item.product_id, item.quantity, connection);
}

        // 5. Clear cart
        await Cart.clearCart(userId, connection);

        // 6. Success response
        await connection.commit();
        connection.release();
        return res.status(201).json({
            success: true,
            message: "Order placed successfully.",
            orderId,
            totalAmount
        });

    } catch (error) {

    if (connection) {
        await connection.rollback();
        connection.release();
    }

    console.error(error);

    return res.status(500).json({
        success: false,
        message: "Checkout failed."
    });

    }

};