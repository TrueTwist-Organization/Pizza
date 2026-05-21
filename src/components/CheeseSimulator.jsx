import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, RefreshCw, Flame, Sliders, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCustomizer } from '../context/CustomizerContext';
import pizza1 from '../assets/pizza-1.png';
import pizza2 from '../assets/pizza-2.png';
import pizza3 from '../assets/pizza-3.png';
import pizza4 from '../assets/pizza-4.png';
import pizzaV from '../assets/pizza-v.png';
import './CheeseSimulator.css';

// Cheese parameters
const CHEESE_TYPES = [
  { id: 'mozzarella', name: 'Classic Mozzarella', icon: '🧀', elasticity: 320, color: '#FFF8E7', snapColor: '#FFEBB5', baseSag: 0.18 },
  { id: 'cheddar', name: 'Cheddar Blend', icon: '🧀', elasticity: 240, color: '#FFA500', snapColor: '#FF8C00', baseSag: 0.12 },
  { id: 'parmesan', name: 'Parmesan Dust', icon: '🧀', elasticity: 110, color: '#FFFDD0', snapColor: '#F5F5DC', baseSag: 0.05 },
  { id: 'extra_mozz', name: 'Mega Extra Cheese', icon: '👑', elasticity: 480, color: '#FFFFF0', snapColor: '#FFF8DC', baseSag: 0.25 }
];

const SIMULATOR_PIZZAS = [
  { id: 1, name: 'Cheese Super', image: pizza1, description: 'Four cheeses, maximum stretch potential' },
  { id: 2, name: 'Garden Lover', image: pizza2, description: 'Vibrant fresh veggies with a classic pull' },
  { id: 3, name: 'Chicken Fanboy', image: pizza3, description: 'Barbecue drizzle and premium tandoori chunks' },
  { id: 4, name: 'Peppy Paneer', image: pizza4, description: 'Capsicum, golden corn, and soft paneer cubes' }
];

