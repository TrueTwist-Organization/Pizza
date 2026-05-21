import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { Sparkles, ArrowRight, RotateCcw } from 'lucide-react';
import pizzaDoughImg from '../assets/isolated_dough.png';
import pizzaBakedImg from '../assets/pizza-1.png';
import sanMarzanoImg from '../assets/san_marzano_tomatoes.png';
import fiorDiLatteImg from '../assets/fior_di_latte.png';
import basilOilImg from '../assets/basil_oil.png';
import tipoFlourImg from '../assets/tipo_00_flour.png';
import './About.css';

const TiltCard = ({ ing, index }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-150, 150], [15, -15]);
  const rotateY = useTransform(x, [-150, 150], [-15, 15]);

  function handleMouse(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
    y.set(event.clientY - rect.top - rect.height / 2);
  }

  return (
    <motion.div
      className="ingredient-card-custom"
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouse}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
    >
      <div className="ing-image-wrapper" style={{ transform: "translateZ(40px)" }}>
        <img src={ing.image} alt={ing.title} className="ing-image" />
      </div>
      <h3 className="ing-title" style={{ transform: "translateZ(20px)" }}>{ing.title}</h3>
      <p className="ing-desc" style={{ transform: "translateZ(10px)" }}>{ing.desc}</p>
      <div className="ing-glow" />
    </motion.div>
  );
};

const About = () => {
  const [stretchProgress, setStretchProgress] = useState(0);
  const [isDoughRevealed, setIsDoughRevealed] = useState(false);

  const handleStretchChange = (e) => {
    const val = parseFloat(e.target.value);
    setStretchProgress(val);
    if (val >= 100) {
      setIsDoughRevealed(true);
    }
  };

  const pizzaOpacity = stretchProgress < 55 ? 0 : (stretchProgress - 55) / 45;
  const doughOpacity = 1 - pizzaOpacity;

  const resetDough = () => {
    setStretchProgress(0);
    setIsDoughRevealed(false);
  };

  const ingredients = [
    { image: sanMarzanoImg, title: 'San Marzano Tomatoes', desc: 'Grown in rich volcanic soil near Mt. Vesuvius for perfect acidity.' },
    { image: fiorDiLatteImg, title: 'Fior di Latte Mozzarella', desc: 'Fresh local curd stretched daily by hand for a milky texture.' },
    { image: basilOilImg, title: 'Cold-Pressed Basil Oil', desc: 'Infused fresh herbs in organic single-estate olive oil.' },
    { image: tipoFlourImg, title: 'Tipo 00 Flour', desc: 'Super-finely ground Italian wheat for the perfect crunch and chew.' }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="about-hero-content"
          >
            <span className="badge accent-font"><Sparkles size={16} /> Our Legacy</span>
            <h1 className="about-title">The Art of the Perfect Crust</h1>
            <p className="about-subtitle">
              At Antigravity, we believe making pizza is not a job—it's a performance.
              We blend traditional Neapolitan values with modern culinary science to bring
              you a slice that floats above the ordinary.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Interactive Dough Section */}
      <section className="interactive-dough-section">
        <div className="container">
          <div className="dough-grid">
            <div className="dough-info">
              <span className="section-label">Interactive Experience</span>
              <h2 className="section-title-about">Stretch the Dough</h2>
              <p className="section-desc">
                Traditional pizza dough must never be rolled—rolling destroys the delicate
                micro-bubbles of gas built up during fermentation. Instead, it must be gently
                hand-stretched.
              </p>
              <p className="section-desc-sub">
                Drag the slider to stretch our digital dough and reveal our three golden pillars of baking perfection.
              </p>

              <div className="stretch-controls">
                <div className="slider-container">
                  <label>Dough Stretch: {Math.round(stretchProgress)}%</label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={stretchProgress}
                    onChange={handleStretchChange}
                    className="stretch-slider"
                    disabled={isDoughRevealed}
                  />
                </div>

                {isDoughRevealed && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    onClick={resetDough}
                    className="reset-btn"
                  >
                    <RotateCcw size={16} /> Stretch Again
                  </motion.button>
                )}
              </div>
            </div>

            <div className="dough-canvas">
              <div className="dough-wrapper">
                {/* Visual Dough Element */}
                <motion.div
                  className={`dough-element ${isDoughRevealed ? 'baked' : ''}`}
                  style={{
                    scale: 1 + (stretchProgress / 100) * 1.1,
                    rotate: `${(stretchProgress / 100) * 45}deg`
                  }}
                  layout
                >
                  <AnimatePresence>
                    {!isDoughRevealed ? (
                      <motion.div
                        exit={{ opacity: 0 }}
                        className="dough-texture"
                      >
                        <div style={{ opacity: doughOpacity, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
                          <img src={pizzaDoughImg} alt="Raw Pizza Dough" className="dough-image-asset" />
                        </div>
                        <div style={{ opacity: pizzaOpacity, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
                          <img src={pizzaBakedImg} alt="Baked Pizza" className="baked-image-asset" />
                        </div>
                        <AnimatePresence>
                          {stretchProgress === 0 && (
                            <motion.span
                              className="stretch-prompt"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                            >
                              Stretch Me!
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="baked-texture"
                      >
                        <img src={pizzaBakedImg} alt="Baked Pizza" className="baked-image-asset" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>

              {/* Secret Pillars Revealed */}
              <AnimatePresence>
                {isDoughRevealed && (
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 50 }}
                    className="pillars-card"
                  >
                    <h3>✨ The Pillars of Perfection</h3>
                    <div className="pillar-row">
                      <div className="pillar-num">24h</div>
                      <div>
                        <h4>Slow Fermentation</h4>
                        <p>We proof our dough cold for 24 hours to develop maximum aroma and light digestibility.</p>
                      </div>
                    </div>
                    <div className="pillar-row">
                      <div className="pillar-num">850°</div>
                      <div>
                        <h4>Wood-Fired Stone Blast</h4>
                        <p>Blasted in our refractory stone ovens at 850°F for exactly 90 seconds to lock in hydration.</p>
                      </div>
                    </div>
                    <div className="pillar-row">
                      <div className="pillar-num">100%</div>
                      <div>
                        <h4>High Hydration</h4>
                        <p>Our dough is mixed at 72% hydration, leaving the crust fluffy and crunchy at the same time.</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Secret Ingredients Grid */}
      <section className="secret-ingredients-section">
        <div className="container">
          <div className="ingredients-header">
            <span className="section-label text-center">Uncompromised Quality</span>
            <h2 className="section-title-about text-center">Our Pillars of Flavor</h2>
            <p className="section-subtitle text-center">
              We travel the provinces of Italy to source only the finest raw ingredients.
              Nothing artificial, ever.
            </p>
          </div>

          <div className="ingredients-grid-container">
            {ingredients.map((ing, i) => (
              <TiltCard key={i} ing={ing} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
