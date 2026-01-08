import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { propertyAPI } from '../services/api';
import { Property } from '../types';
import { FaTh, FaList, FaBed, FaBath, FaExpand } from 'react-icons/fa';
import './Properties.css';

const Properties: React.FC = () => {
  const navigate = useNavigate();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'cards' | 'list'>('list');

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const data = await propertyAPI.getAll();
      setProperties(data);
    } catch (error) {
      // Error is silently handled - user will see empty list
      // In production, you might want to show a toast notification
      setProperties([]);
    } finally {
      setLoading(false);
    }
  };

  const handlePropertyClick = (id: number) => {
    navigate(`/properties/${id}`);
  };

  if (loading) {
    return (
      <div className="properties-container">
        <Sidebar />
        <div className="properties-main">
          <Header />
          <div className="properties-content">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="properties-container">
      <Sidebar />
      <div className="properties-main">
        <Header />
        <div className="properties-content">
          <div className="properties-header">
              <h1>My Properties</h1>
              <p>Easily manage and track all your properties in one place.</p>
          </div>

          <div className="new-property-card">
            <div>
              <h3>New property</h3>
              <p>You can add your property listings</p>
            </div>
            <Link to="/properties/add" className="add-property-btn">
              <span>+</span>
              Add New Property
            </Link>
          </div>

          <div className="properties-listing">
            <div className="listing-header">
              <h2>Properties listing</h2>
              <div className="view-toggle">
                <button
                  className={`toggle-btn ${viewMode === 'cards' ? 'active' : ''}`}
                  onClick={() => setViewMode('cards')}
                >
                  <FaTh />
                  Cards
                </button>
                <button
                  className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => setViewMode('list')}
                >
                  <FaList />
                  List
                </button>
              </div>
            </div>

            {viewMode === 'list' ? (
              <table className="properties-table">
                <thead>
                  <tr>
                    <th>Property Name</th>
                    <th>Address</th>
                    <th>No. beds</th>
                    <th>No. baths</th>
                    <th>Dimension</th>
                    <th>Marketing</th>
                    <th>Compliance</th>
                  </tr>
                </thead>
                <tbody>
                    {properties.map((property) => (
                    <tr key={property.id} onClick={() => handlePropertyClick(property.id)}>
                      <td>{property.property_name}</td>
                      <td>{property.address}</td>
                      <td>{property.bedrooms || '-'}</td>
                      <td>{property.bathrooms || '-'}</td>
                      <td>{property.dimension ? `${property.dimension} m²` : '-'}</td>
                      <td>
                          <span className="percentage-badge">{property.marketing_percentage}%</span>
                      </td>
                      <td>
                          <span className="percentage-badge">{property.compliance_percentage}%</span>
                      </td>
                    </tr>
                    ))}
                </tbody>
              </table>
            ) : (
              <div className="properties-cards">
                {properties.map((property) => (
                  <div
                    key={property.id}
                    className="property-card"
                    onClick={() => handlePropertyClick(property.id)}
                  >
                    <div className="property-image-wrapper">
                      <div className="property-image-bg"></div>
                    <div className="property-image">
                      {property.image_url ? (
                        <img src={property.image_url} alt={property.property_name} />
                      ) : (
                        <div className="property-placeholder">🏠</div>
                      )}
                      </div>
                    </div>
                    <div className="property-info">
                      <div className="property-title-section">
                      <h3>{property.property_name}</h3>
                      <p className="property-address">{property.address}</p>
                      </div>
                      <div className="property-facilities">
                        <div className="facility-item">
                          <FaBed className="facility-icon" />
                          <span>{property.bedrooms || 0} Beds</span>
                        </div>
                        <div className="facility-item">
                          <FaBath className="facility-icon" />
                          <span>{property.bathrooms || 0} Bathrooms</span>
                        </div>
                        <div className="facility-item">
                          <FaExpand className="facility-icon" />
                          <span>{property.dimension || 0} m²</span>
                        </div>
                      </div>
                      <div className="property-divider"></div>
                      <div className="property-progress">
                        <div className="progress-item">
                          <span className="progress-label">Marketing</span>
                          <div className="progress-badge">
                            <span>{property.marketing_percentage || 0}%</span>
                          </div>
                        </div>
                        <div className="progress-item">
                          <span className="progress-label">Compliance</span>
                          <div className="progress-badge">
                            <span>{property.compliance_percentage || 0}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Properties;

