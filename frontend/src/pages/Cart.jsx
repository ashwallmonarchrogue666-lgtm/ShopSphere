import { useEffect, useState } from "react";
import {
  getCart,
  updateCartQuantity,
  removeCartItem,
  checkout,
} from "../services/api";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchCart() {
    try {
      const data = await getCart();
      setCartItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCart();
  }, []);

  async function increaseQuantity(item) {
    await updateCartQuantity(item.id, item.quantity + 1);
    fetchCart();
  }

  async function decreaseQuantity(item) {
    if (item.quantity <= 1) return;

    await updateCartQuantity(item.id, item.quantity - 1);
    fetchCart();
  }

  async function removeItem(id) {
    await removeCartItem(id);
    fetchCart();
  }
  async function handleCheckout() {
  try {
    const data = await checkout();

    alert(
      `Order Placed!\n\nOrder ID: ${data.orderId}\nTotal: ₹${data.totalAmount}`
    );

    fetchCart();

  } catch (error) {
    alert(error.message);
  }
}

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (loading) {
    return <div className="p-10 text-center">Loading...</div>;
  }

  if (error) {
    return <div className="p-10 text-red-600">{error}</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-8">
        Shopping Cart
      </h1>

      {cartItems.length === 0 ? (
        <h2>Your cart is empty.</h2>
      ) : (
        <>
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="border rounded-xl p-5 mb-5 flex justify-between items-center"
            >
              <div>
                <h2 className="text-xl font-bold">
                  {item.name}
                </h2>

                <p>₹{item.price}</p>
              </div>

              <div className="flex items-center gap-3">

                <button
                  onClick={() => decreaseQuantity(item)}
                  className="bg-gray-200 px-3 py-1 rounded"
                >
                  -
                </button>

                <span className="font-bold">
                  {item.quantity}
                </span>

                <button
                  onClick={() => increaseQuantity(item)}
                  className="bg-gray-200 px-3 py-1 rounded"
                >
                  +
                </button>

              </div>

              <div>

                <p className="font-bold mb-3">
                  ₹{item.price * item.quantity}
                </p>

                <button
                  onClick={() => removeItem(item.id)}
                  className="bg-red-600 text-white px-4 py-2 rounded"
                >
                  Remove
                </button>

              </div>

            </div>
          ))}

          <div className="text-right mt-8">

  <h2 className="text-3xl font-bold mb-4">
    Total: ₹{total}
  </h2>

  <button
    onClick={handleCheckout}
    className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold"
  >
    Checkout
  </button>

</div>
        </>
      )}

    </div>
  );
}

export default Cart;