const cartModel = require("../models/cartModel");

// Add Product to Cart
async function addToCart(req, res) {
    try {
        const userId = req.user.id;
        const { productId, quantity } = req.body;

        if (!productId) {
            return res.status(400).json({
                success: false,
                message: "Product ID is required."
            });
        }

        await cartModel.addToCart(
            userId,
            productId,
            quantity || 1
        );

        return res.status(201).json({
            success: true,
            message: "Product added to cart."
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }
}

// Get User Cart
async function getCart(req, res) {

    try {

        const userId = req.user.id;

        const cart = await cartModel.getCart(userId);

        return res.status(200).json({
            success: true,
            count: cart.length,
            cart
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }

}

// Update Cart Quantity
async function updateQuantity(req, res) {

    try {

        const { quantity } = req.body;

        const updated = await cartModel.updateQuantity(
            req.params.id,
            quantity
        );

        if (!updated) {
            return res.status(404).json({
                success: false,
                message: "Cart item not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Quantity updated successfully."
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }

}

// Remove Product From Cart
async function removeFromCart(req, res) {

    try {

        const deleted = await cartModel.removeFromCart(
            req.params.id
        );

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: "Cart item not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Item removed from cart."
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }

}

module.exports = {
    addToCart,
    getCart,
    updateQuantity,
    removeFromCart
};