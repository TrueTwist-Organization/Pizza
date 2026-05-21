import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Share2, Sparkles, Star, Camera } from 'lucide-react';
import cheesePullPost from '../assets/cheese-pull-post.png';
import pizzaDiningPost from '../assets/pizza-dining-post.png';
import userCheesePull from '../assets/user_cheese_pull.jpg';
import './SocialGrid.css';

const Instagram = ({ size = 18, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const SocialGrid = () => {
  // Post 1 (Cheese pull) Like State
  const [likes1, setLikes1] = useState(384);
  const [hasLiked1, setHasLiked1] = useState(false);
  const [heartPop1, setHeartPop1] = useState(false);

  // Post 2 (Cozy dining) Like State
  const [likes2, setLikes2] = useState(256);
  const [hasLiked2, setHasLiked2] = useState(false);
  const [heartPop2, setHeartPop2] = useState(false);

  // Interactive Cheese Pull Simulator State
  const [cheeseStretch, setCheeseStretch] = useState(35); // 0 to 100

  // Double tap handlers
  let lastTap1 = 0;
  const handleDoubleTap1 = () => {
    const now = Date.now();
    if (now - lastTap1 < 300) {
      triggerLike1();
    }
    lastTap1 = now;
  };

  const triggerLike1 = () => {
    if (!hasLiked1) {
      setLikes1(prev => prev + 1);
      setHasLiked1(true);
    }
    setHeartPop1(true);
    setTimeout(() => setHeartPop1(false), 900);
  };

  let lastTap2 = 0;
  const handleDoubleTap2 = () => {
    const now = Date.now();
    if (now - lastTap2 < 300) {
      triggerLike2();
    }
    lastTap2 = now;
  };

  const triggerLike2 = () => {
    if (!hasLiked2) {
      setLikes2(prev => prev + 1);
      setHasLiked2(true);
    }
    setHeartPop2(true);
    setTimeout(() => setHeartPop2(false), 900);
  };

  // Get dynamic cheese pull status label
  const getCheeseStatus = () => {
    if (cheeseStretch === 0) return 'Resting Sourdough 🍕';
    if (cheeseStretch < 20) return 'Warm & Soft 🔥';
    if (cheeseStretch < 50) return 'Melty Stretch! 🧀';
    if (cheeseStretch < 80) return 'Epic Cheese Pull! 🌟';
    return 'MOZZARELLA HEAVEN! 👑';
  };

  return (
    <section className="social-grid-section">
      <div className="container">
        
        {/* Header */}
        <div className="social-header">
          <span className="badge-social accent-font">
            <Sparkles size={14} className="sparkle-social" /> Pizza Feed
          </span>
          <h2 className="section-title-social">Community Cheese Pulls</h2>
          <p className="social-subtitle">
            Real reviews, real cheese pulls, and cozy pizza feeds shared by our foodies. 
            Double-tap the visual cards to show your support, or try our live interactive simulator!
          </p>
        </div>

        {/* Masonry Columns Wrapper */}
        <div className="social-masonry-wrapper">
          
          {/* Column 1: Pizza Dining Post & Ticker */}
          <div className="masonry-column">
            
            {/* Instagram Style Cozy Dining Card */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="social-card instagram-post"
              onClick={handleDoubleTap2}
            >
              <div className="post-header">
                <div className="post-user-info">
                  <span className="post-avatar red-gradient-avatar">P</span>
                  <div>
                    <span className="post-username">@pizza_pioneer</span>
                    <span className="post-location">Gourmet Oven Cam</span>
                  </div>
                </div>
                <Instagram size={18} className="instagram-brand-icon" />
              </div>

              <div className="post-image-container">
                <img src={pizzaDiningPost} alt="Cozy Dining Experience" className="post-main-img" />
                
                {/* Heart Pop Overlay */}
                <AnimatePresence>
                  {heartPop2 && (
                    <motion.div 
                      initial={{ scale: 0.2, opacity: 0 }}
                      animate={{ scale: 1.2, opacity: 1 }}
                      exit={{ scale: 0.2, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 350, damping: 15 }}
                      className="heart-overlay"
                    >
                      <Heart size={80} fill="#FF1313" color="#FF1313" className="overlay-heart-svg" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="post-action-bar">
                <div className="action-icons">
                  <button onClick={(e) => { e.stopPropagation(); triggerLike2(); }} className="action-btn">
                    <Heart size={22} fill={hasLiked2 ? "#FF1313" : "none"} color={hasLiked2 ? "#FF1313" : "currentColor"} />
                  </button>
                  <button className="action-btn"><MessageCircle size={22} /></button>
                  <button className="action-btn"><Share2 size={22} /></button>
                </div>
                <span className="likes-count">{likes2} likes</span>
              </div>

              <div className="post-caption-box">
                <p>
                  <span className="caption-user">@pizza_pioneer</span> Cozy wood-fired dining at its peak. The sourdough crust is beautifully blistered and holds its shape perfectly. Absolutely gourmet! 🍕🕯️
                </p>
              </div>
            </motion.div>

            {/* Glowing Text Review Tile */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="social-card review-text-card glow-bronze"
            >
              <div className="review-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="#FFAC0C" color="#FFAC0C" />
                ))}
              </div>
              <p className="review-quote">
                "The customized hot plate builder was a wow factor, but eating the real thing was an absolute explosion. Sourdough dough is beautifully fermented!"
              </p>
              <span className="review-author">— Samantha K., Michelin Critic</span>
            </motion.div>
          </div>

          {/* Column 2: Live Cheese Pull Simulator (CENTERPIECE) */}
          <div className="masonry-column active-column">
            
            {/* The Live Interactive Cheese Pull Simulator Card */}
            <motion.div 
              className="social-card cheese-pull-card glow-red"
              layout
            >
              <div className="card-top-header">
                <span className="card-badge-glow">SIMULATOR GAME</span>
                <span className="card-badge-detail">Try Click & Drag</span>
              </div>

              <h3 className="cheese-card-title">Live Cheese-Pull Simulator</h3>
              <p className="cheese-card-desc">
                Stretch the pizza slice! Watch the dynamic mozzarella strings thin out as you pull the slice upward.
              </p>

              {/* Stretching Visual Area - Using User's Image with 3-Slice Scaling */}
              <div className="stretch-visual-viewport" style={{ padding: 0, background: 'none', border: 'none', height: 'auto', display: 'flex', flexDirection: 'column', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
                
                {/* Top Section: The Slice */}
                <div style={{ width: '100%', height: '140px', overflow: 'hidden', position: 'relative', borderRadius: '20px 20px 0 0' }}>
                  <img src={userCheesePull} alt="Cheese Pull Top" style={{ width: '100%', height: '400px', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }} />
                </div>

                {/* Middle Section: The Stretching Cheese */}
                <div style={{ width: '100%', height: `${120 + cheeseStretch * 1.5}px`, overflow: 'hidden', position: 'relative' }}>
                  <img src={userCheesePull} alt="Cheese Pull Mid" style={{ 
                      width: '100%', 
                      height: '400px',
                      objectFit: 'cover',
                      position: 'absolute', 
                      top: '-140px', 
                      left: 0,
                      transformOrigin: 'center 140px',
                      transform: `scaleY(${(120 + cheeseStretch * 1.5) / 120})` 
                  }} />
                </div>

                {/* Bottom Section: The Pizza Base */}
                <div style={{ width: '100%', height: '140px', overflow: 'hidden', position: 'relative', borderRadius: '0 0 20px 20px' }}>
                  <img src={userCheesePull} alt="Cheese Pull Bottom" style={{ width: '100%', height: '400px', objectFit: 'cover', position: 'absolute', top: '-260px', left: 0 }} />
                </div>
                
              </div>

              {/* Slider Controller */}
              <div className="cheese-pull-slider-box">
                <div className="slider-labels-block">
                  <span className="stretch-label-title">Stretch Intensity</span>
                  <span className="stretch-percentage-badge">{cheeseStretch}% Stretchy</span>
                </div>
                
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={cheeseStretch} 
                  onChange={(e) => setCheeseStretch(Number(e.target.value))}
                  className="premium-range-slider"
                />

                <div className="cheese-status-banner-gourmet">
                  <span className="cheese-status-text-live">
                    {getCheeseStatus()}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Column 3: Instagram Cheese Pull Post & Review */}
          <div className="masonry-column">
            
            {/* Instagram Style Cheese Pull Post */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="social-card instagram-post"
              onClick={handleDoubleTap1}
            >
              <div className="post-header">
                <div className="post-user-info">
                  <span className="post-avatar red-gradient-avatar">C</span>
                  <div>
                    <span className="post-username">@cheese_connoisseur</span>
                    <span className="post-location">Campania, Italy</span>
                  </div>
                </div>
                <Instagram size={18} className="instagram-brand-icon" />
              </div>

              <div className="post-image-container">
                <img src={cheesePullPost} alt="Instagram Sourdough Cheese Pull" className="post-main-img" />
                
                {/* Heart Pop Overlay */}
                <AnimatePresence>
                  {heartPop1 && (
                    <motion.div 
                      initial={{ scale: 0.2, opacity: 0 }}
                      animate={{ scale: 1.2, opacity: 1 }}
                      exit={{ scale: 0.2, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 350, damping: 15 }}
                      className="heart-overlay"
                    >
                      <Heart size={80} fill="#FF1313" color="#FF1313" className="overlay-heart-svg" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="post-action-bar">
                <div className="action-icons">
                  <button onClick={(e) => { e.stopPropagation(); triggerLike1(); }} className="action-btn">
                    <Heart size={22} fill={hasLiked1 ? "#FF1313" : "none"} color={hasLiked1 ? "#FF1313" : "currentColor"} />
                  </button>
                  <button className="action-btn"><MessageCircle size={22} /></button>
                  <button className="action-btn"><Share2 size={22} /></button>
                </div>
                <span className="likes-count">{likes1} likes</span>
              </div>

              <div className="post-caption-box">
                <p>
                  <span className="caption-user">@cheese_connoisseur</span> Look at that stretch! 72-hour cold rise sourdough crust + four premium mozzarella cheeses = mozzarella absolute heaven. Best pizza crust in town by far! 🍕🧀🙌
                </p>
              </div>
            </motion.div>

            {/* Camera CTA Tile */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="social-card cta-social-card"
              style={{ cursor: 'pointer' }}
              onClick={() => document.getElementById('cheese-upload-input').click()}
            >
              <input 
                type="file" 
                id="cheese-upload-input" 
                accept="image/*" 
                style={{ display: 'none' }} 
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    alert('Thanks for sharing! Your cheese pull has been submitted to the community gallery.');
                  }
                }}
              />
              <div className="cta-icon-box">
                <Camera size={26} className="cta-camera-icon" />
              </div>
              <h4 className="cta-title">Share Your Cheese Pull!</h4>
              <p className="cta-desc">
                Tag us on social media using **#PremiumPizzaPull** to get your post featured directly in our live community showcase grid!
              </p>
              <button style={{ 
                marginTop: '1.2rem', 
                background: 'var(--color-primary)', 
                color: 'white', 
                border: 'none', 
                padding: '0.8rem 1.8rem', 
                borderRadius: '30px', 
                fontWeight: 'bold', 
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(255, 19, 19, 0.3)'
              }}>
                Upload Photo
              </button>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default SocialGrid;
