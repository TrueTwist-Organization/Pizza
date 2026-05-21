import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCustomizer } from '../context/CustomizerContext';
import { ArrowLeft, ArrowRight, Sparkles, Check, ShoppingBag, Flame } from 'lucide-react';
import { PIZZA_MENU, SIZE_PRICE_DELTA } from '../data/menuData';
import { formatPrice } from '../utils/formatPrice';
import './Menu.css';

const pizzas = PIZZA_MENU;

const Menu = () => {
  const { openCustomizer, addToCart, openCart } = useCustomizer();
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('M');
  const [addedPizza, setAddedPizza] = useState(null);
  
  // Track 6 slice slots individually so we can build a multi-recipe hybrid pizza!
  // Initialize with the first slot active, other slots are null
  const [plateSlices, setPlateSlices] = useState([
    pizzas[0],
    null,
    null,
    null,
    null,
    null
  ]);
  const [activeSlot, setActiveSlot] = useState(0);

  const nextPizza = () => {
    const nextIndex = (activeIndex + 1) % pizzas.length;
    setActiveIndex(nextIndex);
    setSelectedSize('M');

    // Move to next circular slice slot clockwise and place the new pizza slice there
    const nextSlot = (activeSlot + 1) % 6;
    setActiveSlot(nextSlot);
    setPlateSlices(prev => {
      const copy = [...prev];
      copy[nextSlot] = pizzas[nextIndex];
      return copy;
    });
  };

  const prevPizza = () => {
    const prevIndex = (activeIndex - 1 + pizzas.length) % pizzas.length;
    setActiveIndex(prevIndex);
    setSelectedSize('M');

    // Move to next circular slice slot clockwise and place the new pizza slice there
    const nextSlot = (activeSlot + 1) % 6;
    setActiveSlot(nextSlot);
    setPlateSlices(prev => {
      const copy = [...prev];
      copy[nextSlot] = pizzas[prevIndex];
      return copy;
    });
  };

  // Add individual card's pizza to cart
  const handleAddToCart = (pizza) => {
    let sizeAdj = 0;
    if (selectedSize === 'S') sizeAdj = SIZE_PRICE_DELTA.S;
    if (selectedSize === 'L') sizeAdj = SIZE_PRICE_DELTA.L;

    const configuredPizza = {
      id: `${pizza.id}-showroom-${Date.now()}`,
      name: pizza.name,
      image: pizza.image,
      basePrice: pizza.price,
      size: selectedSize,
      cheese: 'Standard Mozzarella',
      sauce: 'Tomato Sauce',
      toppings: [],
      totalPrice: pizza.price + sizeAdj,
      quantity: 1
    };

    addToCart(configuredPizza);
    setAddedPizza(pizza.name);
    setTimeout(() => setAddedPizza(null), 3000);
    openCart();
  };

  // Add assembled hybrid pizza to cart
  const handleAddHybridToCart = () => {
    const filledSlices = plateSlices.filter(Boolean);
    if (filledSlices.length === 0) return;

    // Calculate hybrid price: average of base prices + size adjustment
    const sumBasePrices = filledSlices.reduce((sum, p) => sum + p.price, 0);
    const avgBasePrice = sumBasePrices / filledSlices.length;
    
    let sizeAdj = 0;
    if (selectedSize === 'S') sizeAdj = SIZE_PRICE_DELTA.S;
    if (selectedSize === 'L') sizeAdj = SIZE_PRICE_DELTA.L;
    
    const finalPrice = Math.round(avgBasePrice + sizeAdj);

    // Description of each slot
    const sliceDescriptions = plateSlices.map((p, idx) => ({
      name: p ? `Slot ${idx + 1}: ${p.name}` : `Slot ${idx + 1}: Empty`,
      emoji: p ? '🍕' : '⭕'
    }));

    const hybridPizza = {
      id: `hybrid-${Date.now()}`,
      name: 'Custom Hybrid Pizza',
      image: filledSlices[0].image, // use image of first slice
      basePrice: Math.round(avgBasePrice),
      size: selectedSize,
      cheese: 'Standard Mozzarella',
      sauce: 'Tomato Sauce',
      toppings: sliceDescriptions,
      totalPrice: finalPrice,
      quantity: 1
    };

    addToCart(hybridPizza);
    setAddedPizza('Custom Hybrid Pizza');
    setTimeout(() => setAddedPizza(null), 3000);
    openCart();
  };

  // Reset the assembled slices on plate
  const handleResetAssembly = () => {
    setPlateSlices([
      pizzas[activeIndex],
      null,
      null,
      null,
      null,
      null
    ]);
    setActiveSlot(0);
  };

  const activePizza = pizzas[activeIndex];

  // Dynamic price calculation based on size
  const getPrice = (basePrice) => {
    if (selectedSize === 'S') return basePrice + SIZE_PRICE_DELTA.S;
    if (selectedSize === 'L') return basePrice + SIZE_PRICE_DELTA.L;
    return basePrice;
  };

  // Slice animation positions
  const sliceVariants = {
    hidden: {
      x: -450,
      y: 100,
      rotate: -180,
      scale: 0.1,
      opacity: 0
    },
    visible: (i) => ({
      x: 0,
      y: 0,
      rotate: i * 60,
      scale: 1,
      opacity: 1,
      transition: { 
        type: 'spring', 
        stiffness: 95, 
        damping: 14,
        mass: 0.9
      }
    }),
    hover: (i) => {
      return {
        x: 0,
        y: -15, // Explode outward along its own radial direction (since Y is rotated to point outward)
        filter: 'drop-shadow(0 12px 24px rgba(255, 107, 107, 0.35))',
        transition: { duration: 0.2, ease: "easeOut" }
      };
    }
  };

  return (
    <section id="menu-section" className="menu-section">
      {/* SVG ClipPath for circular sectors */}
      <svg width="0" height="0" style={{ position: 'absolute', width: 0, height: 0, zIndex: -1 }}>
        <defs>
          <clipPath id="pizza-slice-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0.5 0.5 L 0.25 0.067 A 0.5 0.5 0 0 1 0.75 0.067 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="container">
        {/* Header */}
        <div className="menu-header">
          <span className="badge accent-font"><Sparkles size={16} /> Interactive Showroom</span>
          <h2 className="section-title-menu">What are you craving for?</h2>
          <p className="menu-subtitle-custom">
            Swipe through our stacked recipe deck. Watch the fresh ingredients spin and lock together 
            to form your perfect circular pizza slice on the interactive hot plate!
          </p>
        </div>

        <div className="showroom-container">
          {/* LEFT: Stacked Cards Deck */}
          <div className="showroom-deck-column">
            <div className="deck-wrapper">
              <AnimatePresence mode="popLayout">
                {/* We render 3 visible cards stacked in depth */}
                {[2, 1, 0].map((depthIndex) => {
                  const targetIndex = (activeIndex + depthIndex) % pizzas.length;
                  const pizza = pizzas[targetIndex];
                  const isTop = depthIndex === 0;

                  return (
                    <motion.div
                      key={pizza.id}
                      style={{
                        zIndex: 10 - depthIndex,
                        cursor: isTop ? 'grab' : 'default'
                      }}
                      drag={isTop ? "x" : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      onDragEnd={(e, info) => {
                        if (info.offset.x < -120) nextPizza();
                        if (info.offset.x > 120) prevPizza();
                      }}
                      initial={{ scale: 0.9, y: 30, opacity: 0 }}
                      animate={{
                        scale: 1 - depthIndex * 0.05,
                        y: depthIndex * 20,
                        opacity: 1 - depthIndex * 0.35,
                      }}
                      exit={{ 
                        x: depthIndex === 0 ? -400 : 0, 
                        opacity: 0,
                        rotate: depthIndex === 0 ? -30 : 0,
                        scale: 0.8
                      }}
                      transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                      className={`showroom-card ${pizza.type === 'Veg' ? 'veg-border' : 'non-veg-border'} ${isTop ? 'active-card' : 'bg-deck-card'}`}
                    >
                      {isTop ? (
                        <>
                          {/* Card Meta Header */}
                          <div className="card-top-meta">
                            <span className={`type-tag ${pizza.type === 'Veg' ? 'veg' : 'non-veg'}`}>
                              {pizza.type === 'Veg' ? '🟢 Pure Veg' : '🔴 Non-Veg'}
                            </span>
                            {pizza.spicy && (
                              <span className="spicy-tag"><Flame size={12} fill="currentColor" /> Spicy</span>
                            )}
                            <span className="rating-tag">⭐ {pizza.rating}</span>
                          </div>

                          <h3 className="showroom-pizza-name">{pizza.name}</h3>
                          <p className="showroom-pizza-desc">{pizza.description}</p>

                          {/* Size Selector */}
                          <div className="showroom-size-section">
                            <span className="size-label">Select Size</span>
                            <div className="showroom-size-selector">
                              {['S', 'M', 'L'].map(size => (
                                <button
                                  key={size}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (isTop) setSelectedSize(size);
                                  }}
                                  className={`size-selector-btn ${selectedSize === size ? 'active' : ''}`}
                                >
                                  {size}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Pricing and Action buttons */}
                          <div className="showroom-card-footer">
                            <div className="showroom-price-block">
                              <span className="price-title">Total Price</span>
                              <motion.span 
                                key={selectedSize}
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="price-amount"
                              >
                                {formatPrice(getPrice(pizza.price))}
                              </motion.span>
                            </div>

                            <div className="showroom-actions">
                              <button
                                className="showroom-btn secondary"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (isTop) openCustomizer(pizza);
                                }}
                              >
                                Customize
                              </button>
                              <button
                                className={`showroom-btn primary ${addedPizza === pizza.name ? 'success' : ''}`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (isTop) handleAddToCart(pizza);
                                }}
                              >
                                {addedPizza === pizza.name ? <Check size={18} /> : <ShoppingBag size={18} />}
                                <span>{addedPizza === pizza.name ? 'Added!' : 'Add to Cart'}</span>
                              </button>
                            </div>
                          </div>

                          {/* Navigation controls moved inside the card */}
                          <div className="deck-navigation-inside">
                            <motion.button 
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={(e) => { e.stopPropagation(); prevPizza(); }} 
                              className="nav-arrow-btn square-btn"
                            >
                              <ArrowLeft size={20} />
                            </motion.button>
                            <span className="deck-counter">{activeIndex + 1} / {pizzas.length}</span>
                            <motion.button 
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={(e) => { e.stopPropagation(); nextPizza(); }} 
                              className="nav-arrow-btn square-btn"
                            >
                              <ArrowRight size={20} />
                            </motion.button>
                          </div>
                        </>
                      ) : (
                        <div className="background-card-content">
                          <div className="background-card-brand">
                            <span className="logo-dot"></span>
                            <span>Premium Pizza Deck</span>
                          </div>
                          <h4 className="background-pizza-preview">{pizza.name}</h4>
                          <div className="background-card-lines">
                            <div className="bg-line small"></div>
                            <div className="bg-line medium"></div>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

          </div>

          {/* RIGHT: Interactive 3D Slice Assembler */}
          <div className="showroom-plate-column">
            {/* Custom Assembly Status Banner */}
            <div className="assembly-status-banner">
              {plateSlices.filter(Boolean).length === 6 ? (
                <motion.span 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="status-text success-glow"
                >
                  🎉 Hybrid Masterpiece Complete!
                </motion.span>
              ) : (
                <span className="status-text">
                  Assembling custom pizza... ({plateSlices.filter(Boolean).length}/6 Slices)
                </span>
              )}
            </div>

            <div className="plate-backdrop">
              <div className={`hot-plate ${plateSlices.filter(Boolean).length === 6 ? 'complete-glow' : ''}`}>
                {/* Steam Lines */}
                <div className="steam s1"></div>
                <div className="steam s2"></div>
                <div className="steam s3"></div>

                {/* Slices Container */}
                <motion.div 
                  className="slices-container"
                  whileHover="hover"
                  animate={{
                    scale: selectedSize === 'S' ? 0.85 : selectedSize === 'L' ? 1.15 : 1
                  }}
                  transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                >
                  {[...Array(6)].map((_, i) => {
                    const slicePizza = plateSlices[i];
                    return (
                      <motion.div
                        key={`${i}-${slicePizza ? slicePizza.id : 'empty'}`}
                        className="pizza-slice-item"
                        custom={i}
                        variants={sliceVariants}
                        initial={i === activeSlot && slicePizza ? "hidden" : "visible"}
                        animate="visible"
                        style={{
                          transformOrigin: '50% 50%'
                        }}
                      >
                        {slicePizza ? (
                          <img 
                            src={slicePizza.image} 
                            alt={`Slice ${i}`} 
                            className="pizza-slice-img-clip"
                            style={{
                              transform: `scale(${slicePizza.showroomScale || 1.08})`,
                              filter: slicePizza.filter || 'drop-shadow(0 4px 10px rgba(0, 0, 0, 0.15))'
                            }}
                          />
                        ) : (
                          <div className="pizza-slice-placeholder-inner">
                            <span className="placeholder-number">+{i + 1}</span>
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </motion.div>
              </div>
              <div className="plate-shadow"></div>
            </div>
            
            <span className="plate-hint">Hover over pizza to separate slices! 🍕</span>

            {/* Premium Showroom Controls & Actions */}
            <div className="showroom-plate-controls">
              <button 
                onClick={handleResetAssembly}
                className="plate-control-btn reset"
                title="Reset Plate Slices"
              >
                Reset Assembly
              </button>

              <button
                disabled={plateSlices.filter(Boolean).length === 0}
                onClick={handleAddHybridToCart}
                className={`plate-control-btn checkout-hybrid ${addedPizza === 'Custom Hybrid Pizza' ? 'success' : ''}`}
              >
                {addedPizza === 'Custom Hybrid Pizza' ? 'Added Hybrid! 🍕' : 'Add Hybrid to Cart'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;
