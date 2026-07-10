const Wishlist = require("../models/wishlistModel");

// Add Product to Wishlist
exports.addToWishlist = async (req, res) => {
    try {

        const userId = req.user.id;
        const { product_id } = req.body;

        if (!product_id) {
            return res.status(400).json({
                success: false,
                message: "Product ID is required."
            });
        }

        const added = await Wishlist.addToWishlist(userId, product_id);

        if (!added) {
            return res.status(409).json({
                success: false,
                message: "Product already exists in wishlist."
            });
        }

        return res.status(201).json({
            success: true,
            message: "Product added to wishlist."
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to add product to wishlist."
        });
    }
};

// Get User Wishlist
exports.getWishlist = async (req, res) => {
    try {

        const userId = req.user.id;

        const wishlist = await Wishlist.getWishlist(userId);

        return res.status(200).json({
            success: true,
            count: wishlist.length,
            wishlist
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch wishlist."
        });
    }
};

// Remove Item from Wishlist
exports.removeFromWishlist = async (req, res) => {
    try {

        const wishlistId = req.params.id;

        const deleted = await Wishlist.removeFromWishlist(wishlistId);

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: "Wishlist item not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Item removed from wishlist."
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to remove wishlist item."
        });
    }
};