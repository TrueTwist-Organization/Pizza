import React from 'react';
import { motion } from 'framer-motion';
import pizza1 from '../assets/pizza-1.png';
import chefImg from '../assets/chef.png';
import './Featured.css';

const Featured = () => {
  const headingText = "Experience the Magic of Perfection";
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.3 }
    }
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', damping: 12, stiffness: 200 }
    }
  };

  return (
    <section className="featured-section">
      <div className="container featured-container">
        <div className="featured-content">
          <motion.h2 
            className="featured-title"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {headingText.split(" ").map((word, wordIndex) => (
              <span key={wordIndex} className="featured-title-word">
                {word.split("").map((char, charIndex) => (
                  <motion.span key={charIndex} variants={letterVariants} className="featured-title-char">
                    {char}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.h2>
          
          <motion.p 
            className="featured-paragraph"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            viewport={{ once: true }}
          >
            Every slice tells a story of passion, tradition, and uncompromising quality. 
            We handcraft our dough daily, source the freshest ingredients, and bake each 
            pizza to absolute perfection in our stone ovens. It's not just food—it's an 
            experience that brings people together.
          </motion.p>
          
          <motion.button 
            className="cta-btn primary-cta featured-btn"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 2 }}
            viewport={{ once: true }}
            onClick={() => {
              document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Explore More
          </motion.button>
        </div>
        
        <div className="featured-image-wrapper">
          <img src={chefImg} alt="Chef" className="chef-image" />
          <motion.img 
            src={pizza1} 
            alt="Signature Pizza" 
            className="featured-pizza-hand"
            initial={{ opacity: 0, scale: 0.2, rotate: -1080, rotateX: 0, x: -800, y: -800 }}
            whileInView={{ opacity: 1, scale: 0.75, rotate: 0, rotateX: 72, x: 0, y: 0 }}
            transition={{ type: 'spring', stiffness: 45, damping: 15, duration: 2.5 }}
            viewport={{ once: false, margin: "-200px" }}
          />
        </div>
      </div>
    </section>
  );
};

export default Featured;
