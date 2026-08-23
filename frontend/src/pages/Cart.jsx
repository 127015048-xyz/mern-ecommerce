import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

const Cart = () => {
  const { cartItems, removeFromCart, updateQty } = useContext(CartContext);
  const { userInfo } = useContext(AuthContext);
  const navigate = useNavigate();

  const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handleCheckout = () => {
    if (!userInfo) {
      navigate("/login");
    } else {
      navigate("/checkout");
    }
  };

  return (
    <div className="container">
      <h2>Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty. <Link to="/">Go shopping</Link></p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div className="cart-item" key={item._id}>
              <div className="cart-item-info">
                <img src={item.image} alt={item.name} />
                <div>
                  <p style={{ margin: 0 }}>{item.name}</p>
                  <p style={{ margin: 0 }} className="price">${item.price.toFixed(2)}</p>
                </div>
              </div>
              <select
                value={item.qty}
                onChange={(e) => updateQty(item._id, Number(e.target.value))}
                style={{ maxWidth: "80px", margin: 0 }}
              >
                {[...Array(item.countInStock || 10).keys()].map((x) => (
                  <option key={x + 1} value={x + 1}>{x + 1}</option>
                ))}
              </select>
              <button onClick={() => removeFromCart(item._id)}>Remove</button>
            </div>
          ))}

          <div className="summary-box">
            <h3>Total: ${total.toFixed(2)}</h3>
            <button onClick={handleCheckout}>Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
