import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Users, MessageSquare, CheckCircle, ChefHat } from 'lucide-react';
import './DineIn.css';

const DineIn = () => {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: '2',
    name: '',
    email: '',
    requests: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    // In a real app, send data to the backend here
  };

  return (
    <div className="dine-in-page">
      <div className="dine-in-container container">
        <motion.div 
          className="dine-in-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>Reserve a <span className="text-primary">Table</span></h1>
          <p>Experience the ultimate pizza dining at our premium restaurant.</p>
        </motion.div>

        <div className="dine-in-content">
          <motion.div 
            className="dine-in-info"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="info-card">
              <ChefHat size={32} className="info-icon" />
              <h3>The Chef's Table</h3>
              <p>Join us for an exclusive dining experience with an open kitchen view.</p>
            </div>
            <div className="info-details">
              <h4>Opening Hours</h4>
              <ul>
                <li><span>Monday - Friday</span> <span>11:00 AM - 10:00 PM</span></li>
                <li><span>Saturday - Sunday</span> <span>10:00 AM - 11:30 PM</span></li>
              </ul>
            </div>
          </motion.div>

          <motion.div 
            className="dine-in-form-wrapper"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="form"
                  className="dine-in-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <div className="form-row">
                    <div className="form-group">
                      <label><Users size={16}/> Party Size</label>
                      <select name="guests" value={formData.guests} onChange={handleChange} required>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                          <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                        <option value="10+">10+ Guests</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label><Calendar size={16}/> Date</label>
                      <input 
                        type="date" 
                        name="date" 
                        value={formData.date} 
                        onChange={handleChange} 
                        min={new Date().toISOString().split('T')[0]}
                        required 
                      />
                    </div>
                    <div className="form-group">
                      <label><Clock size={16}/> Time</label>
                      <input 
                        type="time" 
                        name="time" 
                        value={formData.time} 
                        onChange={handleChange} 
                        required 
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name</label>
                      <input 
                        type="text" 
                        name="name" 
                        placeholder="John Doe"
                        value={formData.name} 
                        onChange={handleChange} 
                        required 
                      />
                    </div>
                    <div className="form-group">
                      <label>Email Address</label>
                      <input 
                        type="email" 
                        name="email" 
                        placeholder="john@example.com"
                        value={formData.email} 
                        onChange={handleChange} 
                        required 
                      />
                    </div>
                  </div>

                  <div className="form-group full-width">
                    <label><MessageSquare size={16}/> Special Requests (Optional)</label>
                    <textarea 
                      name="requests" 
                      placeholder="Anniversary, high chair needed, etc."
                      value={formData.requests} 
                      onChange={handleChange} 
                      rows="3"
                    ></textarea>
                  </div>

                  <button type="submit" className="submit-btn">
                    Confirm Reservation
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  className="success-message"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                >
                  <CheckCircle size={64} className="success-icon" />
                  <h2>Table Reserved!</h2>
                  <p>Thank you, {formData.name || 'Guest'}. Your table for {formData.guests} is booked on {formData.date} at {formData.time}.</p>
                  <p className="success-subtext">We've sent a confirmation email to {formData.email}.</p>
                  <button onClick={() => setIsSubmitted(false)} className="reset-btn">
                    Book Another Table
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default DineIn;