const CheeseSimulator = () => {
  const [selectedPizza, setSelectedPizza] = useState(SIMULATOR_PIZZAS[0]);
  const [selectedCheese, setSelectedCheese] = useState(CHEESE_TYPES[0]);
  const [heatLevel, setHeatLevel] = useState(85); // 0-100 affecting sag
  const [thickness, setThickness] = useState(6); // 2-12 base pixel width

  // Drag offsets
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const currentOffset = useRef({ x: 0, y: 0 });

  // Refs for rendering and container sizing
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const requestRef = useRef(null);

  // Snapped strands and falling droplets state
  const strandsRef = useRef([]);
  const dropletsRef = useRef([]);

  // Generate anchor points along the sliced edges of the pizza
  // Slice wedge is defined on 400x400 bounding container coordinates:
  // Center is (200, 200). Left corner is (140, 400). Right corner is (260, 400).
  const initStrands = () => {
    const list = [];
    const countPerEdge = 6;

    // Sliced Edge 1 (Left): (200, 200) to (140, 400)
    for (let i = 1; i < countPerEdge; i++) {
      const t = i / countPerEdge;
      const x = (1 - t) * 200 + t * 140;
      const y = (1 - t) * 200 + t * 400;
      list.push({
        id: `left-${i}`,
        staticX: x,
        staticY: y,
        isSnapped: false,
        snapProgress: 0,
        snapDirX: -0.6,
        snapDirY: 0.3,
        seed: Math.random() // For random sway
      });
    }

    // Sliced Edge 2 (Right): (200, 200) to (260, 400)
    for (let i = 1; i < countPerEdge; i++) {
      const t = i / countPerEdge;
      const x = (1 - t) * 200 + t * 260;
      const y = (1 - t) * 200 + t * 400;
      list.push({
        id: `right-${i}`,
        staticX: x,
        staticY: y,
        isSnapped: false,
        snapProgress: 0,
        snapDirX: 0.6,
        snapDirY: 0.3,
        seed: Math.random()
      });
    }

    strandsRef.current = list;
  };

  // Re-initialize strands on mount or parameter changes
  useEffect(() => {
    initStrands();
    dropletsRef.current = [];
  }, [selectedCheese]);

  // Handle slice dragging gestures
  const handleStart = (clientX, clientY) => {
    setIsDragging(true);
    dragStart.current = {
      x: clientX - currentOffset.current.x,
      y: clientY - currentOffset.current.y
    };
  };

  const handleMove = (clientX, clientY) => {
    if (!isDragging) return;

    let newX = clientX - dragStart.current.x;
    let newY = clientY - dragStart.current.y;

    // Apply soft boundaries to make the pull direction feel natural
    // (primarily dragging downwards and outwards)
    if (newY < -30) newY = -30;
    if (newY > 380) newY = 380;
    if (Math.abs(newX) > 280) newX = Math.sign(newX) * 280;

    const newOffset = { x: newX, y: newY };
    setOffset(newOffset);
    currentOffset.current = newOffset;
  };

  const handleEnd = () => {
    setIsDragging(false);
  };

  // Touch and Mouse listeners
  const onMouseDown = (e) => handleStart(e.clientX, e.clientY);
  const onTouchStart = (e) => {
    if (e.touches.length === 1) {
      handleStart(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  useEffect(() => {
    const handleGlobalMouseMove = (e) => handleMove(e.clientX, e.clientY);
    const handleGlobalTouchMove = (e) => {
      if (e.touches.length === 1) {
        handleMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const handleGlobalEnd = () => handleEnd();

    if (isDragging) {
      window.addEventListener('mousemove', handleGlobalMouseMove);
      window.addEventListener('mouseup', handleGlobalEnd);
      window.addEventListener('touchmove', handleGlobalTouchMove, { passive: false });
      window.addEventListener('touchend', handleGlobalEnd);
    }

    return () => {
      window.removeEventListener('mousemove', handleGlobalMouseMove);
      window.removeEventListener('mouseup', handleGlobalEnd);
      window.removeEventListener('touchmove', handleGlobalTouchMove);
      window.removeEventListener('touchend', handleGlobalEnd);
    };
  }, [isDragging]);

  // Main Canvas render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    const draw = () => {
      // Clear Canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const dx = currentOffset.current.x;
      const dy = currentOffset.current.y;
      const pullDist = Math.sqrt(dx * dx + dy * dy);

      // 1. Spawning droplets
      // More pull distance + high heat spawns more droplets!
      if (pullDist > 40 && heatLevel > 30 && Math.random() < (pullDist / 1200) * (heatLevel / 100)) {
        // Choose a random unsnapped strand
        const activeStrands = strandsRef.current.filter(s => !s.isSnapped);
        if (activeStrands.length > 0) {
          const strand = activeStrands[Math.floor(Math.random() * activeStrands.length)];
          const t = Math.random() * 0.6 + 0.2; // Spawn in middle of strand

          // Current moving coordinates
          const movX = strand.staticX + dx;
          const movY = strand.staticY + dy;

          // Mid point + sag
          const midX = (strand.staticX + movX) / 2;
          const sagY = pullDist * (selectedCheese.baseSag + (100 - heatLevel) * 0.001);
          const midY = (strand.staticY + movY) / 2 + sagY;

          // Approx droplet coordinate
          const dropX = (1 - t) * (1 - t) * strand.staticX + 2 * (1 - t) * t * midX + t * t * movX;
          const dropY = (1 - t) * (1 - t) * strand.staticY + 2 * (1 - t) * t * midY + t * t * movY;

          dropletsRef.current.push({
            x: dropX,
            y: dropY,
            vy: 2 + Math.random() * 3,
            size: 2 + Math.random() * 4,
            alpha: 1
          });
        }
      }

      // 2. Draw active/snapping cheese strands
      strandsRef.current.forEach((strand) => {
        // Calculate moving anchor
        const movX = strand.staticX + dx;
        const movY = strand.staticY + dy;

        // Individual distance for this specific strand
        const strandDist = Math.sqrt(
          (movX - strand.staticX) * (movX - strand.staticX) +
          (movY - strand.staticY) * (movY - strand.staticY)
        );

        // Heat modifiers: higher heat reduces elasticity threshold slightly (drippier)
        const adjustedElasticity = selectedCheese.elasticity * (0.8 + (100 - heatLevel) * 0.003);

        // Check if snaps
        if (strandDist > adjustedElasticity && !strand.isSnapped) {
          strand.isSnapped = true;
          strand.snapProgress = 0;
        }

        ctx.strokeStyle = selectedCheese.color;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Calculate dynamic thickness
        const currentThickness = Math.max(
          1,
          thickness * (1 - Math.min(0.9, strandDist / adjustedElasticity))
        );

        if (!strand.isSnapped) {
          // Calculate gravity sag based on pull distance and heat
          const sagIntensity = strandDist * (selectedCheese.baseSag + (heatLevel / 200));

          // Mid point control point
          const midX = (strand.staticX + movX) / 2;
          const midY = (strand.staticY + movY) / 2 + sagIntensity;

          // Draw the beautiful organic Bezier curve
          ctx.beginPath();
          ctx.moveTo(strand.staticX, strand.staticY);
          ctx.quadraticCurveTo(midX, midY, movX, movY);
          ctx.lineWidth = currentThickness;
          ctx.stroke();

          // Highlight overlay for gooey cheese gloss
          ctx.strokeStyle = selectedCheese.snapColor;
          ctx.lineWidth = currentThickness * 0.4;
          ctx.beginPath();
          ctx.moveTo(strand.staticX, strand.staticY);
          ctx.quadraticCurveTo(midX, midY - currentThickness * 0.1, movX, movY);
          ctx.stroke();
        } else {
          // SNAPPED STATE: Draw two curling strands back to their anchors
          if (strand.snapProgress < 1) {
            strand.snapProgress += 0.05; // Snap animation speed

            const p = strand.snapProgress;

            // Static end hanging piece
            const sagS = (strandDist * selectedCheese.baseSag) * (1 - p);
            const staticEndX = strand.staticX + (movX - strand.staticX) * 0.4 * (1 - p) + strand.snapDirX * p * 20;
            const staticEndY = strand.staticY + (movY - strand.staticY) * 0.4 * (1 - p) + sagS + p * 30;

            ctx.lineWidth = thickness * 0.3 * (1 - p);
            ctx.strokeStyle = selectedCheese.color;
            ctx.beginPath();
            ctx.moveTo(strand.staticX, strand.staticY);
            ctx.quadraticCurveTo(
              (strand.staticX + staticEndX) / 2,
              (strand.staticY + staticEndY) / 2 + sagS,
              staticEndX,
              staticEndY
            );
            ctx.stroke();

            // Moving end hanging piece
            const movingEndX = movX - (movX - strand.staticX) * 0.4 * (1 - p) - strand.snapDirX * p * 20;
            const movingEndY = movY - (movY - strand.staticY) * 0.4 * (1 - p) + sagS + p * 30;

            ctx.beginPath();
            ctx.moveTo(movX, movY);
            ctx.quadraticCurveTo(
              (movX + movingEndX) / 2,
              (movY + movingEndY) / 2 + sagS,
              movingEndX,
              movingEndY
            );
            ctx.stroke();
          }
        }
      });

      // 3. Draw falling droplets
      dropletsRef.current.forEach((drop, idx) => {
        drop.y += drop.vy;
        drop.vy += 0.2; // Gravity accelerating the drop

        ctx.fillStyle = selectedCheese.color;
        ctx.beginPath();
        // Draw tear drop shape
        ctx.arc(drop.x, drop.y, drop.size, 0, Math.PI * 2);
        ctx.fill();

        // Shiny reflect dot on droplet
        ctx.fillStyle = '#FFF';
        ctx.beginPath();
        ctx.arc(drop.x - drop.size * 0.3, drop.y - drop.size * 0.3, drop.size * 0.2, 0, Math.PI * 2);
        ctx.fill();
      });

      // Clean up offscreen droplets
      dropletsRef.current = dropletsRef.current.filter(d => d.y < canvas.height);

      requestRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [selectedCheese, heatLevel, thickness]);

  // Reset pull position
  const resetPull = () => {
    setOffset({ x: 0, y: 0 });
    currentOffset.current = { x: 0, y: 0 };
    initStrands();
    dropletsRef.current = [];
  };

  return (
    <div className="cheese-simulator-page">
      <div className="simulator-header">
        <Link to="/" className="back-home-link" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          color: 'rgba(0, 0, 0, 0.6)',
          marginBottom: '1rem',
          fontSize: '0.9rem',
          transition: 'color 0.2s',
          cursor: 'pointer'
        }} onMouseEnter={(e) => e.target.style.color = 'var(--color-secondary)'} onMouseLeave={(e) => e.target.style.color = 'rgba(0, 0, 0, 0.6)'}>
          <ArrowLeft size={16} /> Back to Gourmet Kitchen
        </Link>
        <h1 className="simulator-title accent-font">🧀 Pizza Cheese Pull Lab</h1>
        <p className="simulator-subtitle">
          Grab the bottom slice and pull! Experience our physics-based **3D gooey cheese stretch**. Adjust cheese attributes and heat in real time.
        </p>
      </div>

      <div className="simulator-workspace container">
        {/* INTERACTIVE BOARD AREA */}
        <div className="simulator-table-panel" ref={containerRef}>
          {/* Drag instruction overlay */}
          <div className="drag-prompt-overlay">
            <span className="pulse-yellow-dot"></span>
            <span>Grab & Drag Bottom Slice Downwards!</span>
          </div>

          <div className="pizza-board">
            {/* Wooden ring support */}
            <div className="pizza-wooden-tray"></div>

            {/* Canvas for dynamic cheese strings */}
            <canvas
              ref={canvasRef}
              width={400}
              height={400}
              className="cheese-canvas"
            />

            {/* Static Base Pizza (leaves a triangular gap for the slice) */}
            <div className="pizza-base-container">
              <img
                src={selectedPizza.image}
                alt="Static Base Pizza"
                className="pizza-base-img"
              />
            </div>

            {/* Draggable wedge slice */}
            <div
              className="draggable-slice-wrapper"
              onMouseDown={onMouseDown}
              onTouchStart={onTouchStart}
              style={{
                transform: `translate(${offset.x}px, ${offset.y}px)`
              }}
            >
              <img
                src={selectedPizza.image}
                alt="Draggable Pizza Slice"
                className="pizza-slice-img"
              />
            </div>

            {/* Glowing, Pulsing Pull Indicator */}
            {offset.x === 0 && offset.y === 0 && !isDragging && (
              <div className="pull-indicator-overlay">
                <div className="pulse-ring"></div>
                <div className="pulse-ring-outer"></div>
                <div className="pull-content">
                  <span className="pull-text-glow">PULL</span>
                  <svg className="pull-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M12 5v14M19 12l-7 7-7-7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* CONTROLS AREA */}
        <div className="simulator-control-panel">
          {/* Pizza Specialties Select */}
          <div className="panel-section">
            <h3 className="panel-section-title">
              <span>🍕</span> Select Pizza Base
            </h3>
            <div className="pizza-selector-list">
              {SIMULATOR_PIZZAS.map((pizza) => (
                <button
                  key={pizza.id}
                  onClick={() => {
                    setSelectedPizza(pizza);
                    resetPull();
                  }}
                  className={`pizza-select-btn ${selectedPizza.id === pizza.id ? 'active' : ''}`}
                >
                  <img src={pizza.image} alt={pizza.name} className="btn-pizza-thumb" />
                  <div className="btn-pizza-info">
                    <span className="btn-pizza-name">{pizza.name}</span>
                    <span className="btn-pizza-desc">{pizza.description}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Cheese Type Selector */}
          <div className="panel-section">
            <h3 className="panel-section-title">
              <span>🧀</span> Select Cheese Blend
            </h3>
            <div className="cheese-selector-grid">
              {CHEESE_TYPES.map((cheese) => (
                <button
                  key={cheese.id}
                  onClick={() => {
                    setSelectedCheese(cheese);
                    resetPull();
                  }}
                  className={`cheese-btn ${selectedCheese.id === cheese.id ? 'active' : ''}`}
                >
                  <span className="cheese-btn-icon">{cheese.icon}</span>
                  <span className="cheese-btn-name">{cheese.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Sliders Console */}
          <div className="panel-section">
            <h3 className="panel-section-title">
              <span><Sliders size={18} style={{ verticalAlign: 'middle', marginRight: '4px' }} /></span> Adjust Chemistry
            </h3>
            <div className="control-slider-group">
              {/* Heat Slider */}
              <div className="slider-wrapper">
                <div className="slider-label-row">
                  <span>Heat Level (Temperature)</span>
                  <span className="slider-value">{heatLevel}°C</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="120"
                  value={heatLevel}
                  onChange={(e) => setHeatLevel(Number(e.target.value))}
                  className="premium-slider"
                />
              </div>

              {/* Thickness Slider */}
              <div className="slider-wrapper">
                <div className="slider-label-row">
                  <span>Cheese Thickness</span>
                  <span className="slider-value">{thickness}px</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="14"
                  value={thickness}
                  onChange={(e) => setThickness(Number(e.target.value))}
                  className="premium-slider"
                />
              </div>
            </div>
          </div>

          {/* CTA Reset */}
          <button onClick={resetPull} className="reset-pull-btn">
            <RefreshCw size={16} />
            <span>Reset Pizza Slice</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheeseSimulator;
