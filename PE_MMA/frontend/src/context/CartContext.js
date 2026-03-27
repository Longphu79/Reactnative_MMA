import React, { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {

    const exist = cart.find(p => p._id === product._id);

    if (exist) {

      setCart(
        cart.map(p =>
          p._id === product._id
            ? { ...p, quantity: p.quantity + 1 }
            : p
        )
      );

    } else {

      setCart([...cart, { ...product, quantity: 1 }]);

    }

  };

  const removeFromCart = (id) => {
    setCart(cart.filter(p => p._id !== id));
  };

  const updateQuantity = (id, quantity) => {

    setCart(
      cart.map(p =>
        p._id === id
          ? { ...p, quantity }
          : p
      )
    );

  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};