import { useEffect, useState } from "react";
import { getOrders } from "../services/api";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchOrders() {
      try {
        const data = await getOrders();
        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="p-10 text-center">
        Loading Orders...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-10 text-red-600 text-center">
        {error}
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-8">
        My Orders
      </h1>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order) => (
          <div
            key={order.id}
            className="border rounded-xl p-6 mb-5 shadow-sm"
          >
            <h2 className="text-xl font-bold">
              Order #{order.id}
            </h2>

            <p className="mt-2">
              Status:
              <span className="font-semibold ml-2">
                {order.status}
              </span>
            </p>

            <p className="mt-2">
              Total:
              <span className="font-semibold ml-2">
                ₹{order.total_amount}
              </span>
            </p>

            <p className="mt-2 text-gray-500">
              {new Date(order.created_at).toLocaleString()}
            </p>

          </div>
        ))
      )}

    </div>
  );
}

export default Orders;