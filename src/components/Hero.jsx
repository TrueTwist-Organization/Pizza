import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { useCustomizer } from '../context/CustomizerContext';
import { HERO_PIZZAS } from '../data/menuData';
import { formatPrice } from '../utils/formatPrice';
import './Hero.css';

const pizzas = HERO_PIZZAS;

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lastScrollTime, setLastScrollTime] = useState(0);
  const { scrollY } = useScroll();
  const { openCustomizer } = useCustomizer();

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleWheel = (e) => {
    const now = Date.now();
    if (now - lastScrollTime < 1000) return;

    if (e.deltaY > 50) {
      setCurrentIndex((prev) => (prev + 1) % pizzas.length);
      setLastScrollTime(now);
    } else if (e.deltaY < -50) {
      setCurrentIndex((prev) => (prev - 1 + pizzas.length) % pizzas.length);
      setLastScrollTime(now);
    }
  };

  const scrollYVal = useTransform(scrollY, (v) => isMobile ? 0 : Math.min((v / 800) * 720, 720));
  const scrollXVal = useTransform(scrollY, (v) => isMobile ? 0 : Math.max((v / 800) * -320, -320));
  const scrollScaleVal = useTransform(scrollY, (v) => isMobile ? 1 : Math.max(1 - (v / 800) * 0.55, 0.45));
  const scrollRotateVal = useTransform(scrollY, (v) => isMobile ? 0 : Math.min((v / 800) * 720, 720));
  const scrollOpacityVal = useTransform(scrollY, (v) => {
    if (isMobile) return 1;
    if (v < 700) return 1;
    if (v > 850) return 0;
    return 1 - ((v - 700) / 150);
  });
  const toppingsOpacity = useTransform(scrollY, (v) => isMobile ? 1 : Math.max(1 - (v / 300), 0));

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % pizzas.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const currentPizza = pizzas[currentIndex];

  return (
    <section className="hero" onWheel={handleWheel}>
      <div className="hero-container container">
        <div className="hero-content">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="hero-subtitle"
          >
            Today's Special
          </motion.h2>

          <div className="hero-title-container">
            <AnimatePresence mode="wait">
              <motion.h1
                key={currentPizza.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.5 }}
                className="hero-title accent-font"
              >
                {currentPizza.name} <span className="highlight-text">{currentPizza.highlight}</span>
              </motion.h1>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="hero-description"
          >
            Pizza is an Italian food that was created in Italy The Naples area.
            It is made with different toppings and premium mozzarella.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="hero-thumbnails"
          >
            {pizzas.map((pizza, index) => (
              <div
                key={pizza.id}
                className={`thumbnail-item ${currentIndex === index ? 'active' : ''}`}
                onClick={() => setCurrentIndex(index)}
              >
                <img src={pizza.image} alt={pizza.name} />
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="hero-actions"
          >
            <button className="cta-btn primary-cta" onClick={() => openCustomizer(currentPizza)}>Order Now</button>
            <button className="cta-btn secondary-cta" onClick={() => {
              document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' });
            }}>View Menu</button>
          </motion.div>
        </div>

        <div className="hero-image-wrapper">
          {/* Floating Ingredients using emojis */}
          <motion.div 
            animate={{ y: [0, -30, 0], rotate: [0, 20, 0], x: [0, 10, 0] }}
            style={{ opacity: toppingsOpacity }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="floating-topping leaf-1"
          >🌿</motion.div>
          <motion.div 
            animate={{ y: [0, 30, 0], rotate: [0, -25, 0], x: [0, -10, 0] }}
            style={{ opacity: toppingsOpacity }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="floating-topping tomato-1"
          >🍅</motion.div>
          <motion.div 
            animate={{ y: [0, -25, 0], rotate: [0, 15, 0], scale: [1, 1.1, 1] }}
            style={{ opacity: toppingsOpacity }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="floating-topping mushroom-1"
          >🍄</motion.div>
          <motion.div 
            animate={{ y: [0, 25, 0], rotate: [0, 30, 0], x: [0, 15, 0] }}
            style={{ opacity: toppingsOpacity }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="floating-topping olive-1"
          >🫒</motion.div>
          <motion.div 
            animate={{ rotate: [0, -20, 0], y: [0, -20, 0] }}
            style={{ opacity: toppingsOpacity }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
            className="floating-topping pepper-1"
          >🌶️</motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentPizza.id}
              initial={{ opacity: 0, x: isMobile ? 100 : 400, y: isMobile ? 100 : 400, rotate: 90 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
              exit={{ opacity: 0, x: isMobile ? 100 : 400, y: isMobile ? -100 : -400, rotate: -90 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="hero-image-container"
            >
              <motion.div
                style={{
                  y: scrollYVal,
                  x: scrollXVal,
                  scale: scrollScaleVal,
                  rotate: scrollRotateVal,
                  opacity: scrollOpacityVal,
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
                <img src={currentPizza.image} alt={currentPizza.name} className="hero-pizza rotate-pizza" />
              </motion.div>
              <div className="price-tag">
                <span>{formatPrice(currentPizza.price)}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Hero;
