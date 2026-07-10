const db = require("../config/db");

// Find user by email
async function findUserByEmail(email) {
    const [rows] = await db.execute(
        "SELECT * FROM users WHERE email = ?",
        [email]
    );

    return rows[0];
}

// Create a new user
async function createUser(name, email, hashedPassword) {
    const [result] = await db.execute(
        `INSERT INTO users (name, email, password)
         VALUES (?, ?, ?)`,
        [name, email, hashedPassword]
    );

    return result;
}

// Find user by ID
async function findUserById(id) {
    const [rows] = await db.execute(
        "SELECT id, name, email, role, created_at FROM users WHERE id = ?",
        [id]
    );

    return rows[0];
}

module.exports = {
    findUserByEmail,
    createUser,
    findUserById,
};