import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, ShoppingBag } from 'lucide-react';
import { useCustomizer } from '../context/CustomizerContext';
import { formatPrice, formatPricePlus } from '../utils/formatPrice';
import {
  CUSTOMIZER_SIZES as SIZES,
  CUSTOMIZER_CHEESES as CHEESES,
  CUSTOMIZER_SAUCES as SAUCES,
  CUSTOMIZER_VEG_TOPPINGS as VEG_TOPPINGS,
  CUSTOMIZER_MEAT_TOPPINGS as MEAT_TOPPINGS,
} from '../data/menuData';
import './CustomizerSidebar.css';

const CustomizerSidebar = () => {
  const { isCustomizerOpen, customizerPizza, closeCustomizer, addToCart, openCart } = useCustomizer();

  const [selectedSize, setSelectedSize] = useState('S');
  const [selectedCheese, setSelectedCheese] = useState('mozzarella');
  const [selectedSauce, setSelectedSauce] = useState('tomato');
  const [selectedToppings, setSelectedToppings] = useState([]);
  const [isSuccessState, setIsSuccessState] = useState(false);

  // Reset local state when a new pizza is opened
  useEffect(() => {
    if (customizerPizza) {
      setSelectedSize('S');
      setSelectedCheese('mozzarella');
      setSelectedSauce('tomato');
      setSelectedToppings([]);
      setIsSuccessState(false);
    }
  }, [customizerPizza]);

  if (!customizerPizza) return null;

  const basePrice = customizerPizza.price;

  // Calculate pricing
  const sizePrice = SIZES.find(s => s.id === selectedSize)?.price || 0;
  const cheesePrice = CHEESES.find(c => c.id === selectedCheese)?.price || 0;
  const saucePrice = SAUCES.find(s => s.id === selectedSauce)?.price || 0;
  
  const toppingsPrice = selectedToppings.reduce((total, id) => {
    const vegItem = VEG_TOPPINGS.find(t => t.id === id);
    const meatItem = MEAT_TOPPINGS.find(t => t.id === id);
    return total + (vegItem?.price || meatItem?.price || 0);
  }, 0);

  const totalPrice = basePrice + sizePrice + cheesePrice + saucePrice + toppingsPrice;

  const handleToppingToggle = (id) => {
    setSelectedToppings(prev => 
      prev.includes(id) ? prev.filter(tId => tId !== id) : [...prev, id]
    );
  };

  const handleAddConfirm = () => {
    setIsSuccessState(true);
    
    const configuredPizza = {
      id: customizerPizza.id,
      name: customizerPizza.name,
      image: customizerPizza.image,
      basePrice: customizerPizza.price,
      size: selectedSize,
      cheese: CHEESES.find(c => c.id === selectedCheese)?.name,
      sauce: SAUCES.find(s => s.id === selectedSauce)?.name,
      toppings: selectedToppings.map(id => {
        const item = [...VEG_TOPPINGS, ...MEAT_TOPPINGS].find(t => t.id === id);
        return { name: item.name, emoji: item.emoji };
      }),
      totalPrice: Math.round(totalPrice),
      quantity: 1
    };

    addToCart(configuredPizza);

    // Wait for the checked success animation before closing the drawer
    setTimeout(() => {
      closeCustomizer();
      setIsSuccessState(false);
      openCart();
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isCustomizerOpen && (
        <>
          {/* Backdrop Blur Overlay */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCustomizer}
            className="customizer-backdrop"
          />

          {/* Drawer Sidebar */}
          <motion.div
            key="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="customizer-drawer"
          >
            {/* Header */}
            <div className="customizer-header">
              <div className="pizza-preview-circle">
                <img 
                  src={customizerPizza.image} 
                  alt={customizerPizza.name} 
                  className="drawer-pizza-img" 
                  style={{
                    filter: customizerPizza.filter || 'drop-shadow(0 4px 10px rgba(0, 0, 0, 0.15))'
                  }}
                />
              </div>
              <div className="header-info">
                <h2>Customize {customizerPizza.name}</h2>
                <span className="base-price-tag">Base Price: {formatPrice(basePrice)}</span>
              </div>
              <button onClick={closeCustomizer} className="close-drawer-btn" aria-label="Close customizer">
                <X size={20} />
              </button>
            </div>

            {/* Scrollable Customization Fields */}
            <div className="customizer-scrollable-content">
              
              {/* SIZE SELECTION */}
              <div className="customize-section">
                <h3 className="section-label">Select Size</h3>
                <div className="size-options-grid">
                  {SIZES.map(size => (
                    <button
                      key={size.id}
                      onClick={() => setSelectedSize(size.id)}
                      className={`size-card-btn ${selectedSize === size.id ? 'active' : ''}`}
                    >
                      <span className="size-badge">{size.id}</span>
                      <div className="size-card-info">
                        <span className="size-name">{size.name}</span>
                        <span className="size-price-diff">
                          {size.price === 0 ? 'Included' : formatPricePlus(size.price)}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* CHEESE SELECTION */}
              <div className="customize-section">
                <h3 className="section-label">Choose Cheese</h3>
                <div className="cheese-options-grid">
                  {CHEESES.map(cheese => (
                    <button
                      key={cheese.id}
                      onClick={() => setSelectedCheese(cheese.id)}
                      className={`cheese-card-btn ${selectedCheese === cheese.id ? 'active' : ''}`}
                    >
                      <span className="cheese-icon">{cheese.icon}</span>
                      <div className="cheese-card-info">
                        <span className="cheese-name">{cheese.name}</span>
                        <span className="cheese-price-diff">
                          {cheese.price === 0 ? 'Included' : formatPricePlus(cheese.price)}
                        </span>
                      </div>
                      {selectedCheese === cheese.id && (
                        <span className="selected-check"><Check size={12} /></span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* SAUCE SELECTION */}
              <div className="customize-section">
                <h3 className="section-label">Sauces & Drizzles</h3>
                <div className="sauce-options-grid">
                  {SAUCES.map(sauce => (
                    <button
                      key={sauce.id}
                      onClick={() => setSelectedSauce(sauce.id)}
                      className={`sauce-card-btn ${selectedSauce === sauce.id ? 'active' : ''}`}
                    >
                      <span 
                        className="sauce-dot" 
                        style={{ backgroundColor: sauce.color, border: sauce.id === 'garlic' ? '1px solid #ddd' : 'none' }} 
                      />
                      <div className="sauce-card-info">
                        <span className="sauce-name">{sauce.name}</span>
                        <span className="sauce-price-diff">
                          {sauce.price === 0 ? 'Included' : formatPricePlus(sauce.price)}
                        </span>
                      </div>
                      {selectedSauce === sauce.id && (
                        <span className="selected-check"><Check size={12} /></span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* VEGGIE TOPPINGS */}
              <div className="customize-section">
                <h3 className="section-label">Veggie Toppings</h3>
                <div className="toppings-options-grid">
                  {VEG_TOPPINGS.map(topping => {
                    const isSelected = selectedToppings.includes(topping.id);
                    return (
                      <button
                        key={topping.id}
                        onClick={() => handleToppingToggle(topping.id)}
                        className={`topping-card-btn ${isSelected ? 'active' : ''}`}
                      >
                        <span className="topping-emoji">{topping.emoji}</span>
                        <span className="topping-name">{topping.name}</span>
                        <span className="topping-price">{formatPricePlus(topping.price)}</span>
                        {isSelected && (
                          <span className="topping-check-overlay">
                            <Check size={14} color="#FFF" strokeWidth={3} />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* MEAT TOPPINGS */}
              <div className="customize-section">
                <h3 className="section-label">Premium Meat Toppings</h3>
                <div className="toppings-options-grid">
                  {MEAT_TOPPINGS.map(topping => {
                    const isSelected = selectedToppings.includes(topping.id);
                    return (
                      <button
                        key={topping.id}
                        onClick={() => handleToppingToggle(topping.id)}
                        className={`topping-card-btn meat ${isSelected ? 'active' : ''}`}
                      >
                        <span className="topping-emoji">{topping.emoji}</span>
                        <span className="topping-name">{topping.name}</span>
                        <span className="topping-price">{formatPricePlus(topping.price)}</span>
                        {isSelected && (
                          <span className="topping-check-overlay meat">
                            <Check size={14} color="#FFF" strokeWidth={3} />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Footer Pricing & CTA */}
            <div className="customizer-footer">
              <div className="pricing-summary">
                <span className="total-label">Total Price</span>
                <motion.span 
                  key={totalPrice}
                  initial={{ scale: 0.9, opacity: 0.5 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="total-price-tag"
                >
                  {formatPrice(totalPrice)}
                </motion.span>
              </div>

              <motion.button
                whileHover={{ scale: isSuccessState ? 1 : 1.02 }}
                whileTap={{ scale: isSuccessState ? 1 : 0.98 }}
                onClick={handleAddConfirm}
                disabled={isSuccessState}
                className={`confirm-add-btn ${isSuccessState ? 'success' : ''}`}
              >
                {isSuccessState ? (
                  <motion.div 
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="success-btn-content"
                  >
                    <Check size={20} strokeWidth={3} />
                    <span>Added to Cart!</span>
                  </motion.div>
                ) : (
                  <>
                    <ShoppingBag size={18} />
                    <span>Customize & Add</span>
                  </>
                )}
              </motion.button>
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CustomizerSidebar;
