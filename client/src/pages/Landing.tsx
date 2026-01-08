import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes, FaCalendar } from 'react-icons/fa';
import './Landing.css';
import dashboardMockup from '../assets/images/dashboard-mockup.png';
import logo from '../assets/images/Logo.png';

const Landing: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="landing-page">
      <header className="landing-header">
        <Link to="/" className="header-logo">
          <img src={logo} alt="PROPERTYMOTION" className="logo-img" />
        </Link>
        <button 
          className="mobile-menu-toggle"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
        <nav className={`header-nav ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <a href="#home" onClick={closeMobileMenu}>Home</a>
          <a href="#services" onClick={closeMobileMenu}>Services</a>
          <a href="#pricing" onClick={closeMobileMenu}>Pricing</a>
          <a href="#about" onClick={closeMobileMenu}>About</a>
          <a href="#contact" onClick={closeMobileMenu}>Contact</a>
          <div className="mobile-nav-actions">
            <Link to="/signin" className="btn-signin" onClick={closeMobileMenu}>Sign in</Link>
            <Link to="/signup" className="btn-get-started" onClick={closeMobileMenu}>Get Started</Link>
          </div>
        </nav>
        <div className="header-actions">
          <Link to="/signin" className="btn-signin">Sign in</Link>
          <Link to="/signup" className="btn-get-started">Get Started</Link>
        </div>
        {isMobileMenuOpen && (
          <div className="mobile-menu-overlay" onClick={closeMobileMenu}></div>
        )}
      </header>

      <main className="landing-main">
        <div className="hero-section">
          <div className="hero-content">
            <p className="hero-subtitle">WELCOME TO PROPERTY MOTION</p>
            <h1 className="hero-title">
              Market Faster, Stay Compliant,<br />
              <span className="hero-title-green">Simplify Everything.</span>
            </h1>
            <p className="hero-description">
              Property Motion is your centralised platform for property marketing and compliance.
              From professional photography and EPCs to branded brochures and landlord safety checks,
              we streamline everything, so you can focus on growth.
            </p>
            <Link to="/signup" className="btn-demo">
              <FaCalendar />
              Book a Demo
            </Link>
          </div>
          <div className="hero-dashboard">
            <img src={dashboardMockup} alt="Dashboard Mockup" className="dashboard-mockup" />
          </div>
        </div>
      </main>
        <div className="trust-section">
          <div className="trust-content">
            <h2 className="trust-title">
              Trusted by more than 500 <span className="trust-green">property professionals.</span>
            </h2>
            <div className="trust-stats">
              <div className="trust-stat">
                <div className="trust-stars">⭐⭐⭐⭐⭐</div>
                <p>4.9/5 rating</p>
              </div>
              <div className="trust-stat">
                <p className="trust-stat-large">48hr</p>
                <p>delivery</p>
              </div>
              <div className="trust-stat">
                <p className="trust-stat-large">UK-wide</p>
                <p>coverage</p>
              </div>
            </div>
          </div>
        </div>
      
    </div>
  );
};

export default Landing;

