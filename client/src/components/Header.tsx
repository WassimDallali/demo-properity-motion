import React from 'react';
import { useAuth } from '../context/AuthContext';
import { FaBell, FaCog, FaChevronDown, FaSearch } from 'react-icons/fa';
import './Header.css';

const Header: React.FC = () => {
  const { user } = useAuth();
  
  // Get initials from business name for avatar
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const displayName = user?.business_name || 'User Name';

  return (
    <div className="header">
      {/* Greeting */}
      <div className="header-greeting">
        Hello, {displayName}!
      </div>

      {/* Right Section */}
      <div className="header-right">
        {/* Search Bar */}
        <div className="header-search">
          <FaSearch className="search-icon" />
          <input type="text" placeholder="Search..." />
        </div>

        {/* Icons */}
        <div className="header-icons">
          {/* Notification Icon with Badge */}
          <div className="notification-icon-container">
            <FaBell className="notification-icon" />
            <div className="notification-badge"></div>
          </div>

          {/* Settings Icon */}
          <FaCog className="settings-icon" />
        </div>

        {/* User Profile */}
        <div className="header-user">
          <div className="user-avatar">
            {getInitials(displayName)}
          </div>
          <div className="user-info">
            <span className="user-name">{displayName}</span>
            <FaChevronDown className="dropdown-icon" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
