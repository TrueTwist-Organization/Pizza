import React, { createContext, useContext, useState } from 'react';

const CustomizerContext = createContext();

export const CustomizerProvider = ({ children }) => {
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [customizerPizza, setCustomizerPizza] = useState(null);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Authentication State
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('premium_pizza_user');
    return saved ? JSON.parse(saved) : null;
  });

  const loginUser = (userInfo) => {
    setUser(userInfo);
    localStorage.setItem('premium_pizza_user', JSON.stringify(userInfo));
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem('premium_pizza_user');
  };

  const openCustomizer = (pizza) => {
    setCustomizerPizza(pizza);
    setIsCustomizerOpen(true);
  };

  const closeCustomizer = () => {
    setIsCustomizerOpen(false);
    setCustomizerPizza(null);
  };

  const openCart = () => {
    setIsCartOpen(true);
  };

  const closeCart = () => {
    setIsCartOpen(false);
  };

  const addToCart = (customizedItem) => {
    const cartId = `${customizedItem.id}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    setCart((prevCart) => [...prevCart, { ...customizedItem, cartId }]);
  };

  const removeFromCart = (cartId) => {
    setCart((prevCart) => prevCart.filter((item) => item.cartId !== cartId));
  };

  const updateQuantity = (cartId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(cartId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.cartId === cartId ? { ...item, quantity: newQty } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((count, item) => count + (item.quantity || 1), 0);
  const cartTotal = cart.reduce((total, item) => total + item.totalPrice * (item.quantity || 1), 0);

  return (
    <CustomizerContext.Provider
      value={{
        isCustomizerOpen,
        customizerPizza,
        cart,
        cartCount,
        cartTotal,
        isCartOpen,
        openCustomizer,
        closeCustomizer,
        openCart,
        closeCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        user,
        loginUser,
        logoutUser,
      }}
    >
      {children}
    </CustomizerContext.Provider>
  );
};

export const useCustomizer = () => {
  const context = useContext(CustomizerContext);
  if (!context) {
    throw new Error('useCustomizer must be used within a CustomizerProvider');
  }
  return context;
};
