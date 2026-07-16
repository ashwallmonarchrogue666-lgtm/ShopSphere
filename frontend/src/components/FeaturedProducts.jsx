import { Link } from "react-router-dom";

function FeaturedProducts() {
  return (
    <section className="py-16 bg-gray-100 text-center">
      <h2 className="text-4xl font-bold mb-8">
        Featured Products
      </h2>

      <Link
        to="/products"
        className="bg-blue-600 text-white px-8 py-3 rounded-lg"
      >
        View Products
      </Link>
    </section>
  );
}

export default FeaturedProducts;