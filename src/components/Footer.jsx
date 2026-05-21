import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  ArrowUp, 
  Send, 
  Check,
  Copy
} from 'lucide-react';
import logo from '../assets/logo.png';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [copiedText, setCopiedText] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 5000);
    }
  };

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(''), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-container">
        {/* Brand Column */}
        <div className="footer-brand">
          <motion.h2 
            className="logo"
            whileHover={{ scale: 1.03 }}
          >
            <motion.img 
              src={logo} 
              alt="Premium Pizza Logo" 
              className="logo-img" 
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
            Premium<span className="text-primary">Pizza</span>
          </motion.h2>
          <p>Freshly baked happiness in every slice! Bringing families together since 2026.</p>
          
          {/* Social Icons */}
          <div className="social-links">
            <motion.a href="#" whileHover={{ scale: 1.2, color: '#E1306C' }} className="social-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </motion.a>
            <motion.a href="#" whileHover={{ scale: 1.2, color: '#1877F2' }} className="social-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </motion.a>
            <motion.a href="#" whileHover={{ scale: 1.2, color: '#1DA1F2' }} className="social-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
              </svg>
            </motion.a>
          </div>
        </div>
        
        {/* Navigation Links Column */}
        <div className="footer-links-wrapper">
          <div className="link-group">
            <h3>Navigation</h3>
            <ul>
              <li><motion.a whileHover={{ x: 5 }} href="/">Home</motion.a></li>
              <li><motion.a whileHover={{ x: 5 }} href="/specialties">Specialties</motion.a></li>
              <li><motion.a whileHover={{ x: 5 }} href="/about">About Us</motion.a></li>
            </ul>
          </div>
          
          {/* Contact Column with Copy-to-Clipboard */}
          <div className="link-group">
            <h3>Contact Us</h3>
            <ul className="contact-list">
              <li 
                onClick={() => handleCopy('hello@premiumpizza.com', 'email')}
                className="interactive-contact"
                title="Click to copy email"
              >
                <Mail size={16} className="contact-icon" />
                <span>hello@premiumpizza.com</span>
                <span className="copy-action-btn"><Copy size={12} /></span>
                <AnimatePresence>
                  {copiedText === 'email' && (
                    <motion.span 
                      initial={{ opacity: 0, y: 10, scale: 0.8 }}
                      animate={{ opacity: 1, y: -25, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.8 }}
                      className="copied-tooltip"
                    >
                      Copied!
                    </motion.span>
                  )}
                </AnimatePresence>
              </li>
              
              <li 
                onClick={() => handleCopy('+91 123 456 7890', 'phone')}
                className="interactive-contact"
                title="Click to copy phone number"
              >
                <Phone size={16} className="contact-icon" />
                <span>+91 123 456 7890</span>
                <span className="copy-action-btn"><Copy size={12} /></span>
                <AnimatePresence>
                  {copiedText === 'phone' && (
                    <motion.span 
                      initial={{ opacity: 0, y: 10, scale: 0.8 }}
                      animate={{ opacity: 1, y: -25, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.8 }}
                      className="copied-tooltip"
                    >
                      Copied!
                    </motion.span>
                  )}
                </AnimatePresence>
              </li>
              
              <li className="contact-item-static">
                <MapPin size={16} className="contact-icon" />
                <span>Naples Square, Italy</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Subscription Column */}
        <div className="footer-newsletter">
          <h3>Stay Updated</h3>
          <p>Subscribe to receive news, recipes, and exclusive 15% off coupon codes!</p>
          
          <form onSubmit={handleSubscribe} className="newsletter-form">
            <div className="input-group">
              <input 
                type="email" 
                placeholder="Enter your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubscribed}
                required
              />
              <motion.button 
                type="submit"
                whileTap={{ scale: 0.95 }}
                className={isSubscribed ? 'success' : ''}
              >
                {isSubscribed ? <Check size={18} /> : <Send size={18} />}
              </motion.button>
            </div>
          </form>
          <AnimatePresence>
            {isSubscribed && (
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="subscription-success-msg"
              >
                🎉 Thanks! Check your inbox for a 15% discount!
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container bottom-wrapper">
          <div className="bottom-info">
            <p>&copy; 2026 Premium Pizza. All rights reserved.</p>
            <p className="credits-text">
              Designed by{' '}
              <a
                href="https://truetwist.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="credit-brand"
              >
                True Twist
              </a>
              {' '}and marketing done by{' '}
              <a
                href="https://369network.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="credit-brand"
              >
                369 Network
              </a>
            </p>
          </div>
          
          {/* Scroll to Top button */}
          <motion.button 
            onClick={scrollToTop}
            whileHover={{ scale: 1.15, backgroundColor: 'var(--color-primary)', color: '#fff' }}
            whileTap={{ scale: 0.9 }}
            className="back-to-top"
            title="Back to Top"
          >
            <ArrowUp size={18} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
