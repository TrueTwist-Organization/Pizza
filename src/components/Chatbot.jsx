import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useCustomizer } from '../context/CustomizerContext';
import { 
  MessageSquare, 
  Send, 
  X, 
  Sparkles, 
  ShoppingBag, 
  ChevronRight, 
  Flame, 
  Info,
  Layers,
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import { PIZZA_MENU } from '../data/menuData';
import { formatPrice } from '../utils/formatPrice';
import './Chatbot.css';

const ALL_PIZZAS = PIZZA_MENU;

const Chatbot = () => {
  const { 
    addToCart, 
    openCart, 
    openCustomizer, 
    cart, 
    cartTotal, 
    clearCart 
  } = useCustomizer();

  const navigate = useNavigate();

  // Widget States
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1); // Start with 1 unread message notification
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'bot',
      text: "Ciao! I am Chef Luigi, your virtual pizza chef! 👨‍🍳 How can I help you bake your perfect pizza today? Ask me about the menu, check your cart, find vegetarian/spicy selections, or learn how to create custom hybrid slices! 🍕",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);

  // Scroll to bottom on new message
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setUnreadCount(0); // clear notifications when opened
    }
  }, [messages, isOpen, isTyping]);

  // Open helper with greeting pulse reset
  const toggleChat = () => {
    setIsOpen(!isOpen);
    setUnreadCount(0);
  };

  // Automated typing simulator
  const simulateBotReply = (replyObj) => {
    setIsTyping(true);
    // Dynamic delay depending on message length
    const delay = Math.min(2500, Math.max(1000, replyObj.text.length * 15));
    
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        ...replyObj
      }]);
    }, delay);
  };

  // Dynamic Suggestion Chips / Quick Replies
  const QUICK_REPLIES = [
    { label: '📋 View Menu', value: 'menu' },
    { label: '🥗 Veg Options', value: 'vegetarian' },
    { label: '🌶️ What\'s Spicy?', value: 'spicy' },
    { label: '🛒 Check Cart', value: 'cart' },
    { label: '🍕 How to make Hybrid?', value: 'hybrid' }
  ];

  // Core Natural Language Parser (NLP) and dispatcher
  const processQuery = (rawQuery) => {
    const q = rawQuery.toLowerCase().trim();

    // 1. GREETINGS
    if (q.match(/\b(hi|hello|hey|greetings|ciao|chef|luigi|yo)\b/)) {
      return {
        text: "Ciao! A warm welcome from the wood-fired ovens! 👨‍🍳 I am Chef Luigi, ready to take your order, recommend delicious combinations, or show you our interactive hybrid workspace. What are you craving today?",
        type: 'text'
      };
    }

    // 2. VIEW MENU
    if (q.match(/\b(menu|pizzas|items|food|eat|hungry|order|showroom)\b/)) {
      return {
        text: "Mamma Mia! I have crafted some exquisite recipes for you! Swiping through these will make your mouth water. Take a look: 🍕",
        type: 'pizzasList',
        pizzas: ALL_PIZZAS
      };
    }

    // 3. VEGETARIAN
    if (q.match(/\b(veg|vegetarian|green|non-meat|vegetables)\b/)) {
      const vegPizzas = ALL_PIZZAS.filter(p => p.type === 'Veg');
      return {
        text: "Fresh from the farm! 🥗 Here are our 100% pure vegetarian masterworks, layered with fresh mozzarella and local veggies:",
        type: 'pizzasList',
        pizzas: vegPizzas
      };
    }

    // 4. MEAT / NON-VEG
    if (q.match(/\b(meat|nonveg|non-veg|chicken|barbecue|pepperoni|sausage|carnivore)\b/)) {
      const nonVegPizzas = ALL_PIZZAS.filter(p => p.type === 'Non-Veg');
      return {
        text: "For the true meat connoisseurs! 🍖 Stacked with high-end tandoori strips, wood-smoked bacon, hot pepperoni, and spicy sausage:",
        type: 'pizzasList',
        pizzas: nonVegPizzas
      };
    }

    // 5. SPICY OPTIONS
    if (q.match(/\b(spicy|hot|jalapeno|fire|fiery|chili|pepper)\b/)) {
      const spicyPizzas = ALL_PIZZAS.filter(p => p.spicy);
      return {
        text: "Love a little kick? 🌶️ These creations feature red paprika, pickled jalapeños, and hot sausages that will ignite your tastebuds:",
        type: 'pizzasList',
        pizzas: spicyPizzas
      };
    }

    // 6. DYNAMIC CART STATUS & CHECKOUT
    if (q.match(/\b(cart|basket|items|checkout|buy|total|price|pay)\b/)) {
      if (cart.length === 0) {
        return {
          text: "Your pizza plate is clean! ⭕ Add some slices from our menu or craft a custom hybrid to get baking!",
          type: 'text'
        };
      }
      return {
        text: "Let's see what's baking in your custom oven! 🛒 Here is your live cart overview:",
        type: 'cartStatus'
      };
    }

    // 7. CLEARING CART
    if (q.match(/\b(clear|empty|remove all|clean)\b/)) {
      clearCart();
      return {
        text: "Clean sweep! 🧹 I've cleared the chef's counter. Ready for a brand new masterpiece!",
        type: 'text'
      };
    }

    // 8. HYBRID EXPLANATION
    if (q.match(/\b(hybrid|mix|half|slice|plate|assemble|joint)\b/)) {
      return {
        text: "Ah, the Hybrid Pizza! 🍕 That is our absolute pride! Scroll to the interactive showroom on the main page. Swipe through the deck and lock down slices clockwise on our hot plate. Once all 6 slice slots are full, you will have a multi-recipe hybrid pizza ready for the oven! You can mix veggies, spicy Italian, paneer, and chicken all on one single pie!",
        type: 'text'
      };
    }

    // 9. CUSTOMIZATION EXPLANATION
    if (q.match(/\b(customize|customizer|crust|dough|size|toppings|cheese|sauce)\b/)) {
      return {
        text: "Mamma Mia! You are the chef here. 👨‍🍳 You can customize ANY pizza from our menu! Simply view the menu, select your favorite pizza, and click **Customize** to open our high-end ingredient drawer where you can select sizes (Small, Medium, Large), sauces (Tomato, Marinara, BBQ, Pesto, Garlic), cheeses (Mozzarella, Cheddar, Parmesan), and dozens of fresh toppings (like Tomatoes, Jalapenos, bacon, chicken, and pineapple)!",
        type: 'text'
      };
    }

    // 10. HOURS & ABOUT
    if (q.match(/\b(about|location|hours|address|contact|phone|email|time|store)\b/)) {
      return {
        text: "We are nestled in Naples Square, Italy! Our brick ovens are fired up 24/7. Feel free to call us at +91 123 456 7890 or write to hello@premiumpizza.com. 🍕🕯️",
        type: 'text'
      };
    }

    // 11. INDIVIDUAL PIZZA MATCHING (e.g. "Margherita")
    for (const pizza of ALL_PIZZAS) {
      if (q.includes(pizza.name.toLowerCase())) {
        return {
          text: `Ah! The gorgeous **${pizza.name}**! ${pizza.description} It's priced at just ${formatPrice(pizza.price)}. Would you like to add it straight to your cart or customize it? 👨‍🍳`,
          type: 'pizzasList',
          pizzas: [pizza]
        };
      }
    }

    // 12. FALLBACK
    return {
      text: "Fascinating query! My pizza-making mind didn't quite catch that. Try asking about our 'menu', checking your 'cart', looking for 'spicy' options, or click one of the quick replies below! 👨‍🍳",
      type: 'text'
    };
  };

  // Submit User Message
  const handleSendMessage = (e) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;

    const userText = inputText;
    setInputText('');

    // Add User Message to History
    setMessages(prev => [...prev, {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text'
    }]);

    // Process & Trigger Bot Reply
    const reply = processQuery(userText);
    simulateBotReply(reply);
  };

  // Quick reply chip click handler
  const handleQuickReplyClick = (value) => {
    // Add user's selected choice to messages history
    setMessages(prev => [...prev, {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: value.charAt(0).toUpperCase() + value.slice(1) + " please!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text'
    }]);

    // Query process
    const reply = processQuery(value);
    simulateBotReply(reply);
  };

  // Inline Pizza Card Interactions
  const handlePizzaAddToCart = (pizza) => {
    const configuredPizza = {
      id: `${pizza.id}-chatbot-${Date.now()}`,
      name: pizza.name,
      image: pizza.image,
      basePrice: pizza.price,
      size: 'M',
      cheese: 'Classic Mozzarella',
      sauce: 'Classic Tomato',
      toppings: [],
      totalPrice: pizza.price,
      quantity: 1
    };
    addToCart(configuredPizza);
    openCart();
    
    // Add bot feedback message directly in history
    setMessages(prev => [...prev, {
      id: `bot-action-${Date.now()}`,
      sender: 'bot',
      text: `Bellissimo! Added **${pizza.name}** (Medium, Classic Mozzarella & Tomato Sauce) to your cart! 🛒 Firing up the ovens!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text'
    }]);
  };

  const handlePizzaCustomize = (pizza) => {
    setIsOpen(false); // Close chatbot for focused customizer layout
    openCustomizer(pizza);
  };

  const handleCheckoutClick = () => {
    setIsOpen(false);
    navigate('/checkout');
  };

  return (
    <>
      {/* Floating Action Button (FAB) Widget Trigger */}
      <div className="chatbot-fab-container">
        <button 
          onClick={toggleChat} 
          className="chatbot-fab-btn"
          aria-label="Chat with Virtual Chef"
        >
          <MessageSquare size={26} strokeWidth={2.5} />
          
          {/* Unread count glowing indicator */}
          {unreadCount > 0 && (
            <span className="chatbot-notification-badge">
              Luigi 👨‍🍳
            </span>
          )}

          {/* Pulse animations */}
          <div className="chatbot-fab-pulse"></div>
          <div className="chatbot-fab-pulse-2"></div>
        </button>
      </div>

      {/* Main Glassmorphic Chat Widget Window Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.85 }}
            transition={{ type: 'spring', damping: 20, stiffness: 180 }}
            className="chatbot-window"
          >
            {/* Header section with status light and controls */}
            <div className="chatbot-header">
              <div className="chatbot-header-profile">
                <div className="chatbot-chef-avatar">
                  👨‍🍳
                  <span className="chatbot-status-dot"></span>
                </div>
                <div className="chatbot-header-text">
                  <h3>Chef Luigi</h3>
                  <p>Virtual Pizza Maestro • Online</p>
                </div>
              </div>
              <div className="chatbot-header-controls">
                <button 
                  onClick={toggleChat} 
                  className="chatbot-control-btn"
                  title="Minimize Chat"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Scrollable Conversation History Body */}
            <div className="chatbot-body">
              {messages.map((msg) => (
                <div key={msg.id} className={`chatbot-msg-row ${msg.sender}`}>
                  <div className={`chatbot-msg-avatar ${msg.sender === 'user' ? 'user-avatar' : ''}`}>
                    {msg.sender === 'user' ? '🍕' : '👨‍🍳'}
                  </div>
                  
                  <div className="chatbot-msg-bubble-container">
                    {/* Rich text message bubble */}
                    <div className="chatbot-msg-bubble">
                      {msg.text}

                      {/* Display inline horizontally scrollable pizza deck */}
                      {msg.type === 'pizzasList' && msg.pizzas && (
                        <div className="chatbot-pizzas-carousel">
                          {msg.pizzas.map((pizza) => (
                            <div key={pizza.id} className="chatbot-pizza-card">
                              <div className="chatbot-pizza-img-box">
                                <img 
                                  src={pizza.image} 
                                  alt={pizza.name} 
                                  className="chatbot-pizza-img" 
                                />
                              </div>
                              <h4 className="chatbot-pizza-name">{pizza.name}</h4>
                              <span className="chatbot-pizza-price">{formatPrice(pizza.price)}</span>
                              
                              <div className="chatbot-pizza-actions">
                                <button 
                                  onClick={() => handlePizzaAddToCart(pizza)}
                                  className="chatbot-pizza-btn primary"
                                >
                                  Add to Cart
                                </button>
                                <button 
                                  onClick={() => handlePizzaCustomize(pizza)}
                                  className="chatbot-pizza-btn secondary"
                                >
                                  Customize
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Display inline shopping cart overview status */}
                      {msg.type === 'cartStatus' && (
                        <div className="chatbot-cart-status">
                          <span className="chatbot-cart-title">
                            <ShoppingBag size={14} /> Oven Trays
                          </span>
                          
                          <ul className="chatbot-cart-items-list">
                            {cart.map((item, idx) => (
                              <li key={item.cartId || idx} className="chatbot-cart-item">
                                <span>{item.quantity || 1}x {item.name} ({item.size})</span>
                                <span>{formatPrice(item.totalPrice * (item.quantity || 1), 2)}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="chatbot-cart-total">
                            <span>Total Price</span>
                            <span>{formatPrice(cartTotal, 2)}</span>
                          </div>

                          <div className="chatbot-cart-actions">
                            <button 
                              onClick={handleCheckoutClick}
                              className="chatbot-cart-btn checkout"
                            >
                              Checkout Now
                            </button>
                            <button 
                              onClick={() => { setIsOpen(false); openCart(); }}
                              className="chatbot-cart-btn view"
                            >
                              Open Cart
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                    <span className="chatbot-msg-time">{msg.timestamp}</span>
                  </div>
                </div>
              ))}

              {/* Bot typing simulation bubble */}
              {isTyping && (
                <div className="chatbot-typing-bubble">
                  <div className="chatbot-typing-dot"></div>
                  <div className="chatbot-typing-dot"></div>
                  <div className="chatbot-typing-dot"></div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Quick replies suggestion chips */}
            <div className="chatbot-suggestions-wrapper">
              {QUICK_REPLIES.map((reply) => (
                <button
                  key={reply.value}
                  onClick={() => handleQuickReplyClick(reply.value)}
                  className="chatbot-suggestion-chip"
                >
                  {reply.label}
                </button>
              ))}
            </div>

            {/* Standard keyboard input form container */}
            <form onSubmit={handleSendMessage} className="chatbot-input-container">
              <input 
                type="text" 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask Chef Luigi..." 
                className="chatbot-input-field"
                disabled={isTyping}
              />
              <button 
                type="submit" 
                className="chatbot-send-btn"
                disabled={!inputText.trim() || isTyping}
                title="Send Message"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
