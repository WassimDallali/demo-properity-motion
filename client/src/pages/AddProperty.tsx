import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { propertyAPI } from '../services/api';
import { FaTag, FaBolt, FaChevronUp, FaChevronDown, FaChevronDown as FaChevronDownSelect, FaImage, FaCar, FaTree, FaHome } from 'react-icons/fa';
import { getErrorMessage } from '../types/errors';
import './AddProperty.css';

const AddProperty: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    property_name: '',
    address: '',
    city: '',
    country: '',
    post_code: '',
    property_reference: '',
    property_value: '',
    property_type: '',
    access_property: '',
    property_status: 'Sale' as 'Sale' | 'Let',
    dimension: '',
    bedrooms: '',
    bathrooms: '',
    floors: '',
    parking: false,
    garden: false,
    garage: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [showCustomValue, setShowCustomValue] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData({ ...formData, [name]: checked });
    } else {
      if (name === 'property_value' && value === 'Other') {
        setShowCustomValue(true);
        setFormData({ ...formData, [name]: '' });
      } else if (name === 'property_value' && value !== 'Other') {
        setShowCustomValue(false);
        setFormData({ ...formData, [name]: value });
      } else {
        setFormData({ ...formData, [name]: value });
      }
    }
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        setErrors({ ...errors, image: 'Invalid file type. Only JPEG, PNG, GIF, and WebP images are allowed.' });
        return;
      }
      // Validate file size (5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors({ ...errors, image: 'File size exceeds 5MB limit.' });
        return;
      }
      setSelectedImage(file);
      setErrors({ ...errors, image: '' });
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageClick = () => {
    document.getElementById('image-input')?.click();
  };

  const handleRemoveImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedImage(null);
    setImagePreview(null);
    const input = document.getElementById('image-input') as HTMLInputElement;
    if (input) {
      input.value = '';
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.property_name.trim()) {
      newErrors.property_name = 'Property name is required';
    }
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }
    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }
    if (!formData.country.trim()) {
      newErrors.country = 'Country is required';
    }
    if (!formData.post_code.trim()) {
      newErrors.post_code = 'Post code is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      // Create FormData for multipart/form-data
      const formDataToSend = new FormData();
      
      // Add all form fields
      formDataToSend.append('property_name', formData.property_name);
      formDataToSend.append('address', formData.address);
      formDataToSend.append('city', formData.city);
      formDataToSend.append('country', formData.country);
      formDataToSend.append('post_code', formData.post_code);
      if (formData.property_reference) {
        formDataToSend.append('property_reference', formData.property_reference);
      }
      if (formData.property_value) {
        formDataToSend.append('property_value', formData.property_value);
      }
      if (formData.property_type) {
        formDataToSend.append('property_type', formData.property_type);
      }
      if (formData.access_property) {
        formDataToSend.append('access_property', formData.access_property);
      }
      formDataToSend.append('property_status', formData.property_status);
      if (formData.dimension) {
        formDataToSend.append('dimension', formData.dimension);
      }
      if (formData.bedrooms) {
        formDataToSend.append('bedrooms', formData.bedrooms);
      }
      if (formData.bathrooms) {
        formDataToSend.append('bathrooms', formData.bathrooms);
      }
      if (formData.floors) {
        formDataToSend.append('floors', formData.floors);
      }
      formDataToSend.append('parking', formData.parking.toString());
      formDataToSend.append('garden', formData.garden.toString());
      formDataToSend.append('garage', formData.garage.toString());

      // Add image if selected
      if (selectedImage) {
        formDataToSend.append('image', selectedImage);
      }

      await propertyAPI.create(formDataToSend);
      navigate('/properties');
    } catch (error: unknown) {
      setErrors({ submit: getErrorMessage(error, 'Failed to create property') });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-property-container">
      <Sidebar />
      <div className="add-property-main">
        <Header />
        <div className="add-property-content">
          <div className="add-property-header" style={{ display: 'flex', flexDirection: 'column', width: '100%', padding: '0', gap: '8px', marginTop: '0', marginBottom: '0', visibility: 'visible', opacity: 1, zIndex: 10 }}>
            <h1 style={{ fontFamily: "'Work Sans'", fontWeight: 700, fontSize: '24px', lineHeight: '120%', color: '#151B38', margin: 0, padding: 0, display: 'block', visibility: 'visible', opacity: 1 }}>My Properties</h1>
            <p style={{ fontFamily: "'Work Sans'", fontWeight: 500, fontSize: '16px', lineHeight: '140%', color: '#404059', margin: 0, padding: 0, maxWidth: '554px', display: 'block', visibility: 'visible', opacity: 1 }}>Easily manage and track all your properties in one place.</p>
          </div>

          <div className="add-property-form-card">
            <h2>Add Property</h2>

            <form onSubmit={handleSubmit}>
              <div className="form-section">
                <div className="image-upload-section">
                  <input
                    type="file"
                    id="image-input"
                    accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
                    onChange={handleImageChange}
                    style={{ display: 'none' }}
                  />
                  <div 
                    className="image-upload-box" 
                    onClick={handleImageClick}
                    style={{ cursor: 'pointer' }}
                  >
                    {imagePreview ? (
                      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                        <img 
                          src={imagePreview} 
                          alt="Preview" 
                          style={{ 
                            width: '100%', 
                            height: '100%', 
                            objectFit: 'cover', 
                            borderRadius: '8px' 
                          }} 
                        />
                        <button
                          type="button"
                          onClick={handleRemoveImage}
                          style={{
                            position: 'absolute',
                            top: '4px',
                            right: '4px',
                            background: 'rgba(0, 0, 0, 0.6)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '50%',
                            width: '24px',
                            height: '24px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '14px'
                          }}
                        >
                          ×
                        </button>
                      </div>
                    ) : (
                      <>
                        <FaImage className="upload-icon" />
                        <p className="upload-text">Upload Image</p>
                      </>
                    )}
                  </div>
                  <p className="upload-hint">Recommended resolution is 640*640 with file size less than 5MB</p>
                  {errors.image && <span className="error-message" style={{ marginTop: '8px', display: 'block' }}>{errors.image}</span>}
                </div>
              </div>

              <div className="form-section">
                <label>Property Name</label>
                <input
                  type="text"
                  name="property_name"
                  placeholder="Enter property name"
                  value={formData.property_name}
                  onChange={handleChange}
                  className={errors.property_name ? 'error' : ''}
                />
                {errors.property_name && <span className="error-message">{errors.property_name}</span>}
              </div>

              <div className="form-section">
                <label>Address</label>
                <div className="form-row">
                  <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    value={formData.address}
                    onChange={handleChange}
                    className={errors.address ? 'error' : ''}
                  />
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleChange}
                    className={errors.city ? 'error' : ''}
                  />
                </div>
                <div className="form-row">
                  <div className="select-wrapper">
                    <input
                      type="text"
                      name="country"
                      placeholder="Country"
                      value={formData.country}
                      onChange={handleChange}
                      className={errors.country ? 'error' : ''}
                    />
                    <FaChevronDownSelect className="select-chevron" />
                  </div>
                  <div className="select-wrapper">
                    <input
                      type="text"
                      name="post_code"
                      placeholder="Post Code"
                      value={formData.post_code}
                      onChange={handleChange}
                      className={errors.post_code ? 'error' : ''}
                    />
                    <FaChevronDownSelect className="select-chevron" />
                  </div>
                </div>
              </div>

              <div className="form-section">
                <label>Details</label>
                <div className="form-row">
                <div className="select-wrapper">
                  <input
                    type="text"
                    name="property_reference"
                    placeholder="Property reference"
                    value={formData.property_reference}
                    onChange={handleChange}
                  />
                  </div>
                  <div className="select-wrapper">
                    {showCustomValue ? (
                      <input
                        type="text"
                        name="property_value"
                        placeholder="Property value"
                        value={formData.property_value}
                        onChange={handleChange}
                        onBlur={() => {
                          if (!formData.property_value) {
                            setShowCustomValue(false);
                          }
                        }}
                      />
                    ) : (
                      <select name="property_value" className="select-wrapper" value={formData.property_value} onChange={handleChange}>
                        <option value="">Property value</option>
                        <option value="50,000">£50,000</option>
                        <option value="100,000">£100,000</option>
                        <option value="150,000">£150,000</option>
                        <option value="200,000">£200,000</option>
                        <option value="250,000">£250,000</option>
                        <option value="300,000">£300,000</option>
                        <option value="400,000">£400,000</option>
                        <option value="500,000">£500,000</option>
                        <option value="750,000">£750,000</option>
                        <option value="1,000,000">£1,000,000</option>
                        <option value="Other">Other</option>
                      </select>
                    )}
                    <FaChevronDownSelect className="select-chevron" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="select-wrapper">
                    <select name="property_type" value={formData.property_type} onChange={handleChange}>
                      <option value="">Property Type</option>
                      <option value="House">House</option>
                      <option value="Apartment">Apartment</option>
                      <option value="Penthouse">Penthouse</option>
                      <option value="Studio">Studio</option>
                    </select>
                    <FaChevronDownSelect className="select-chevron" />
                  </div>
                  <div className="select-wrapper">
                    <select name="access_property" value={formData.access_property} onChange={handleChange}>
                      <option value="">Access property</option>
                      <option value="Main Entrance">Main Entrance</option>
                      <option value="Side Entrance">Side Entrance</option>
                      <option value="Concierge/Porter">Concierge/Porter</option>
                    </select>
                    <FaChevronDownSelect className="select-chevron" />
                  </div>
                </div>
              </div>

              <div className="form-section">
                <label>Property Status</label>
                <div className="status-toggle">
                  <button
                    type="button"
                    className={`status-btn ${formData.property_status === 'Sale' ? 'active' : ''}`}
                    onClick={() => setFormData({ ...formData, property_status: 'Sale' })}
                  >
                    <FaTag />
                    Sale
                  </button>
                  <button
                    type="button"
                    className={`status-btn ${formData.property_status === 'Let' ? 'active' : ''}`}
                    onClick={() => setFormData({ ...formData, property_status: 'Let' })}
                  >
                    <FaBolt />
                    Let
                  </button>
                </div>
              </div>

              <div className="form-section">
                <div className="form-row">
                  <div className="form-group">
                    <input
                      type="number"
                      name="dimension"
                      placeholder="Dimension"
                      value={formData.dimension}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <div className="number-input-wrapper">
                      <input
                        type="number"
                        name="bedrooms"
                        placeholder="No. bedrooms"
                        value={formData.bedrooms}
                        onChange={handleChange}
                        className="number-input"
                      />
                      <div className="number-controls">
                        <button type="button" className="number-btn" onClick={() => setFormData({ ...formData, bedrooms: String((parseInt(formData.bedrooms) || 0) + 1) })}>
                          <FaChevronUp />
                        </button>
                        <div className="number-divider"></div>
                        <button type="button" className="number-btn" onClick={() => setFormData({ ...formData, bedrooms: String(Math.max(0, (parseInt(formData.bedrooms) || 0) - 1)) })}>
                          <FaChevronDown />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="form-group">
                    <div className="number-input-wrapper">
                      <input
                        type="number"
                        name="bathrooms"
                        placeholder="No. bathrooms"
                        value={formData.bathrooms}
                        onChange={handleChange}
                        className="number-input"
                      />
                      <div className="number-controls">
                        <button type="button" className="number-btn" onClick={() => setFormData({ ...formData, bathrooms: String((parseInt(formData.bathrooms) || 0) + 1) })}>
                          <FaChevronUp />
                        </button>
                        <div className="number-divider"></div>
                        <button type="button" className="number-btn" onClick={() => setFormData({ ...formData, bathrooms: String(Math.max(0, (parseInt(formData.bathrooms) || 0) - 1)) })}>
                          <FaChevronDown />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="form-group">
                    <div className="number-input-wrapper">
                      <input
                        type="number"
                        name="floors"
                        placeholder="No. floors"
                        value={formData.floors}
                        onChange={handleChange}
                        className="number-input"
                      />
                      <div className="number-controls">
                        <button type="button" className="number-btn" onClick={() => setFormData({ ...formData, floors: String((parseInt(formData.floors) || 0) + 1) })}>
                          <FaChevronUp />
                        </button>
                        <div className="number-divider"></div>
                        <button type="button" className="number-btn" onClick={() => setFormData({ ...formData, floors: String(Math.max(0, (parseInt(formData.floors) || 0) - 1)) })}>
                          <FaChevronDown />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-section">
                <label>Property Features</label>
                <div className="features-toggle">
                  <button
                    type="button"
                    className={`feature-btn ${formData.parking ? 'active' : ''}`}
                    onClick={() => setFormData({ ...formData, parking: !formData.parking })}
                  >
                    <FaCar className="feature-icon" />
                    <span>Parking</span>
                  </button>
                  <button
                    type="button"
                    className={`feature-btn ${formData.garden ? 'active' : ''}`}
                    onClick={() => setFormData({ ...formData, garden: !formData.garden })}
                  >
                    <FaTree className="feature-icon" />
                    <span>Garden</span>
                  </button>
                  <button
                    type="button"
                    className={`feature-btn ${formData.garage ? 'active' : ''}`}
                    onClick={() => setFormData({ ...formData, garage: !formData.garage })}
                  >
                    <FaHome className="feature-icon" />
                    <span>Garage</span>
                  </button>
                </div>
              </div>

              {errors.submit && <div className="error-message submit-error">{errors.submit}</div>}

              <div className="submit-section">
                <button type="submit" className="submit-btn" disabled={loading}>
                  {loading ? 'Adding Property...' : 'Add Property'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProperty;

