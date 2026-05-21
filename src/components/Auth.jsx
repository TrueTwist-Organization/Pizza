import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, ArrowRight, Lock, CheckCircle2 } from 'lucide-react';
import { useCustomizer } from '../context/CustomizerContext';
import pizzaImg from '../assets/pizza-1.png';
import './Auth.css';

const Auth = () => {
  const { loginUser } = useCustomizer();
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (step === 3) {
      const timer = setTimeout(() => {
        navigate('/');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [step, navigate]);

  const handlePhoneSubmit = (e) => {
    e.preventDefault();
    if (phone.length === 10) {
      setStep(2);
    }
  };

  const handleGoogleClick = () => {
    setIsGoogleLoading(true);
    setTimeout(() => {
      setIsGoogleLoading(false);
      loginUser({ name: 'Google Gourmet', detail: 'user@google.com', method: 'Google' });
      setStep(3);
    }, 1800);
  };

  const handleOtpChange = (element, index) => {
    if (isNaN(element.value)) return false;
    const newOtp = [...otp];
    newOtp[index] = element.value;
    setOtp(newOtp);

    // Focus next input
    if (element.nextSibling && element.value) {
      element.nextSibling.focus();
    }
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    // Simulate successful login
    loginUser({ name: 'Gourmet Lover', detail: `+91 ${phone}`, method: 'Phone OTP' });
    setStep(3);
  };

  return (
    <div className="auth-page">
      <div className="auth-layout">
        
        {/* Left Side: Form Container */}
        <motion.div 
          className="auth-form-container"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="auth-header">
            <h1 className="auth-title">Welcome Back</h1>
            <p className="auth-subtitle">Sign in to crave your favorite pizza 🍕</p>
          </div>

          <div className="auth-social">
            <button 
              className={`social-btn ${isGoogleLoading ? 'loading' : ''}`}
              onClick={handleGoogleClick}
              disabled={isGoogleLoading}
            >
              {isGoogleLoading ? (
                <div className="google-spinner"></div>
              ) : (
                <svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/><path d="M1 1h22v22H1z" fill="none"/></svg>
              )}
              <span>{isGoogleLoading ? 'Connecting to Google...' : 'Continue with Google'}</span>
            </button>
          </div>

          <div className="auth-divider">
            <span>or continue with phone</span>
          </div>

          <div className="auth-steps-wrapper">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.form 
                  key="step1"
                  className="auth-form" 
                  onSubmit={handlePhoneSubmit}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <div className="input-group">
                    <label>Phone Number</label>
                    <div className="input-wrapper">
                      <div className="country-code">+91</div>
                      <input 
                        type="tel" 
                        placeholder="Enter 10 Digit No." 
                        className="modern-input"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0,10))}
                        required
                      />
                      <Phone className="input-icon" size={20} />
                    </div>
                  </div>
                  
                  <button 
                    type="submit" 
                    className="primary-btn"
                    disabled={phone.length !== 10}
                  >
                    <span>Send OTP</span>
                    <ArrowRight size={20} />
                  </button>
                </motion.form>
              )}

              {step === 2 && (
                <motion.form 
                  key="step2"
                  className="auth-form" 
                  onSubmit={handleOtpSubmit}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <div className="input-group">
                    <label>Enter Verification Code</label>
                    <p className="otp-sent-text">Code sent to +91 {phone} <span onClick={() => setStep(1)}>Edit</span></p>
                    <div className="otp-inputs">
                      {otp.map((data, index) => (
                        <input
                          className="otp-box"
                          type="text"
                          name="otp"
                          maxLength="1"
                          key={index}
                          value={data}
                          onChange={e => handleOtpChange(e.target, index)}
                          onFocus={e => e.target.select()}
                        />
                      ))}
                    </div>
                  </div>
                  
                  <button type="submit" className="primary-btn">
                    <span>Verify & Login</span>
                    <Lock size={20} />
                  </button>
                </motion.form>
              )}

              {step === 3 && (
                <motion.div 
                  key="step3"
                  className="auth-success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <CheckCircle2 size={80} className="success-icon" />
                  <h2>You're In!</h2>
                  <p>Redirecting to menu...</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Right Side: Decorative Area */}
        <div className="auth-decoration">
          <div className="decoration-blobs">
            <div className="blob blob-1"></div>
            <div className="blob blob-2"></div>
          </div>
          
          <motion.div 
            className="pizza-showcase"
            animate={{ 
              rotate: 360,
              y: [0, -15, 0]
            }}
            transition={{
              rotate: { duration: 40, repeat: Infinity, ease: "linear" },
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
            }}
          >
            <img src={pizzaImg} alt="Delicious Pizza" className="premium-pizza-img" />
          </motion.div>

          <div className="floating-badge badge-top">
            <span className="badge-icon">⭐</span>
            <div>
              <p className="badge-title">Top Rated</p>
              <p className="badge-sub">In your city</p>
            </div>
          </div>

          <div className="floating-badge badge-bottom">
            <span className="badge-icon">🔥</span>
            <div>
              <p className="badge-title">Hot & Fresh</p>
              <p className="badge-sub">Always</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
