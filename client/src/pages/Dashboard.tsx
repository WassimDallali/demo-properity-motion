import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { dashboardAPI } from '../services/api';
import { DashboardData } from '../types';
import { FaPlus, FaExternalLinkAlt, FaChevronDown } from 'react-icons/fa';
import './Dashboard.css';
import dashboardBannerIllustration from '../assets/images/dash.png';

const Dashboard: React.FC = () => {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const data = await dashboardAPI.getDashboard();
      setDashboardData(data);
    } catch (error) {
      // Error is silently handled - user will see default/empty state
      // In production, you might want to show a toast notification
      setDashboardData(null);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <Sidebar />
        <div className="dashboard-main">
          <Header />
          <div className="dashboard-content">Loading...</div>
        </div>
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div className="dashboard-container">
        <Sidebar />
        <div className="dashboard-main">
          <Header />
          <div className="dashboard-content">Failed to load dashboard data</div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-main">
        <Header />
        <div className="dashboard-content">
          {/* Page Title */}
          <h1 className="dashboard-title">Dashboard</h1>

          {/* Main Sections */}
          <div className="dashboard-sections">
            {/* Hero Banner */}
            <div className="hero-banner">
              <div className="hero-content">
                <h2 className="hero-text">
                  Capture the <span className="highlight">Essence,</span><br />
                  Sell the <span className="highlight">Dream.</span>
                </h2>
                <button className="hero-button">Book Now</button>
              </div>
              <div className="hero-illustration">
                <img src={dashboardBannerIllustration} alt="Dashboard Illustration" />
              </div>
            </div>

            {/* Progress Cards */}
            <div className="progress-cards">
              {/* Marketing Card */}
              <div className="progress-card">
                <div className="card-header">
                  <div className="card-title-row">
                    <h3 className="card-title">Marketing</h3>
                    <a href="#" className="view-more-link">View More</a>
                  </div>
                  <div className="card-divider"></div>
                </div>
                <div className="progress-chart">
                  <svg width="150" height="150" viewBox="0 0 150 150">
                    <circle
                      cx="75"
                      cy="75"
                      r="60"
                      className="progress-chart-bg"
                    />
                    <circle
                      cx="75"
                      cy="75"
                      r="60"
                      className="progress-chart-fg"
                      style={{
                        strokeDashoffset: 377 - (377 * dashboardData.marketing.completed / 100)
                      }}
                    />
                  </svg>
                  <div className="progress-percentage">{dashboardData.marketing.completed}%</div>
                </div>
                <div className="progress-legend">
                  <div className="legend-item">
                    <div className="legend-dot completed"></div>
                    <span className="legend-text">{dashboardData.marketing.completed}% Completed</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-dot remaining"></div>
                    <span className="legend-text">{dashboardData.marketing.remaining}% Remaining</span>
                  </div>
                </div>
              </div>

              {/* Compliance Card */}
              <div className="progress-card">
                <div className="card-header">
                  <div className="card-title-row">
                    <h3 className="card-title">Compliance</h3>
                    <a href="#" className="view-more-link">View More</a>
                  </div>
                  <div className="card-divider"></div>
                </div>
                <div className="progress-chart">
                  <svg width="150" height="150" viewBox="0 0 150 150">
                    <circle
                      cx="75"
                      cy="75"
                      r="60"
                      className="progress-chart-bg"
                    />
                    <circle
                      cx="75"
                      cy="75"
                      r="60"
                      className="progress-chart-fg"
                      style={{
                        strokeDashoffset: 377 - (377 * dashboardData.compliance.completed / 100)
                      }}
                    />
                  </svg>
                  <div className="progress-percentage">{dashboardData.compliance.completed}%</div>
                </div>
                <div className="progress-legend">
                  <div className="legend-item">
                    <div className="legend-dot completed"></div>
                    <span className="legend-text">{dashboardData.compliance.completed}% Completed</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-dot remaining"></div>
                    <span className="legend-text">{dashboardData.compliance.remaining}% Remaining</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bookings Table */}
            <div className="bookings-table">
              <div className="table-header">
                <div className="table-title-row">
                  <h3 className="table-title">Bookings</h3>
                  <div className="table-filter">
                    January 2026
                    <FaChevronDown style={{ width: '18px', height: '18px' }} />
                  </div>
                  <div className="table-menu">
                    <div className="table-menu-dot"></div>
                    <div className="table-menu-dot"></div>
                    <div className="table-menu-dot"></div>
                  </div>
                </div>
                <div className="table-divider"></div>
              </div>

              <div className="table-content">
                {/* Service Column */}
                <div className="table-column" style={{ width: '141px' }}>
                  <div className="table-column-header">Service</div>
                  <div className="table-column-items">
                    {dashboardData.bookings.map((booking, index) => (
                      <div key={index} className="table-cell">{booking.service_name}</div>
                    ))}
                  </div>
                </div>

                {/* Total Column */}
                <div className="table-column" style={{ width: '39px' }}>
                  <div className="table-column-header center">Total</div>
                  <div className="table-column-items">
                    {dashboardData.bookings.map((booking, index) => (
                      <div key={index} className="table-cell center">{booking.total}</div>
                    ))}
                  </div>
                </div>

                {/* Details Column */}
                <div className="table-column" style={{ width: '64px' }}>
                  <div className="table-column-header center">Details</div>
                <div className="table-column-items">
                  {dashboardData.bookings.map((_, index) => (
                    <div key={index} className="table-cell link">View All</div>
                  ))}
                </div>
                </div>

                {/* Status Column */}
                <div className="table-column" style={{ width: '88px' }}>
                  <div className="table-column-header center">Status</div>
                  <div className="table-column-items">
                    {dashboardData.bookings.map((booking, index) => (
                      <div key={index} className={`table-cell status ${booking.status.toLowerCase().replace(' ', '-')}`}>
                        {booking.status}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Add Column */}
                <div className="table-column" style={{ width: '86px' }}>
                  <div className="table-column-header center">Add</div>
                <div className="table-column-items">
                  {dashboardData.bookings.map((_, index) => (
                    <div key={index} className="table-cell add-icon">
                      <FaPlus />
                    </div>
                  ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Status Cards */}
            <div className="status-cards">
              {/* Upcoming */}
              <div className="status-card">
                <div className="status-card-header">
                  <div className="status-card-title-row">
                    <h3 className="card-title">Upcoming</h3>
                    <a href="#" className="view-more-link">View More</a>
                  </div>
                  <div className="status-card-divider"></div>
                </div>
                <div className="status-items">
                  {dashboardData.upcoming.slice(0, 3).map((item, index) => (
                    <React.Fragment key={item.id}>
                      <div className="status-item">
                        <div className="status-item-info">
                          <div className="status-avatar"></div>
                          <div className="status-text">
                            <div className="status-name">Test</div>
                            <div className="status-service">{item.service_name}</div>
                          </div>
                        </div>
                        <FaExternalLinkAlt className="status-icon" />
                      </div>
                      {index < 2 && <div className="status-divider"></div>}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* In Progress */}
              <div className="status-card">
                <div className="status-card-header">
                  <div className="status-card-title-row">
                    <h3 className="card-title">In progress</h3>
                    <a href="#" className="view-more-link">View More</a>
                  </div>
                  <div className="status-card-divider"></div>
                </div>
                <div className="status-items">
                  {dashboardData.inProgress.slice(0, 3).map((item, index) => (
                    <React.Fragment key={item.id}>
                      <div className="status-item">
                        <div className="status-item-info">
                          <div className="status-avatar"></div>
                          <div className="status-text">
                            <div className="status-name">Test</div>
                            <div className="status-service">{item.service_name}</div>
                          </div>
                        </div>
                        <FaExternalLinkAlt className="status-icon" />
                      </div>
                      {index < 2 && <div className="status-divider"></div>}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Completed */}
              <div className="status-card">
                <div className="status-card-header">
                  <div className="status-card-title-row">
                    <h3 className="card-title">Completed</h3>
                    <a href="#" className="view-more-link">View More</a>
                  </div>
                  <div className="status-card-divider"></div>
                </div>
                <div className="status-items">
                  {dashboardData.completed.slice(0, 2).map((item, index) => (
                    <React.Fragment key={item.id}>
                      <div className="status-item">
                        <div className="status-item-info">
                          <div className="status-avatar"></div>
                          <div className="status-text">
                            <div className="status-name">Test</div>
                            <div className="status-service">{item.service_name}</div>
                          </div>
                        </div>
                        <FaExternalLinkAlt className="status-icon" />
                      </div>
                      {index < 1 && <div className="status-divider"></div>}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
