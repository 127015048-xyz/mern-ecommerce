import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { CartContext } from "../context/CartContext";

const Checkout = () => {
  const { cartItems, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("");
  const [error, setError] = useState("");

  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shippingPrice = itemsPrice > 100 ? 0 : 10;
  const totalPrice = itemsPrice + shippingPrice;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const orderItems = cartItems.map((item) => ({
        name: item.name,
        qty: item.qty,
        image: item.image,
        price: item.price,
        product: item._id,
      }));

      const { data } = await api.post("/orders", {
        orderItems,
        shippingAddress: { address, city, postalCode, country },
        paymentMethod: "Cash on Delivery",
        itemsPrice,
        shippingPrice,
        totalPrice,
      });

      clearCart();
      navigate(`/orders`);
      console.log("Order placed:", data._id);
    } catch (err) {
      setError(err.response?.data?.message || "Could not place order");
    }
  };

  if (cartItems.length === 0) {
    return <div className="container"><p>Your cart is empty.</p></div>;
  }

  return (
    <div className="container">
      <form onSubmit={handleSubmit}>
        <h2>Shipping Details</h2>
        {error && <p className="error">{error}</p>}
        <label>Address</label>
        <input value={address} onChange={(e) => setAddress(e.target.value)} required />
        <label>City</label>
        <input value={city} onChange={(e) => setCity(e.target.value)} required />
        <label>Postal Code</label>
        <input value={postalCode} onChange={(e) => setPostalCode(e.target.value)} required />
        <label>Country</label>
        <input value={country} onChange={(e) => setCountry(e.target.value)} required />

        <div className="summary-box" style={{ maxWidth: "100%", margin: "10px 0" }}>
          <p>Items: ${itemsPrice.toFixed(2)}</p>
          <p>Shipping: ${shippingPrice.toFixed(2)}</p>
          <p><strong>Total: ${totalPrice.toFixed(2)}</strong></p>
        </div>

        <button type="submit">Place Order (Cash on Delivery)</button>
      </form>
    </div>
  );
};

export default Checkout;
