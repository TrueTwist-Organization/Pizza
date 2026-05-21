import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCustomizer } from '../context/CustomizerContext';
import { ShoppingBag, Check, X, Sparkles, Plus, ChevronDown, ChevronUp } from 'lucide-react';
import { formatPrice } from '../utils/formatPrice';
import './Categories.css';

// Import assets
import sidesImg from '../assets/sides-paneer-wrap.png';
import dessertImg from '../assets/dessert-brownie.png';
import bogoImg from '../assets/bogo-pizza-duo.png';
import comboImg from '../assets/super-saver-trio.png';
import pizza2 from '../assets/pizza-2.png';
import pizza1 from '../assets/pizza-1.png';
import pizza3 from '../assets/pizza-3.png';
import pizza4 from '../assets/pizza-4.png';
import pizzaV from '../assets/pizza-v.png';

const categoryData = [
  {
    id: 'sides',
    name: 'Sides',
    image: sidesImg,
    ribbon: 'SIDES',
    desc: 'The perfect crunchy, savory companions for your pizza feast.',
    items: [
      {
        id: 'side-1',
        name: 'Stuffed Garlic Bread',
        price: 149,
        image: sidesImg,
        desc: 'Freshly baked garlic bread stuffed with mozzarella, sweet corn, and spicy jalapenos.'
      },
      {
        id: 'side-2',
        name: 'Paneer Pocket Wrap',
        price: 169,
        image: sidesImg,
        desc: 'Golden-baked pocket stuffed with spiced paneer, crunchy capsicum, and liquid cheese sauce.'
      }
    ]
  },
  {
    id: 'dessert',
    name: 'Dessert',
    image: dessertImg,
    ribbon: 'DESSERT',
    desc: 'Sweet decadent endings to satisfy your sweet tooth cravings.',
    items: [
      {
        id: 'dessert-1',
        name: 'Choco Fudge Brownie',
        price: 99,
        image: dessertImg,
        desc: 'Rich, gooey double chocolate fudge brownie drizzled with hot melted chocolate syrup.'
      },
      {
        id: 'dessert-2',
        name: 'Hot Choco Lava Cake',
        price: 129,
        image: dessertImg,
        desc: 'Classic warm chocolate cake with a rich molten center that overflows with chocolate sauce.'
      }
    ]
  },
  {
    id: 'bogo',
    name: 'BOGO',
    image: bogoImg,
    ribbon: 'BOGO',
    desc: 'Buy One Get One Free! Choose any two pizzas for the ultimate savings.',
    isBogo: true,
    price: 599,
    pizzaOptions: [
      { id: 'bp-1', name: 'Margherita Classic', image: pizza2, desc: 'Pure mozzarella cheese' },
      { id: 'bp-2', name: 'Peppy Paneer Spicy', image: pizza1, desc: 'Spiced paneer & capsicum' },
      { id: 'bp-3', name: 'Farmhouse Supreme', image: pizza3, desc: 'Fresh farm vegetables' }
    ]
  },
  {
    id: 'international',
    name: 'International Menu',
    image: pizza2,
    ribbon: 'INTERNATIONAL PIZZA',
    desc: 'Gourmet style pizzas loaded with unique recipes inspired by international flavors.',
    items: [
      {
        id: 'intl-1',
        name: 'Spicy Italian Pepperoni',
        price: 449,
        image: pizza3,
        desc: 'Crisp pepperoni slices, spicy Italian sausage, bell peppers, and jalapeños on a thin crust.'
      },
      {
        id: 'intl-2',
        name: 'Tandoori Paneer Supreme',
        price: 399,
        image: pizza2,
        desc: 'Soft marinated tandoori paneer chunks, red onions, green chilies, and fresh coriander leaves.'
      }
    ]
  },
  {
    id: 'signature',
    name: 'Signature Flavours',
    image: pizza1,
    ribbon: 'SIGNATURE',
    desc: 'Our hand-crafted pizzas designed with premium ingredients for true connoisseurs.',
    items: [
      {
        id: 'sig-1',
        name: 'Truffle Mushroom Royale',
        price: 549,
        image: pizza1,
        desc: 'Rich truffle oil infusion, wild porcini mushrooms, creamy goat cheese, caramelized onions, and fresh thyme.'
      },
      {
        id: 'sig-2',
        name: 'Avocado Pesto Delight',
        price: 449,
        image: pizza4,
        desc: 'Creamy avocado slices, house-made basil pesto, cherry tomatoes, toasted pine nuts, and fresh buffalo mozzarella.'
      },
      {
        id: 'sig-3',
        name: 'Smoked Honey Sriracha Chicken',
        price: 549,
        image: pizza2,
        desc: 'Tender house-smoked chicken, spicy sriracha honey glaze drizzle, caramelized sweet onions, and fresh baby cilantro.'
      }
    ]
  },
  {
    id: 'fourinone',
    name: "Season's Specials ( 4 In 1 )",
    image: pizza3,
    ribbon: "4 IN 1 PIZZA",
    desc: 'Customize your own 4-in-1 pizza! Choose a unique flavor for each of the four quarters.',
    isFourInOne: true,
    price: 499,
    quarterOptions: [
      { id: 'q-1', name: 'Margherita Classic', image: pizza2, desc: 'Classic cheese and fresh basil' },
      { id: 'q-2', name: 'Peppy Paneer Spicy', image: pizza1, desc: 'Spiced paneer, crisp capsicum' },
      { id: 'q-3', name: 'Farmhouse Supreme', image: pizza3, desc: 'Mushrooms, onions, tomatoes, bell peppers' },
      { id: 'q-4', name: 'Pesto Avocado Veggie', image: pizza4, desc: 'Avocado slices and rich basil pesto' }
    ]
  },
  {
    id: 'meals',
    name: 'Meals & Combos',
    image: comboImg,
    ribbon: 'MEALS & COMBOS',
    desc: 'Ultimate combo deals packed with pizza, dessert, and refreshing beverages.',
    items: [
      {
        id: 'meal-1',
        name: 'Super Saver Meal Combo',
        price: 599,
        image: comboImg,
        desc: 'Get 1 Medium Pizza of your choice, 1 Choco Fudge Brownie, and 1 Ice-Cold Cola (500ml).'
      },
      {
        id: 'meal-2',
        name: 'Family Celebration Feast',
        price: 1299,
        image: comboImg,
        desc: '2 Medium Pizzas of your choice, 1 Stuffed Garlic Bread, 1 Choco Fudge Brownie, and a 1.25L Beverage.'
      }
    ]
  },
  {
    id: 'crusts',
    name: 'Gourmet Crusts',
    image: pizzaV,
    ribbon: 'NEW CRUSTS',
    desc: 'Our legendary custom crust modifications for a sensational pizza biting experience.',
    items: [
      {
        id: 'crust-1',
        name: 'Cheese Burst Crust Pizza',
        price: 449,
        image: pizzaV,
        desc: 'Melted cheese sauce burst folded into double layers of hand-tossed classic pizza crust.'
      },
      {
        id: 'crust-2',
        name: 'Charcoal Sourdough Pizza',
        price: 499,
        image: pizzaV,
        desc: 'Premium active carbon sourdough dough baked ultra crispy, topped with red onion jam and burrata.'
      }
    ]
  },
  {
    id: 'vegan',
    name: 'Vegan Delights',
    image: pizza4,
    ribbon: '100% VEGAN',
    desc: 'Clean, green, plant-based pizzas rich in natural nutrition and bold flavors.',
    items: [
      {
        id: 'veg-1',
        name: 'BBQ Plant Chick\'n Pizza',
        price: 549,
        image: pizza4,
        desc: 'Succulent plant-based protein strips tossed in tangy sweet hickory BBQ sauce and dairy-free mozzarella.'
      },
      {
        id: 'veg-2',
        name: 'Garden Harvest Special',
        price: 419,
        image: pizza4,
        desc: 'Oven-roasted tender artichokes, sun-dried cherry tomatoes, green zucchini slices, and fresh vegan pesto.'
      }
    ]
  },
  {
    id: 'beverages',
    name: 'Drinks & Brews',
    image: comboImg,
    ribbon: 'REFRESHING',
    desc: 'Artisanal cold mocktails, sodas, and brews to quench your thirst.',
    items: [
      {
        id: 'bev-1',
        name: 'Sparkling Mint Mojito',
        price: 89,
        image: comboImg,
        desc: 'Freshly muddled lime, organic wild mint sprigs, pure cane sugar syrup, and soda.'
      },
      {
        id: 'bev-2',
        name: 'Vanilla Cold Foam Brew',
        price: 119,
        image: comboImg,
        desc: 'Premium slow cold-brewed coffee capped with house-made whipped sweet vanilla cold foam.'
      }
    ]
  }
];

