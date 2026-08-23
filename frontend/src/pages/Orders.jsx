import { useEffect, useState } from "react";
import api from "../api/axios";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get("/orders/myorders");
        setOrders(data);
      } catch (err) {
        setError("Could not load orders");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container">
      <h2>My Orders</h2>
      {error && <p className="error">{error}</p>}
      {orders.length === 0 && !error && <p>You have no orders yet.</p>}
      {orders.map((order) => (
        <div className="order-item" key={order._id}>
          <div>
            <p style={{ margin: 0 }}><strong>Order #{order._id.slice(-6)}</strong></p>
            <p style={{ margin: 0 }}>Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
            <p style={{ margin: 0 }}>Items: {order.orderItems.length}</p>
          </div>
          <div style={{ textAlign: "right" }}>
            <p className="price">${order.totalPrice.toFixed(2)}</p>
            <p>{order.isDelivered ? "Delivered" : "Processing"}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Orders;
