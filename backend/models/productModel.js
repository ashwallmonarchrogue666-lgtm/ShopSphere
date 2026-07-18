const db = require("../config/db");

// Create Product
async function createProduct(
    name,
    description,
    price,
    stock,
    category,
    image
) {
    const [result] = await db.execute(
        `INSERT INTO products
        (name, description, price, stock, category, image)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [
            name,
            description,
            price,
            stock,
            category,
            image
        ]
    );

    return result.insertId;
}

// Get All Products
async function getAllProducts() {
    const [rows] = await db.execute(
        "SELECT * FROM products ORDER BY created_at DESC"
    );

    return rows;
}
// Search Products
async function searchProducts(search, category, sort) {

    let query = "SELECT * FROM products WHERE 1=1";
    const values = [];

    if (search) {
        query += " AND name LIKE ?";
        values.push(`%${search}%`);
    }

    if (category) {
        query += " AND category = ?";
        values.push(category);
    }


    if (sort === "price_asc") {
        query += " ORDER BY price ASC";
    }
    else if (sort === "price_desc") {
        query += " ORDER BY price DESC";
    }
    else if (sort === "stock_desc") {
        query += " ORDER BY stock DESC";
    }
    else {
        query += " ORDER BY created_at DESC";
    }


    const [rows] = await db.execute(query, values);

    return rows;
}
// Get Product By ID
async function getProductById(id) {
    const [rows] = await db.execute(
        "SELECT * FROM products WHERE id = ?",
        [id]
    );

    return rows[0];
}
// Reduce Product Stock
async function reduceStock(productId, quantity, connection = db) {

    const [result] = await connection.execute(
        `UPDATE products
         SET stock = stock - ?
         WHERE id = ? AND stock >= ?`,
        [quantity, productId, quantity]
    );

    return result.affectedRows;
}
// Update Product
async function updateProduct(
    id,
    name,
    description,
    price,
    stock,
    category,
    image
) {
    const [result] = await db.execute(
        `UPDATE products
        SET
            name = ?,
            description = ?,
            price = ?,
            stock = ?,
            category = ?,
            image = ?
        WHERE id = ?`,
        [
            name,
            description,
            price,
            stock,
            category,
            image,
            id
        ]
    );

    return result.affectedRows;
}

// Delete Product
async function deleteProduct(id) {
    const [result] = await db.execute(
        "DELETE FROM products WHERE id = ?",
        [id]
    );

    return result.affectedRows;
}
module.exports = {
    createProduct,
    getAllProducts,
    searchProducts,
    getProductById,
    reduceStock,
    updateProduct,
    deleteProduct
};
