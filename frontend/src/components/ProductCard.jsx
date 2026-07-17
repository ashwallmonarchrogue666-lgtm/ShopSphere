import { useState } from "react";
import { Link } from "react-router-dom";
import { addToCart } from "../services/api";

function ProductCard({ product }) {
  const [loading, setLoading] = useState(false);

  async function handleAddToCart() {
    setLoading(true);
    try {
      await addToCart(product.id, 1);
    } catch (error) {
      console.error("Error adding to cart:", error);
    } finally {
      setLoading(false);
    }
  }
  async function handleAddToCart() {
  try {
    setLoading(true);

    const data = await addToCart(product.id);

    alert(data.message);

  } catch (error) {
    alert(error.message);
  } finally {
    setLoading(false);
  }
}

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-2">

     <img
  src={
    product.image
      ? `/images/${product.image}`
      : "https://placehold.co/600x400?text=ShopSphere"
  }
  alt={product.name}
  className="w-full h-56 object-cover"
/>

      <div className="p-5">

        <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm mb-3">
          {product.category}
        </span>

        <h2 className="text-xl font-bold mb-2">
          {product.name}
        </h2>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        <div className="flex justify-between items-center mb-3">

          <span className="text-2xl font-bold text-blue-600">
            ₹{product.price}
          </span>

          <span className="text-yellow-500">
            ⭐⭐⭐⭐⭐
          </span>

        </div>

        <p
          className={`font-semibold mb-4 ${
            product.stock > 0 ? "text-green-600" : "text-red-600"
          }`}
        >
          {product.stock > 0
            ? `In Stock (${product.stock})`
            : "Out of Stock"}
        </p>

        <div className="flex gap-3">

        <button
         onClick={handleAddToCart}
         disabled={loading}
         className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400">
         {loading ? "Adding..." : "Add to Cart"}
        </button>

          <Link
            to={`/products/${product.id}`}
            className="flex-1 border border-blue-600 text-blue-600 py-2 rounded-lg text-center hover:bg-blue-600 hover:text-white transition"
          >
            View
          </Link>

        </div>

      </div>
    </div>
  );
}

export default ProductCard;