import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  FaThLarge,
  FaCalendarAlt, 
  FaCreditCard, 
  FaExpand, 
  FaBuilding, 
  FaWallet,
  FaQuestionCircle,
  FaSignOutAlt,
  FaBars,
  FaTimes
} from 'react-icons/fa';
import './Sidebar.css';
import logoSidebar from '../assets/images/Logo-sidebar.png';

const Sidebar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Close mobile menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleLogout = async (e: React.MouseEvent) => {
    e.preventDefault();
    await logout();
    navigate('/signin');
  };

  const menuItems = [
    { path: '/dashboard', icon: FaThLarge, label: 'Dashboard' },
    { path: '/bookings', icon: FaCalendarAlt, label: 'Bookings' },
    { path: '/new-booking', icon: FaCreditCard, label: 'New Booking' },
    { path: '/amendments', icon: FaExpand, label: 'Amendments' },
    { path: '/properties', icon: FaBuilding, label: 'My Properties' },
    { path: '/payments', icon: FaWallet, label: 'Payments' },
  ];

  return (
    <>
      {/* Hamburger Menu Button - Mobile Only */}
      <button 
        className="sidebar-hamburger"
        onClick={toggleMobileMenu}
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="sidebar-overlay"
          onClick={closeMobileMenu}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <div className={`sidebar ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-top">
        <div className="sidebar-logo">
          <img src={logoSidebar} alt="PROPERTYMOTION" />
        </div>
        
        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`sidebar-item ${isActive ? 'active' : ''}`}
              >
                <Icon className="sidebar-icon" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
      
      <div className="sidebar-footer">
        <Link to="/help" className="sidebar-item">
          <FaQuestionCircle className="sidebar-icon" />
          <span>Help Center</span>
        </Link>
        <a href="#" onClick={handleLogout} className="sidebar-item">
          <FaSignOutAlt className="sidebar-icon" />
          <span>Log out</span>
        </a>
      </div>
    </div>
    </>
  );
};

export default Sidebar;
