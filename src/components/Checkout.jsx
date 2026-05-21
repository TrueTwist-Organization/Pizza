import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useCustomizer } from '../context/CustomizerContext';
import { CreditCard, CheckCircle2, ArrowLeft, ShieldCheck } from 'lucide-react';
import { formatPrice } from '../utils/formatPrice';
import './Checkout.css';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useCustomizer();
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  // Calculate tax and final total
  const taxRate = 0.08;
  const taxAmount = cartTotal * taxRate;
  const finalTotal = cartTotal + taxAmount;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const formatCardNumber = (value) => {
    return value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim();
  };

  const handleCardChange = (e) => {
    const formatted = formatCardNumber(e.target.value);
    if (formatted.length <= 19) { // 16 digits + 3 spaces
      setFormData(prev => ({ ...prev, cardNumber: formatted }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSuccess(true);
    // Wait for animation, then route to tracker and clear cart
    setTimeout(() => {
      navigate('/tracking', { state: { orderItems: cart } });
      clearCart();
    }, 3500);
  };

  if (isSuccess) {
    return (
      <div className="checkout-page success-view">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", bounce: 0.5 }}
          className="success-card"
        >
          <CheckCircle2 size={80} className="success-icon" />
          <h1>Payment Successful!</h1>
          <p>Your gourmet pizza is being prepared and will be out for delivery soon.</p>
          <div className="receipt-loader"></div>
          <p className="redirect-text">Redirecting to order tracker...</p>
        </motion.div>
      </div>
    );
  }

  // Redirect if cart is empty
  if (cart.length === 0) {
    return (
      <div className="checkout-page empty-checkout">
        <h2>Your cart is empty!</h2>
        <button onClick={() => navigate('/')} className="back-home-btn">Go back to Menu</button>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        
        <button onClick={() => navigate('/')} className="back-btn">
          <ArrowLeft size={20} /> Back to Menu
        </button>

        <div className="checkout-grid">
          {/* Left Column: Payment Form */}
          <div className="checkout-form-section">
            <div className="form-header">
              <h2>Secure Checkout</h2>
              <p>Complete your payment details below</p>
            </div>

            <form onSubmit={handleSubmit} className="payment-form">
              {/* Delivery Details */}
              <div className="form-section">
                <h3>Delivery Details</h3>
                <div className="input-group">
                  <label>Full Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="John Doe" />
                </div>
                <div className="input-group">
                  <label>Email Address</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="john@example.com" />
                </div>
                <div className="input-group">
                  <label>Delivery Address</label>
                  <textarea name="address" value={formData.address} onChange={handleChange} required placeholder="123 Pizza Street, Food City" rows="2"></textarea>
                </div>
              </div>

              {/* Payment Details */}
              <div className="form-section">
                <div className="payment-header-row">
                  <h3>Payment Method</h3>
                  <div className="secure-badge">
                    <ShieldCheck size={16} /> 256-bit Encrypted
                  </div>
                </div>
                
                {/* Credit Card UI Simulation */}
                <div className="credit-card-simulation">
                  <div className="card-chip"></div>
                  <div className="card-number-display">
                    {formData.cardNumber || '**** **** **** ****'}
                  </div>
                  <div className="card-details-display">
                    <div className="card-holder">
                      <span>Card Holder</span>
                      <p>{formData.name || 'YOUR NAME'}</p>
                    </div>
                    <div className="card-expiry">
                      <span>Expires</span>
                      <p>{formData.expiry || 'MM/YY'}</p>
                    </div>
                  </div>
                </div>

                <div className="input-group">
                  <label>Card Number</label>
                  <div className="card-input-wrapper">
                    <CreditCard size={20} className="card-icon" />
                    <input 
                      type="text" 
                      value={formData.cardNumber} 
                      onChange={handleCardChange} 
                      required 
                      placeholder="0000 0000 0000 0000" 
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="input-group half">
                    <label>Expiry Date</label>
                    <input type="text" name="expiry" value={formData.expiry} onChange={handleChange} required placeholder="MM/YY" maxLength="5" />
                  </div>
                  <div className="input-group half">
                    <label>CVV</label>
                    <input type="password" name="cvv" value={formData.cvv} onChange={handleChange} required placeholder="***" maxLength="3" />
                  </div>
                </div>
              </div>

              <button type="submit" className="pay-now-btn">
                Pay {formatPrice(finalTotal, 2)}
              </button>
            </form>
          </div>

          {/* Right Column: Order Summary */}
          <div className="checkout-summary-section">
            <div className="summary-card">
              <h3>Order Summary</h3>
              
              <div className="summary-items-scroll">
                {cart.map(item => (
                  <div key={item.cartId} className="summary-item">
                    <img src={item.image} alt={item.name} className="summary-item-img" />
                    <div className="summary-item-details">
                      <h4>{item.name}</h4>
                      <p>Qty: {item.quantity || 1}</p>
                    </div>
                    <div className="summary-item-price">
                      {formatPrice((item.totalPrice) * (item.quantity || 1), 2)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="summary-totals">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>{formatPrice(cartTotal, 2)}</span>
                </div>
                <div className="summary-row">
                  <span>Tax (8%)</span>
                  <span>{formatPrice(taxAmount, 2)}</span>
                </div>
                <div className="summary-row">
                  <span>Delivery Fee</span>
                  <span className="free-text">FREE</span>
                </div>
                <div className="summary-divider"></div>
                <div className="summary-row total-row">
                  <span>Total</span>
                  <span>{formatPrice(finalTotal, 2)}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Checkout;
