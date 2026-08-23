import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { userInfo, logout } = useContext(AuthContext);
  const { cartItems } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const totalQty = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <div className="navbar">
      {/* Logo + Brand */}
      <Link to="/" className="brand">
        <img src="/logo.png" alt="MERN Shop Logo" />

        <div className="brand-text">
          <div className="brand-name">
            <span className="mern">MERN</span>
            <span className="shop">SHOP</span>
          </div>
          <span className="tagline">YOUR STYLE. YOUR CHOICE.</span>
        </div>
      </Link>

      {/* Navigation Links */}
      <div className="links">
        <Link to="/">Home</Link>

        <Link to="/cart" className="cart-link">
          Cart
          <span className="cart-count">{totalQty}</span>
        </Link>

        {userInfo ? (
          <>
            <Link to="/orders">My Orders</Link>

            <span className="welcome">
              Hi, {userInfo.name}
            </span>

            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;