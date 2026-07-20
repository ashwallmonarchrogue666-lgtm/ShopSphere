import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { toast } from "react-hot-toast";
import { addToCart } from "../services/Api";

function ProductCard({ product }) {

  const [loading, setLoading] = useState(false);

  async function handleAddToCart() {
    try {
      setLoading(true);

      const data = await addToCart(product.id);

      toast.success(data.message || "Product added to cart");

    } catch (error) {
      toast.error(error.message || "Failed to add product");
    } finally {
      setLoading(false);
    }
  }


  return (
    <div
      className="
      group
      bg-gradient-to-b
      from-white
      to-gray-50
      rounded-3xl
      overflow-hidden
      border
      border-gray-100
      shadow-sm
      hover:shadow-2xl
      transition-all
      duration-300
      hover:-translate-y-2
      "
    >


      {/* IMAGE SECTION */}

      <div
        className="
        relative
        overflow-hidden
        bg-gray-100
        "
      >

        <img
          src={
            product.image
              ? `/images/${product.image}`
              : "https://placehold.co/600x400?text=ShopSphere"
          }
          onError={(e) => {
            e.target.src =
              "https://placehold.co/600x400?text=ShopSphere";
          }}
          alt={product.name}
          className="
          w-full
          h-64
          object-cover
          transition-transform
          duration-500
          group-hover:scale-110
          "
        />


        {/* Category Badge */}

        <span
          className="
          absolute
          top-4
          left-4
          bg-blue-600
          text-white
          text-xs
          px-3
          py-1
          rounded-full
          font-semibold
          "
        >
          {product.category}
        </span>


        {/* Bestseller Badge */}

        {product.bestseller && (
          <span
            className="
            absolute
            top-4
            right-4
            bg-yellow-400
            text-black
            text-xs
            px-3
            py-1
            rounded-full
            font-bold
            "
          >
            Bestseller
          </span>
        )}


      </div>



      {/* CONTENT */}

      <div className="p-5">


        <h2
          className="
          text-xl
          font-bold
          text-gray-900
          mb-2
          line-clamp-1
          "
        >
          {product.name}
        </h2>



        <p
          className="
          text-gray-500
          text-sm
          mb-4
          line-clamp-2
          "
        >
          {product.description}
        </p>



        {/* PRICE + RATING */}

        <div
          className="
          flex
          justify-between
          items-center
          mb-4
          "
        >

          <span
            className="
            text-2xl
            font-bold
            text-blue-600
            "
          >
            ₹{Number(product.price).toLocaleString("en-IN")}
          </span>


          <span
            className="
            text-yellow-500
            text-sm
            "
          >
            ⭐⭐⭐⭐⭐
          </span>


        </div>




        {/* STOCK */}

        <div className="mb-5">

          {product.stock > 0 ? (

            <span
              className="
              inline-flex
              bg-green-100
              text-green-700
              px-3
              py-1
              rounded-full
              text-xs
              font-semibold
              "
            >
              ✓ In Stock ({product.stock})
            </span>

          ) : (

            <span
              className="
              inline-flex
              bg-red-100
              text-red-700
              px-3
              py-1
              rounded-full
              text-xs
              font-semibold
              "
            >
              Out of Stock
            </span>

          )}

        </div>




        {/* BUTTONS */}

        <div
          className="
          flex
          gap-3
          "
        >


          <button

            onClick={handleAddToCart}

            disabled={
              loading || product.stock === 0
            }

            className="
            flex-1
            flex
            items-center
            justify-center
            gap-2
            bg-blue-600
            text-white
            py-3
            rounded-xl
            font-semibold
            hover:bg-blue-700
            hover:shadow-lg
            transition
            disabled:bg-gray-400
            "
          >

            <ShoppingCart size={18}/>

            {
              loading
              ? "Adding..."
              : "Cart"
            }

          </button>




          <Link

            to={`/products/${product.id}`}

            className="
            flex-1
            border
            border-blue-600
            text-blue-600
            rounded-xl
            flex
            items-center
            justify-center
            font-semibold
            hover:bg-blue-600
            hover:text-white
            hover:shadow-lg
            transition
            "
          >

            View

          </Link>


        </div>


      </div>


    </div>
  );
}


export default ProductCard;