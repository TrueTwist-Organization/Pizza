import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingBag, Menu, X, LogOut, User } from 'lucide-react';
import { useCustomizer } from '../context/CustomizerContext';
import logo from '../assets/logo.png';
import './Navbar.css';

const Navbar = () => {
  const { cartCount, openCart, user, logoutUser } = useCustomizer();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container container">
        <Link to="/" className="logo" onClick={() => setIsMobileMenuOpen(false)}>
          <img src={logo} alt="Premium Pizza Logo" className="logo-img" />
          <span className="logo-text">Premium<span className="text-primary">Pizza</span></span>
        </Link>
        
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/specialties" className="nav-link">Specialties</Link>
          <Link to="/dine-in" className="nav-link">Dine In</Link>
          <Link to="/simulator" className="nav-link nav-link-lab">🧀 Cheese Lab</Link>
          <Link to="/about" className="nav-link">About Us</Link>
          <Link to="/contact" className="nav-link">Contact Us</Link>
        </div>
 
        <div className="nav-right">
          {/* Cart Icon */}
          <div className="cart-icon-wrapper" title="Your Cart" onClick={() => { openCart(); setIsMobileMenuOpen(false); }} style={{ cursor: 'pointer' }}>
            <ShoppingBag size={20} />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                  className="cart-badge"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Profile Icon (Visible only on mobile) */}
          <Link to={user ? "/profile" : "/signin"} className="mobile-profile-icon">
            <User size={22} />
          </Link>

          {/* User Authentication Display (Desktop) */}
          {user ? (
            <div className="user-profile-menu">
              <Link to="/profile" className="user-badge" title={`Signed in as ${user.name}`}>
                <User size={16} className="user-badge-icon" />
                <span className="user-detail-text">{user.detail}</span>
              </Link>
              <button onClick={logoutUser} className="logout-btn" title="Sign Out">
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <Link to="/signin" className="signin-btn">
              Sign In
            </Link>
          )}

          {/* Hamburger Menu Toggle (Mobile view only) */}
          <div className="mobile-menu-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </div>
        </div>
      </div>

      {/* Mobile Vertical Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="mobile-nav-drawer"
          >
            <div className="mobile-nav-links">
              <Link to="/" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
              <Link to="/specialties" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Specialties</Link>
              <Link to="/dine-in" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Dine In</Link>
              <Link to="/simulator" className="mobile-nav-link mobile-nav-link-lab" onClick={() => setIsMobileMenuOpen(false)}>🧀 Cheese Lab</Link>
              <Link to="/about" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>About Us</Link>
              <Link to="/contact" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Contact Us</Link>
              
              <div className="mobile-nav-divider"></div>

              {user ? (
                <div className="mobile-user-section">
                  <Link to="/profile" className="mobile-user-badge" onClick={() => setIsMobileMenuOpen(false)}>
                    <User size={16} className="mobile-user-icon" />
                    <span className="mobile-user-text">{user.detail}</span>
                  </Link>
                  <button 
                    onClick={() => { 
                      logoutUser(); 
                      setIsMobileMenuOpen(false); 
                    }} 
                    className="mobile-logout-btn"
                  >
                    <LogOut size={16} />
                    <span>Sign Out</span>
                  </button>
                </div>
              ) : (
                <Link to="/signin" className="mobile-signin-btn" onClick={() => setIsMobileMenuOpen(false)}>
                  Sign In
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
