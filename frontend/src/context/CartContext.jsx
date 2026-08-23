import { createContext, useState, useEffect, useContext } from "react";
import { AuthContext } from "./AuthContext";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { userInfo } = useContext(AuthContext);

  const [cartItems, setCartItems] = useState([]);

  // Create a separate cart key for each logged-in user
  useEffect(() => {
    if (!userInfo || !userInfo._id) {
      setCartItems([]);
      return;
    }

    const cartKey = `cartItems_${userInfo._id}`;
    const stored = localStorage.getItem(cartKey);

    setCartItems(stored ? JSON.parse(stored) : []);
  }, [userInfo]);

  // Save cart for the current user
  useEffect(() => {
    if (!userInfo || !userInfo._id) {
      return;
    }

    const cartKey = `cartItems_${userInfo._id}`;

    localStorage.setItem(cartKey, JSON.stringify(cartItems));
  }, [cartItems, userInfo]);

  const addToCart = (product, qty = 1) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (item) => item._id === product._id
      );

      if (existing) {
        return prev.map((item) =>
          item._id === product._id
            ? { ...item, qty: item.qty + qty }
            : item
        );
      }

      return [...prev, { ...product, qty }];
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prev) =>
      prev.filter((item) => item._id !== id)
    );
  };

  const updateQty = (id, qty) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item._id === id ? { ...item, qty } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};