import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ChefHat, Flame, PackageCheck, Truck, ArrowLeft } from 'lucide-react';
import './OrderTracker.css';

const STAGES = [
  { id: 1, name: 'Order Placed', icon: CheckCircle2, time: '12:30 PM' },
  { id: 2, name: 'Preparing', icon: ChefHat, time: '12:32 PM' },
  { id: 3, name: 'Baking', icon: Flame, time: '12:38 PM' },
  { id: 4, name: 'Quality Check', icon: PackageCheck, time: '12:44 PM' },
  { id: 5, name: 'Out for Delivery', icon: Truck, time: '12:45 PM' },
];

const OrderTracker = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [currentStage, setCurrentStage] = useState(1);
  const [progress, setProgress] = useState(0);

  const orderItems = location.state?.orderItems || [];
  
  // Set random order ID based on timestamp
  const [orderId] = useState(() => `#ORD-${Math.floor(Math.random() * 10000)}`);

  useEffect(() => {
    // Simulate order progress over time for demonstration
    // Stage 1 (Order Placed) -> Stage 2 (Preparing) at 3s
    const timer1 = setTimeout(() => { setCurrentStage(2); setProgress(25); }, 3000);
    // Stage 2 -> Stage 3 (Baking) at 8s
    const timer2 = setTimeout(() => { setCurrentStage(3); setProgress(50); }, 8000);
    // Stage 3 -> Stage 4 (Quality Check) at 15s
    const timer3 = setTimeout(() => { setCurrentStage(4); setProgress(75); }, 15000);
    // Stage 4 -> Stage 5 (Out for Delivery) at 20s
    const timer4 = setTimeout(() => { setCurrentStage(5); setProgress(100); }, 20000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);

  const getStageStatus = (stageId) => {
    if (stageId < currentStage) return 'completed';
    if (stageId === currentStage) return 'active';
    return 'pending';
  };

  return (
    <div className="tracker-page">
      <div className="tracker-container container">
        
        <button onClick={() => navigate('/')} className="back-btn">
          <ArrowLeft size={20} /> Back to Menu
        </button>

        <div className="tracker-header">
          <h1>Track Your Order</h1>
          <p>Order ID: <strong>{orderId}</strong> • Estimated Delivery: <strong>1:15 PM</strong></p>
        </div>

        <div className="tracker-card">
          
          <div className="tracker-timeline-container">
            {/* Background Track */}
            <div className="progress-track">
              {/* Active Progress Bar */}
              <motion.div 
                className="progress-fill" 
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              />
            </div>

            <div className="tracker-stages">
              {STAGES.map((stage) => {
                const status = getStageStatus(stage.id);
                const Icon = stage.icon;
                
                return (
                  <div key={stage.id} className={`tracker-stage ${status}`}>
                    <div className="stage-icon-wrapper">
                      {status === 'active' && (
                        <motion.div 
                          className="active-pulse"
                          animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
                          transition={{ repeat: Infinity, duration: 2 }}
                        />
                      )}
                      <motion.div 
                        className="stage-icon"
                        initial={{ scale: 0.8 }}
                        animate={{ scale: status === 'active' ? 1.1 : 1 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                      >
                        <Icon size={24} />
                      </motion.div>
                    </div>
                    <div className="stage-info">
                      <h3>{stage.name}</h3>
                      {status !== 'pending' && <span className="stage-time">{stage.time}</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {orderItems.length > 0 && (
          <motion.div 
            className="order-summary-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h3>What's in the oven?</h3>
            <div className="tracking-items">
              {orderItems.map((item, index) => (
                <div key={index} className="tracking-item">
                  <div className="tracking-item-qty">{item.quantity || 1}x</div>
                  <div className="tracking-item-name">{item.name}</div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
};

export default OrderTracker;
