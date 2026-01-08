import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { propertyAPI } from '../services/api';
import { Property } from '../types';
import './PropertyDetail.css';

const PropertyDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchProperty();
    }
  }, [id]);

  const fetchProperty = async () => {
    try {
      const data = await propertyAPI.getById(parseInt(id!));
      setProperty(data);
    } catch (error) {
      // Error is handled by showing loading state
      // In production, you might want to show an error message or redirect
      setProperty(null);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="property-detail-container">
        <Sidebar />
        <div className="property-detail-main">
          <Header />
          <div className="property-detail-content">Loading...</div>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="property-detail-container">
        <Sidebar />
        <div className="property-detail-main">
          <Header />
          <div className="property-detail-content">Property not found</div>
        </div>
      </div>
    );
  }

  return (
    <div className="property-detail-container">
      <Sidebar />
      <div className="property-detail-main">
        <Header />
        <div className="property-detail-content">
          {/* Header */}
          <div className="property-detail-header">
            <h1>My Properties</h1>
            <p>Easily manage and track all your properties in one place.</p>
          </div>

          {/* Main Content */}
          <div className="property-detail-main-content">
            <div className="property-detail-card">
              {/* Three Dot Menu */}
              <button className="more-options-btn">
                <div className="menu-dot"></div>
                <div className="menu-dot"></div>
                <div className="menu-dot"></div>
              </button>

              {/* Property Overview */}
              <div className="property-overview">
                <div className="property-image-info">
                  <div className="property-detail-image">
                    {property.image_url ? (
                      <img src={property.image_url} alt={property.property_name} />
                    ) : (
                      <div className="property-placeholder-large">🏠</div>
                    )}
                  </div>
                  <div className="property-info-section">
                    <div className="property-title-row">
                      <h2>{property.property_name}</h2>
                    </div>
                    <div className="property-info-text">
                      <p className="property-detail-address">
                        {property.address}, {property.city}, {property.country}
                      </p>
                      {property.property_reference && (
                        <div className="property-reference">
                          <span>Ref:</span>
                          <span>{property.property_reference}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Property Details */}
                <div className="property-details-section">
                  <div className="property-details-title">
                    <h3>Property Details</h3>
                  </div>
                  <div className="details-grid">
                    <div className="details-row">
                      <div className="detail-item">
                        <span className="detail-label">Property type:</span>
                        <span className="detail-value">{property.property_type || '-'}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Property value:</span>
                        <span className="detail-value">
                          {property.property_value ? `£ ${property.property_value}` : '-'}
                        </span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Property on:</span>
                        <span className="detail-value">{property.property_status}</span>
                      </div>
                    </div>
                    <div className="details-row">
                      <div className="detail-item">
                        <span className="detail-label">No. of bedrooms:</span>
                        <span className="detail-value">{property.bedrooms || '-'}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">No. of bathrooms:</span>
                        <span className="detail-value">{property.bathrooms || '-'}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">No. of floors:</span>
                        <span className="detail-value">{property.floors || '-'}</span>
                      </div>
                    </div>
                    <div className="details-row">
                      <div className="detail-item">
                        <span className="detail-label">Dimension:</span>
                        <span className="detail-value">
                          {property.dimension ? `${property.dimension} m²` : '-'}
                        </span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Rest of:</span>
                        <span className="detail-value">
                          {[
                            property.parking && 'Parking',
                            property.garden && 'Garden',
                            property.garage && 'Garage'
                          ]
                            .filter(Boolean)
                            .join(', ') || '-'}
                        </span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Access through:</span>
                        <span className="detail-value">{property.access_property || '-'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="property-divider"></div>

              {/* Progress Charts */}
              <div className="property-progress-charts">
                {/* Marketing */}
                <div className="progress-chart-card">
                  <h3>Marketing</h3>
                  <div className="donut-chart">
                    <svg width="150" height="150" viewBox="0 0 150 150">
                      <circle
                        cx="75"
                        cy="75"
                        r="60"
                        className="donut-chart-bg"
                      />
                      <circle
                        cx="75"
                        cy="75"
                        r="60"
                        className="donut-chart-fg"
                        style={{
                          strokeDashoffset: 377 - (377 * (property.marketing_percentage || 0) / 100)
                        }}
                      />
                      <text
                        x="75"
                        y="80"
                        textAnchor="middle"
                        fontSize="18"
                        fontWeight="700"
                        fill="#151B38"
                      >
                        {property.marketing_percentage || 0}%
                      </text>
                    </svg>
                  </div>
                  <div className="chart-legend">
                    <div className="legend-item">
                      <div className="legend-dot completed"></div>
                      <span>{property.marketing_percentage || 0}% Completed</span>
                    </div>
                    <div className="legend-item">
                      <div className="legend-dot remaining"></div>
                      <span>{100 - (property.marketing_percentage || 0)}% Remaining</span>
                    </div>
                  </div>
                </div>

                {/* Compliance */}
                <div className="progress-chart-card">
                  <h3>Compliance</h3>
                  <div className="donut-chart">
                    <svg width="150" height="150" viewBox="0 0 150 150">
                      <circle
                        cx="75"
                        cy="75"
                        r="60"
                        className="donut-chart-bg"
                      />
                      <circle
                        cx="75"
                        cy="75"
                        r="60"
                        className="donut-chart-fg"
                        style={{
                          strokeDashoffset: 377 - (377 * (property.compliance_percentage || 0) / 100)
                        }}
                      />
                      <text
                        x="75"
                        y="80"
                        textAnchor="middle"
                        fontSize="18"
                        fontWeight="700"
                        fill="#151B38"
                      >
                        {property.compliance_percentage || 0}%
                      </text>
                    </svg>
                  </div>
                  <div className="chart-legend">
                    <div className="legend-item">
                      <div className="legend-dot completed"></div>
                      <span>{property.compliance_percentage || 0}% Completed</span>
                    </div>
                    <div className="legend-item">
                      <div className="legend-dot remaining"></div>
                      <span>{100 - (property.compliance_percentage || 0)}% Remaining</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;
