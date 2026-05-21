import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence, useScroll } from 'framer-motion';
import { Crown } from 'lucide-react';
import { useCustomizer } from '../context/CustomizerContext';
import pizza4 from '../assets/pizza-4.png';
import { BESTSELLERS } from '../data/menuData';
import { formatPrice } from '../utils/formatPrice';
import './Bestsellers.css';

const bestsellers = BESTSELLERS;

const ingredients = ['🍅', '🌿', '🧀', '🍄', '🌶️', '🧄', '🧅'];

const InteractiveCard = ({ item, isHovered, onHover, onLeave }) => {
  const ref = useRef(null);
  const { openCustomizer } = useCustomizer();
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const scrollRotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    onLeave();
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={onHover}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      animate={{
        scale: isHovered === item.id ? 1.05 : 1,
        opacity: isHovered === null || isHovered === item.id ? 1 : 0.4,
        zIndex: isHovered === item.id ? 10 : 1,
      }}
      transition={{ duration: 0.3 }}
      className="bestseller-card-3d"
    >
      {/* Ingredients Explosion */}
      <AnimatePresence>
        {isHovered === item.id && (
          <div className="ingredients-container">
            {ingredients.map((ing, i) => {
              // Calculate random circular spread
              const angle = (i / ingredients.length) * Math.PI * 2 + Math.random();
              const distance = 100 + Math.random() * 80;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                  animate={{ 
                    opacity: 1, 
                    scale: Math.random() * 0.8 + 1,
                    x: Math.cos(angle) * distance,
                    y: Math.sin(angle) * distance,
                    rotate: Math.random() * 360 
                  }}
                  exit={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                  transition={{ duration: 0.5, type: 'spring' }}
                  className="floating-ingredient"
                >
                  {ing}
                </motion.div>
              );
            })}
          </div>
        )}
      </AnimatePresence>

      <div className="card-content" style={{ transform: "translateZ(40px)", transformStyle: "preserve-3d" }}>
        <div className="top-tag" style={{ transform: "translateZ(20px)", display: "flex", alignItems: "center", gap: "5px" }}>
          <Crown size={16} color="#FF1313" /> {item.tag}
        </div>
        
        <motion.img 
          src={item.image} 
          alt={item.name} 
          className="bestseller-img-3d"
          style={{ 
            transform: "translateZ(80px)", 
            rotate: scrollRotate,
            filter: item.name === 'Margherita' 
              ? 'saturate(1.35) hue-rotate(-15deg) contrast(1.1)' 
              : item.name === 'Peppy Paneer'
              ? 'saturate(1.15) brightness(1.02)'
              : 'saturate(1.2) contrast(1.05)'
          }}
          animate={isHovered === item.id ? { scale: 1.15 } : { scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        />
        
        <div className="bestseller-info" style={{ transform: "translateZ(30px)" }}>
          <h3 className="bestseller-name">{item.name}</h3>
          <div className="bestseller-footer">
            <span className="bestseller-price">{formatPrice(item.price)}</span>
            <motion.button 
              whileHover={{ scale: 1.1, backgroundColor: "#E63946" }}
              whileTap={{ scale: 0.9 }}
              className="add-btn-3d"
              onClick={() => openCustomizer(item)}
            >
              Add +
            </motion.button>
          </div>
          <p className="bestseller-subtitle">Regular | New Hand Tossed</p>
        </div>
      </div>
    </motion.div>
  );
};

const Bestsellers = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <section className="bestsellers">
      {/* Background Floating Ingredients */}
      <div className="bestsellers-bg-ingredients">
        <motion.div animate={{ y: [0, -20, 0], rotate: [0, 15, 0] }} transition={{ duration: 4, repeat: Infinity }} className="bg-ing ing-1">🍅</motion.div>
        <motion.div animate={{ y: [0, 20, 0], rotate: [0, -15, 0] }} transition={{ duration: 5, repeat: Infinity, delay: 1 }} className="bg-ing ing-2">🌿</motion.div>
        <motion.div animate={{ y: [0, -15, 0], rotate: [0, 20, 0] }} transition={{ duration: 6, repeat: Infinity, delay: 2 }} className="bg-ing ing-3">🧀</motion.div>
        <motion.div animate={{ y: [0, 25, 0], rotate: [0, -20, 0] }} transition={{ duration: 4.5, repeat: Infinity, delay: 0.5 }} className="bg-ing ing-4">🍄</motion.div>
      </div>
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <h2 className="section-title text-red" style={{ margin: 0 }}>
            Top 3 Bestsellers
          </h2>
          <p className="section-subtitle">Hover to explore the ingredients</p>
        </motion.div>

        <div className="bestsellers-grid" style={{ perspective: "1500px" }}>
          {bestsellers.map((item) => (
            <InteractiveCard 
              key={item.id} 
              item={item} 
              isHovered={hoveredCard}
              onHover={() => setHoveredCard(item.id)}
              onLeave={() => setHoveredCard(null)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Bestsellers;
