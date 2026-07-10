const db = require("../config/db");

// Add Product to Wishlist
async function addToWishlist(userId, productId) {

    const [existing] = await db.execute(
        "SELECT * FROM wishlist WHERE user_id = ? AND product_id = ?",
        [userId, productId]
    );

    if (existing.length > 0) {
        return false;
    }

    await db.execute(
        `INSERT INTO wishlist
        (user_id, product_id)
        VALUES (?, ?)`,
        [userId, productId]
    );

    return true;
}

// Get User Wishlist
async function getWishlist(userId) {

    const [rows] = await db.execute(
        `SELECT
            wishlist.id,
            products.id AS product_id,
            products.name,
            products.price,
            products.image
        FROM wishlist
        JOIN products
        ON wishlist.product_id = products.id
        WHERE wishlist.user_id = ?`,
        [userId]
    );

    return rows;
}

// Remove Item from Wishlist
async function removeFromWishlist(wishlistId) {

    const [result] = await db.execute(
        "DELETE FROM wishlist WHERE id = ?",
        [wishlistId]
    );

    return result.affectedRows;
}

module.exports = {
    addToWishlist,
    getWishlist,
    removeFromWishlist
};