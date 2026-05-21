import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { X, Trash2, ShoppingBag, CreditCard, ArrowRight, Plus, Minus } from 'lucide-react';
import { useCustomizer } from '../context/CustomizerContext';
import { formatPrice } from '../utils/formatPrice';
import './CartSidebar.css';

const CartSidebar = () => {
  const navigate = useNavigate();
  const {
    isCartOpen,
    closeCart,
    cart,
    cartTotal,
    removeFromCart,
    updateQuantity,
    clearCart
  } = useCustomizer();

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop Blur Overlay */}
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="cart-backdrop"
          />

          {/* Drawer Sidebar */}
          <motion.div
            key="cart-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="cart-drawer"
          >
            {/* Header */}
            <div className="cart-header">
              <div className="cart-header-title">
                <ShoppingBag className="text-primary animate-pulse" size={24} />
                <h2>Your Gourmet Cart</h2>
              </div>
              <button onClick={closeCart} className="close-cart-btn" aria-label="Close cart">
                <X size={20} />
              </button>
            </div>

            {/* Cart Content */}
            <div className="cart-scrollable-content">
              {cart.length === 0 ? (
                <div className="cart-empty-state">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.05, 0.95, 1] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="cart-empty-icon-wrapper"
                  >
                    <ShoppingBag size={64} className="empty-icon" />
                  </motion.div>
                  <h3>Your Cart is Empty</h3>
                  <p>Time to craft your masterpiece! Browse our menu and customize your perfect gourmet slice.</p>
                  <button onClick={closeCart} className="browse-menu-btn">
                    Explore Menu 🍕
                  </button>
                </div>
              ) : (
                <div className="cart-items-list">
                  <div className="cart-list-header">
                    <span>{cart.length} Gourmet item{cart.length > 1 ? 's' : ''} in cart</span>
                    <button onClick={clearCart} className="clear-cart-text-btn">Clear All</button>
                  </div>

                  {cart.map((item) => {
                    // Normalize attributes
                    const sizeLabel = typeof item.size === 'object' 
                      ? item.size.name 
                      : (item.size === 'S' ? 'Small (8")' : item.size === 'M' ? 'Medium (10")' : item.size === 'L' ? 'Large (12")' : 'Medium (10")');

                    const cheeseLabel = typeof item.cheese === 'object' ? item.cheese.name : item.cheese;
                    const sauceLabel = typeof item.sauce === 'object' ? item.sauce.name : item.sauce;

                    return (
                      <motion.div
                        key={item.cartId}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 100 }}
                        className="cart-item-card"
                      >
                        {/* Image Column */}
                        <div className="cart-item-img-container">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="cart-item-img"
                            style={{ filter: item.filter || 'drop-shadow(0 4px 8px rgba(0,0,0,0.15))' }}
                          />
                        </div>

                        {/* Info Column */}
                        <div className="cart-item-info">
                          <div className="cart-item-header-row">
                            <h4>{item.name}</h4>
                            <span className="cart-item-price-tag">{formatPrice(item.totalPrice * (item.quantity || 1), 2)}</span>
                          </div>

                          {/* Attributes Summary */}
                          <div className="cart-item-details">
                            <div className="detail-row">
                              <span>Size: <strong>{sizeLabel}</strong></span>
                              <span className="bullet-sep">•</span>
                              <span>Cheese: <strong>{cheeseLabel}</strong></span>
                            </div>
                            <div className="detail-row">
                              <span>Sauce: <strong>{sauceLabel}</strong></span>
                            </div>

                            {/* Custom Toppings */}
                            {item.toppings && item.toppings.length > 0 && (
                              <div className="cart-item-toppings-box">
                                {item.toppings.map((t, idx) => (
                                  <span key={idx} className="cart-topping-badge">
                                    {t.emoji} {t.name}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Controls Row */}
                          <div className="cart-item-controls-row">
                            <div className="quantity-selector">
                              <button
                                onClick={() => updateQuantity(item.cartId, (item.quantity || 1) - 1)}
                                className="qty-btn"
                                aria-label="Decrease quantity"
                              >
                                <Minus size={14} />
                              </button>
                              <span className="qty-val">{item.quantity || 1}</span>
                              <button
                                onClick={() => updateQuantity(item.cartId, (item.quantity || 1) + 1)}
                                className="qty-btn"
                                aria-label="Increase quantity"
                              >
                                <Plus size={14} />
                              </button>
                            </div>

                            <button
                              onClick={() => removeFromCart(item.cartId)}
                              className="remove-item-btn"
                              title="Remove item"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {cart.length > 0 && (
              <div className="cart-footer">
                <div className="summary-details">
                  <div className="summary-row">
                    <span>Subtotal</span>
                    <span>{formatPrice(cartTotal, 2)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Gourmet Delivery</span>
                    <span className="text-free">FREE</span>
                  </div>
                  <div className="summary-row total-row">
                    <span>Total Amount</span>
                    <span className="total-amount">{formatPrice(cartTotal, 2)}</span>
                  </div>
                </div>

                <button onClick={handleCheckout} className="checkout-btn">
                  <span>Proceed to Checkout</span>
                  <div className="checkout-btn-icon-wrapper">
                    <CreditCard size={18} />
                    <ArrowRight size={18} className="arrow-icon" />
                  </div>
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartSidebar;
