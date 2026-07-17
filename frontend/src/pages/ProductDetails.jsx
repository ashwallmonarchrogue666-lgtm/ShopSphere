import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById, addToCart } from "../services/api";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (error) {
        alert(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  async function handleAddToCart() {
    try {
      await addToCart(product.id);
      alert("Product added to cart.");
    } catch (error) {
      alert(error.message);
    }
  }

  if (loading) {
    return (
      <div className="p-10 text-center">
        Loading product...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="p-10 text-center">
        Product not found.
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-8">

      <Link
        to="/products"
        className="text-blue-600 hover:underline"
      >
        ← Back to Products
      </Link>

      <div className="grid md:grid-cols-2 gap-10 mt-8">

       <img
  src={
    product.image
      ? `/images/${product.image}`
      : "https://placehold.co/600x400?text=ShopSphere"
  }
  alt={product.name}
  className="w-full rounded-xl shadow-lg"
/>

        <div>

          <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full mb-4">
            {product.category}
          </span>

          <h1 className="text-4xl font-bold mb-4">
            {product.name}
          </h1>

          <p className="text-gray-600 mb-6">
            {product.description}
          </p>

          <h2 className="text-3xl font-bold text-blue-600 mb-4">
            ₹{product.price}
          </h2>

          <p
            className={`font-semibold mb-6 ${
              product.stock > 0
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            {product.stock > 0
              ? `In Stock (${product.stock})`
              : "Out of Stock"}
          </p>

          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg"
          >
            Add to Cart
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;