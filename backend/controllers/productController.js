const productModel = require("../models/productModel");

// Create Product
async function createProduct(req, res) {
    try {
        const {
            name,
            description,
            price,
            stock,
            category,
            image
        } = req.body;

        if (!name || !price) {
            return res.status(400).json({
                success: false,
                message: "Name and price are required."
            });
        }

        const productId = await productModel.createProduct(
            name,
            description,
            price,
            stock,
            category,
            image
        );

        return res.status(201).json({
            success: true,
            message: "Product created successfully.",
            productId
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}

// Get All Products
async function getAllProducts(req, res) {
    try {
        const products = await productModel.getAllProducts();

        return res.status(200).json({
            success: true,
            count: products.length,
            products
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}
// Search Products
async function searchProducts(req, res) {

    try {

        const { search, category, sort } = req.query;

        const products = await productModel.searchProducts(
            search,
            category,
            sort
        );

        return res.status(200).json({
            success: true,
            count: products.length,
            products
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }

}

// Get Product By ID
async function getProductById(req, res) {
    try {
        const product = await productModel.getProductById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found."
            });
        }

        return res.status(200).json({
            success: true,
            product
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}

// Update Product
async function updateProduct(req, res) {
    try {
        const {
            name,
            description,
            price,
            stock,
            category,
            image
        } = req.body;

        const updated = await productModel.updateProduct(
            req.params.id,
            name,
            description,
            price,
            stock,
            category,
            image
        );

        if (!updated) {
            return res.status(404).json({
                success: false,
                message: "Product not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product updated successfully."
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}

// Delete Product
async function deleteProduct(req, res) {
    try {
        const deleted = await productModel.deleteProduct(req.params.id);

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: "Product not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product deleted successfully."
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
    createProduct,
    getAllProducts,
    searchProducts,
    getProductById,
    updateProduct,
    deleteProduct
};