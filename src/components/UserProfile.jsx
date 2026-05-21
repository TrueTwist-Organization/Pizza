import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, MapPin, Clock, Star, Edit3, Settings, LogOut, ChevronRight, Package, CreditCard } from 'lucide-react';
import { useCustomizer } from '../context/CustomizerContext';
import './UserProfile.css';

const MOCK_ORDERS = [
  {
    id: '#ORD-9842',
    date: 'Oct 15, 2023',
    status: 'Delivered',
    total: '₹849',
    items: [
      { name: 'Spicy Pepperoni (L)', qty: 1 },
      { name: 'Garlic Breadsticks', qty: 1 }
    ]
  },
  {
    id: '#ORD-9721',
    date: 'Sep 28, 2023',
    status: 'Delivered',
    total: '₹1250',
    items: [
      { name: 'Custom Truffle Mushroom (M)', qty: 1 },
      { name: 'Margherita (L)', qty: 1 },
      { name: 'Coke (750ml)', qty: 1 }
    ]
  }
];

const UserProfile = () => {
  const { user, logoutUser, addToCart, openCart } = useCustomizer();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/signin');
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  const handleReorder = (order) => {
    // Basic mock reorder functionality
    // In a real app, this would match items to the menu database
    // For now, we'll just open the cart
    openCart();
  };

  return (
    <div className="profile-page">
      <div className="profile-container container">
        
        {/* Profile Sidebar */}
        <motion.div 
          className="profile-sidebar"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="profile-user-card">
            <div className="profile-avatar">
              <User size={40} />
            </div>
            <div className="profile-user-info">
              <h2>{user.name}</h2>
              <p>{user.detail}</p>
            </div>
            <button className="edit-profile-btn" title="Edit Profile">
              <Edit3 size={16} />
            </button>
          </div>

          <div className="profile-nav">
            <button className="profile-nav-item active">
              <Package size={20} />
              <span>Order History</span>
            </button>
            <button className="profile-nav-item">
              <MapPin size={20} />
              <span>Saved Addresses</span>
            </button>
            <button className="profile-nav-item">
              <CreditCard size={20} />
              <span>Payment Methods</span>
            </button>
            <button className="profile-nav-item">
              <Settings size={20} />
              <span>Settings</span>
            </button>
          </div>

          <button className="profile-logout-btn" onClick={handleLogout}>
            <LogOut size={20} />
            <span>Sign Out</span>
          </button>
        </motion.div>

        {/* Profile Content Area */}
        <motion.div 
          className="profile-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="profile-content-header">
            <h1>Order History</h1>
            <p>View and reorder your past favorites.</p>
          </div>

          <div className="orders-list">
            {MOCK_ORDERS.map((order, index) => (
              <motion.div 
                key={order.id}
                className="order-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * index }}
              >
                <div className="order-card-header">
                  <div className="order-id-date">
                    <h3>{order.id}</h3>
                    <span>{order.date}</span>
                  </div>
                  <div className="order-status delivered">
                    <CheckCircleIcon size={16} />
                    <span>{order.status}</span>
                  </div>
                </div>

                <div className="order-items">
                  {order.items.map((item, i) => (
                    <div key={i} className="order-item-line">
                      <span className="item-qty">{item.qty}x</span>
                      <span className="item-name">{item.name}</span>
                    </div>
                  ))}
                </div>

                <div className="order-card-footer">
                  <span className="order-total">{order.total}</span>
                  <div className="order-actions">
                    <button className="rate-btn">
                      <Star size={16} />
                      <span>Rate</span>
                    </button>
                    <button className="reorder-btn" onClick={() => handleReorder(order)}>
                      <Clock size={16} />
                      <span>Reorder</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="loyalty-banner">
            <div className="loyalty-icon">⭐</div>
            <div className="loyalty-text">
              <h3>Pizza Points</h3>
              <p>You have <strong>450 points</strong>. Only 50 more points for a free Classic Margherita!</p>
            </div>
            <button className="loyalty-btn">Redeem</button>
          </div>

        </motion.div>
      </div>
    </div>
  );
};

// Quick mock icon to avoid importing lucide CheckCircle2 if not in standard list, though it should be.
const CheckCircleIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

export default UserProfile;
