const db = require("../config/db");

// Add Product to Cart
async function addToCart(userId, productId, quantity) {

    const [existing] = await db.execute(
        "SELECT * FROM cart WHERE user_id = ? AND product_id = ?",
        [userId, productId]
    );

    if (existing.length > 0) {

        await db.execute(
            `UPDATE cart
             SET quantity = quantity + ?
             WHERE user_id = ? AND product_id = ?`,
            [quantity, userId, productId]
        );

        return;
    }

    await db.execute(
        `INSERT INTO cart
        (user_id, product_id, quantity)
        VALUES (?, ?, ?)`,
        [userId, productId, quantity]
    );
}

// Get User Cart
async function getCart(userId) {

    const [rows] = await db.execute(
        `SELECT
            cart.id,
            products.id AS product_id,
            products.name,
            products.price,
            products.image,
            cart.quantity
        FROM cart
        JOIN products
        ON cart.product_id = products.id
        WHERE cart.user_id = ?`,
        [userId]
    );

    return rows;
}

// Update Quantity
async function updateQuantity(cartId, quantity) {

    const [result] = await db.execute(
        "UPDATE cart SET quantity = ? WHERE id = ?",
        [quantity, cartId]
    );

    return result.affectedRows;
}

// Remove Item
async function removeFromCart(cartId) {

    const [result] = await db.execute(
        "DELETE FROM cart WHERE id = ?",
        [cartId]
    );

    return result.affectedRows;
}
// Clear Entire Cart
async function clearCart(userId, connection = db) {

    const [result] = await connection.execute(
        "DELETE FROM cart WHERE user_id = ?",
        [userId]
    );

    return result.affectedRows;
}
module.exports = {
    addToCart,
    getCart,
    updateQuantity,
    removeFromCart,
    clearCart
};
