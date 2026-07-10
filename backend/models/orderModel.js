const db = require("../config/db");

const Order = {

   async create(orderData, connection = db) {

    const [result] = await connection.execute(
            `INSERT INTO orders
            (user_id, total_amount, status)
            VALUES (?, ?, ?)`,
            [
                orderData.user_id,
                orderData.total_amount,
                orderData.status || "Pending"
            ]
        );

        return result;
    },

    async addOrderItem(itemData, connection = db) {

    const [result] = await connection.execute(
            `INSERT INTO order_items
            (order_id, product_id, quantity, price)
            VALUES (?, ?, ?, ?)`,
            [
                itemData.order_id,
                itemData.product_id,
                itemData.quantity,
                itemData.price
            ]
        );

        return result;
    },

    async getUserOrders(userId) {

        const [rows] = await db.execute(
            `SELECT
                id,
                total_amount,
                status,
                created_at
             FROM orders
             WHERE user_id = ?
             ORDER BY created_at DESC`,
            [userId]
        );

        return rows;
    }

};

module.exports = Order;