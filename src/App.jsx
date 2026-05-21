import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import Menu from './components/Menu';
import Bestsellers from './components/Bestsellers';
import Featured from './components/Featured';
import Auth from './components/Auth';
import Checkout from './components/Checkout';
import Footer from './components/Footer';
import CustomizerSidebar from './components/CustomizerSidebar';
import CartSidebar from './components/CartSidebar';
import { CustomizerProvider } from './context/CustomizerContext';
import About from './components/About';
import SocialGrid from './components/SocialGrid';
import Chatbot from './components/Chatbot';
import CheeseSimulator from './components/CheeseSimulator';
import UserProfile from './components/UserProfile';
import OrderTracker from './components/OrderTracker';
import DineIn from './components/DineIn';
function Home() {
  return (
    <>
      <Hero />
      <Bestsellers />
      <Featured />
      <Menu />
      <Categories />
      <SocialGrid />
    </>
  );
}

function App() {
  return (
    <CustomizerProvider>
      <Router>
        <div className="app">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/specialties" element={<Menu />} />
            <Route path="/signin" element={<Auth />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/about" element={<About />} />
            <Route path="/simulator" element={<CheeseSimulator />} />
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/tracking" element={<OrderTracker />} />
            <Route path="/dine-in" element={<DineIn />} />
            <Route path="/contact" element={<div className="container" style={{padding: '100px 0'}}><h1>Contact Us</h1><p>Call us at +91 1234567890 or visit our local store.</p></div>} />
          </Routes>
          <Footer />
          <CustomizerSidebar />
          <CartSidebar />
          <Chatbot />
        </div>
      </Router>
    </CustomizerProvider>
  );
}

export default App;