const Categories = () => {
  const { addToCart, openCart } = useCustomizer();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [addedItem, setAddedItem] = useState(null);
  const [showAll, setShowAll] = useState(false);

  // BOGO selection state
  const [selectedBogoPizzas, setSelectedBogoPizzas] = useState([]);

  // 4-in-1 quarter selection state
  const [selectedQuarters, setSelectedQuarters] = useState([null, null, null, null]);
  const [activeQuarterIndex, setActiveQuarterIndex] = useState(0);

  const handleOpenCategory = (cat) => {
    setSelectedCategory(cat);
    setSelectedBogoPizzas([]); // Reset BOGO selections
    setSelectedQuarters([null, null, null, null]); // Reset 4-in-1 selections
    setActiveQuarterIndex(0); // Reset active quarter selection index
  };

  const handleCloseCategory = () => {
    setSelectedCategory(null);
  };

  // Handles adding standard items
  const handleAddItemToCart = (item) => {
    const configuredItem = {
      id: `${item.id}-${Date.now()}`,
      name: item.name,
      image: item.image,
      basePrice: item.price,
      size: 'Regular',
      cheese: 'Standard Mozzarella',
      sauce: 'None',
      toppings: [],
      totalPrice: item.price,
      quantity: 1
    };

    addToCart(configuredItem);
    setAddedItem(item.id);
    setTimeout(() => setAddedItem(null), 2000);
    openCart();
  };

  // Handles selecting a pizza for the BOGO offer
  const handleSelectBogoPizza = (pizzaName) => {
    if (selectedBogoPizzas.includes(pizzaName)) {
      setSelectedBogoPizzas(prev => prev.filter(p => p !== pizzaName));
    } else {
      if (selectedBogoPizzas.length < 2) {
        setSelectedBogoPizzas(prev => [...prev, pizzaName]);
      } else {
        // Replace the second one
        setSelectedBogoPizzas(prev => [prev[0], pizzaName]);
      }
    }
  };

  // Handles selecting flavor for 4-in-1 quarters
  const handleSelectQuarterFlavor = (flavorName) => {
    setSelectedQuarters(prev => {
      const next = [...prev];
      next[activeQuarterIndex] = flavorName;
      return next;
    });
    // Auto-advance to next empty slot if not at the end
    if (activeQuarterIndex < 3) {
      setActiveQuarterIndex(activeQuarterIndex + 1);
    }
  };

  // Handles adding the complete BOGO combo to cart
  const handleAddBogoToCart = (cat) => {
    if (selectedBogoPizzas.length !== 2) return;

    const bogoCombo = {
      id: `bogo-combo-${Date.now()}`,
      name: 'BOGO Pizza Double Deal',
      image: bogoImg,
      basePrice: cat.price,
      size: 'Medium Size x2',
      cheese: 'Double Mozzarella',
      sauce: 'Tomato Herb',
      toppings: [
        { name: `Pizza 1: ${selectedBogoPizzas[0]}`, emoji: '🍕' },
        { name: `Pizza 2: ${selectedBogoPizzas[1]}`, emoji: '🍕' }
      ],
      totalPrice: cat.price,
      quantity: 1
    };

    addToCart(bogoCombo);
    setAddedItem('bogo-deal');
    setTimeout(() => {
      setAddedItem(null);
      handleCloseCategory();
    }, 2000);
    openCart();
  };

  // Handles adding custom 4-in-1 pizza to cart
  const handleAddFourInOneToCart = (cat) => {
    if (selectedQuarters.some(q => q === null)) return;

    const fourInOnePizza = {
      id: `four-in-one-${Date.now()}`,
      name: "Season's Specials (4-in-1 Pizza)",
      image: pizza3,
      basePrice: cat.price,
      size: 'Large 12"',
      cheese: 'Premium Mozzarella Mix',
      sauce: 'Four-Sauce Blend',
      toppings: [
        { name: `Q1: ${selectedQuarters[0]}`, emoji: '🍕' },
        { name: `Q2: ${selectedQuarters[1]}`, emoji: '🍕' },
        { name: `Q3: ${selectedQuarters[2]}`, emoji: '🍕' },
        { name: `Q4: ${selectedQuarters[3]}`, emoji: '🍕' }
      ],
      totalPrice: cat.price,
      quantity: 1
    };

    addToCart(fourInOnePizza);
    setAddedItem('fourinone-deal');
    setTimeout(() => {
      setAddedItem(null);
      handleCloseCategory();
    }, 2000);
    openCart();
  };

  // Filter which categories to show
  // Default shows 8 categories to complete exactly two full rows of 4 cards!
  // Expanded shows all 10 categories!
  const visibleCategories = showAll 
    ? categoryData 
    : categoryData.filter(cat => ['international', 'signature', 'fourinone', 'meals', 'crusts', 'vegan', 'beverages', 'bogo'].includes(cat.id));

  return (
    <section className="explore-categories-section">
      <div className="container">
        {/* Header */}
        <div className="categories-header-container">
          <div className="categories-header-line"></div>
          <h2 className="categories-header-title">Explore Categories</h2>
          <div className="categories-header-line"></div>
        </div>

        {/* Categories Grid */}
        <div className="categories-grid-container">
          {visibleCategories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              className="category-item-card"
              onClick={() => handleOpenCategory(cat)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.2, ease: 'easeOut' }
              }}
            >
              <div className="category-badge-wrapper">
                {/* Yellow ribbon positioned above circle */}
                {cat.ribbon && (
                  <div className="category-yellow-ribbon">{cat.ribbon}</div>
                )}

                <div className="category-circle-badge">
                  {/* Food Image - clipped to circle by overflow:hidden */}
                  <motion.img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="category-badge-image"
                    whileHover={{ rotate: 10, scale: 1.12 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  />
                </div>
              </div>

              {/* Label */}
              <div className="category-card-label">{cat.name}</div>
            </motion.div>
          ))}
        </div>

        {/* Center-aligned View All Button */}
        <div className="categories-view-all-container">
          <button 
            className="categories-view-all-btn"
            onClick={() => setShowAll(!showAll)}
          >
            <span>{showAll ? 'Show Featured' : 'View All'}</span>
            {showAll ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>
      </div>

      {/* Category Modal / Drawer */}
      <AnimatePresence>
        {selectedCategory && (
          <motion.div 
            className="category-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseCategory}
          >
            <motion.div 
              className="category-modal-content"
              initial={{ scale: 0.9, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 50, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <div className="category-modal-close" onClick={handleCloseCategory}>
                <X size={20} />
              </div>

              {/* Header */}
              <div className="category-modal-header">
                <span className="accent-font" style={{ color: '#ffbe00', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', marginBottom: '5px' }}>
                  <Sparkles size={16} /> Premium Offerings
                </span>
                <h3 className="category-modal-title">{selectedCategory.name}</h3>
                <p className="category-modal-desc">{selectedCategory.desc}</p>
              </div>

              {/* BOGO Interactive Offer Layout */}
              {selectedCategory.isBogo ? (
                <div className="bogo-selector-container">
                  <div className="bogo-selection-box">
                    <div className="bogo-selection-title">Your Double Deal Selection:</div>
                    <div className="bogo-selection-pizzas">
                      <div className={`bogo-selection-slot ${selectedBogoPizzas[0] ? '' : 'empty'}`}>
                        {selectedBogoPizzas[0] || 'Select Pizza 1'}
                      </div>
                      <div className={`bogo-selection-slot ${selectedBogoPizzas[1] ? '' : 'empty'}`}>
                        {selectedBogoPizzas[1] || 'Select Pizza 2'}
                      </div>
                    </div>
                    
                    {/* Add BOGO Button */}
                    <button
                      disabled={selectedBogoPizzas.length !== 2}
                      onClick={() => handleAddBogoToCart(selectedCategory)}
                      className={`category-add-to-cart-btn ${addedItem === 'bogo-deal' ? 'added' : ''}`}
                      style={{ width: '100%', justifyContent: 'center', padding: '0.8rem' }}
                    >
                      {addedItem === 'bogo-deal' ? (
                        <>
                          <Check size={18} />
                          <span>Added to Cart!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag size={18} />
                          <span>Add Double Deal to Cart ({formatPrice(selectedCategory.price)})</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--color-text)', marginBottom: '0.5rem' }}>
                    Choose any 2 Pizzas from the options below:
                  </div>

                  <div className="bogo-pizza-selector-list">
                    {selectedCategory.pizzaOptions.map(pizza => {
                      const isSelected = selectedBogoPizzas.includes(pizza.name);
                      return (
                        <button
                          key={pizza.id}
                          onClick={() => handleSelectBogoPizza(pizza.name)}
                          className={`bogo-pizza-select-btn ${isSelected ? 'selected' : ''}`}
                        >
                          <img src={pizza.image} alt={pizza.name} className="bogo-pizza-select-btn-img" />
                          <div className="bogo-pizza-select-btn-details">
                            <div className="bogo-pizza-select-btn-name">{pizza.name}</div>
                            <div className="bogo-pizza-select-btn-tag">{pizza.desc}</div>
                          </div>
                          {isSelected && <Check size={14} style={{ marginLeft: 'auto' }} />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : selectedCategory.isFourInOne ? (
                /* Interactive 4-in-1 builder layout */
                <div className="four-in-one-selector-container">
                  <div className="bogo-selection-box">
                    <div className="bogo-selection-title">Your 4-in-1 Pizza Construction:</div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem', marginBottom: '1rem' }}>
                      {[0, 1, 2, 3].map(idx => (
                        <button
                          key={idx}
                          onClick={() => setActiveQuarterIndex(idx)}
                          className={`bogo-selection-slot ${activeQuarterIndex === idx ? 'active-slot' : ''} ${selectedQuarters[idx] ? '' : 'empty'}`}
                          style={{
                            cursor: 'pointer',
                            flexDirection: 'column',
                            padding: '0.4rem',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            minHeight: '48px'
                          }}
                        >
                          <span style={{ fontSize: '0.6rem', opacity: 0.6 }}>Quarter {idx + 1}</span>
                          <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', width: '100%', display: 'block' }}>
                            {selectedQuarters[idx] || 'Select...'}
                          </span>
                        </button>
                      ))}
                    </div>
                    
                    {/* Add 4-in-1 Button */}
                    <button
                      disabled={selectedQuarters.some(q => q === null)}
                      onClick={() => handleAddFourInOneToCart(selectedCategory)}
                      className={`category-add-to-cart-btn ${addedItem === 'fourinone-deal' ? 'added' : ''}`}
                      style={{ width: '100%', justifyContent: 'center', padding: '0.8rem' }}
                    >
                      {addedItem === 'fourinone-deal' ? (
                        <>
                          <Check size={18} />
                          <span>Added Custom Pizza!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag size={18} />
                          <span>Add 4-in-1 Pizza to Cart ({formatPrice(selectedCategory.price)})</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--color-text)', marginBottom: '0.5rem' }}>
                    Select flavor for **Quarter {activeQuarterIndex + 1}**:
                  </div>

                  <div className="bogo-pizza-selector-list">
                    {selectedCategory.quarterOptions.map(option => {
                      const isSelected = selectedQuarters[activeQuarterIndex] === option.name;
                      return (
                        <button
                          key={option.id}
                          onClick={() => handleSelectQuarterFlavor(option.name)}
                          className={`bogo-pizza-select-btn ${isSelected ? 'selected' : ''}`}
                        >
                          <img src={option.image} alt={option.name} className="bogo-pizza-select-btn-img" />
                          <div className="bogo-pizza-select-btn-details">
                            <div className="bogo-pizza-select-btn-name">{option.name}</div>
                            <div className="bogo-pizza-select-btn-tag">{option.desc}</div>
                          </div>
                          {isSelected && <Check size={14} style={{ marginLeft: 'auto' }} />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* Standard Category Items List */
                <div className="category-modal-list">
                  {selectedCategory.items.map(item => (
                    <div key={item.id} className="category-modal-item-card">
                      <img src={item.image} alt={item.name} className="category-modal-item-img" />
                      
                      <div className="category-modal-item-details">
                        <h4 className="category-modal-item-name">{item.name}</h4>
                        <p className="category-modal-item-desc">{item.desc}</p>
                        <span className="category-modal-item-price">{formatPrice(item.price)}</span>
                      </div>

                      <div className="category-modal-item-actions">
                        <button
                          onClick={() => handleAddItemToCart(item)}
                          className={`category-add-to-cart-btn ${addedItem === item.id ? 'added' : ''}`}
                        >
                          {addedItem === item.id ? (
                            <>
                              <Check size={16} />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag size={16} />
                              <span>Add +</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Categories;
