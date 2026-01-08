import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { getErrorMessage } from '../types/errors';
import './SignUp.css';
import signUpIllustration from '../assets/images/sign-up-illustration.png';
import logo from '../assets/images/Logo.png';

const SignUp: React.FC = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    business_name: '',
    office_address: '',
    post_code: '',
    email: '',
    password: '',
    confirm_password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.business_name.trim()) {
      newErrors.business_name = 'Business name is required';
    }
    if (!formData.office_address.trim()) {
      newErrors.office_address = 'Office address is required';
    }
    if (!formData.post_code.trim()) {
      newErrors.post_code = 'Post code is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (formData.password !== formData.confirm_password) {
      newErrors.confirm_password = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await register({
        business_name: formData.business_name,
        office_address: formData.office_address,
        post_code: formData.post_code,
        email: formData.email,
        password: formData.password,
      });
      navigate('/dashboard');
    } catch (error: unknown) {
      setErrors({ submit: getErrorMessage(error, 'Registration failed') });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      {/* Left Section */}
      <div className="auth-left">
        <div className="auth-logo">
          <img src={logo} alt="PROPERTYMOTION" className="logo-img" />
        </div>
        
        <div>
          <div className="auth-welcome">
            <h1 className="auth-title">Get Started!</h1>
            <p className="auth-subtitle">Create an account to continue.</p>
          </div>
          
          <div className="auth-illustration">
            <img src={signUpIllustration} alt="Sign Up Illustration" />
          </div>
          
          <p className="auth-caption">
            Capture every detail with premium photos, videos, and 3D visuals.
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="auth-right">
        <div className="auth-tabs">
          <Link to="/signup" className="auth-tab active">
            Sign up
          </Link>
          <Link to="/signin" className="auth-tab">
            Sign in
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-data">
            <div className="form-group">
              <label>Business Name</label>
              <input
                type="text"
                name="business_name"
                placeholder="Enter Business Name"
                value={formData.business_name}
                onChange={handleChange}
                className={errors.business_name ? 'error' : ''}
              />
              {errors.business_name && (
                <span className="error-message">{errors.business_name}</span>
              )}
            </div>

            <div className="form-group">
              <label>Office Adress</label>
              <input
                type="text"
                name="office_address"
                placeholder="Enter Office Address"
                value={formData.office_address}
                onChange={handleChange}
                className={errors.office_address ? 'error' : ''}
              />
              {errors.office_address && (
                <span className="error-message">{errors.office_address}</span>
              )}
            </div>

            <div className="form-group">
              <label>Post Code</label>
              <input
                type="text"
                name="post_code"
                placeholder="Enter Post Code"
                value={formData.post_code}
                onChange={handleChange}
                className={errors.post_code ? 'error' : ''}
              />
              {errors.post_code && <span className="error-message">{errors.post_code}</span>}
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter Email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="password-input">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  className={errors.password ? 'error' : ''}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="password-toggle"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            <div className="form-group">
              <label>Confirm Password</label>
              <div className="password-input">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirm_password"
                  placeholder="Password"
                  value={formData.confirm_password}
                  onChange={handleChange}
                  className={errors.confirm_password ? 'error' : ''}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="password-toggle"
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.confirm_password && (
                <span className="error-message">{errors.confirm_password}</span>
              )}
            </div>
          </div>

          {errors.submit && <div className="error-message submit-error">{errors.submit}</div>}

          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? 'Signing up...' : 'Sign up'}
          </button>

          <p className="auth-disclaimer">
            By signing up to create an account I accept Company's{' '}
            <a href="#">Terms of use</a> & <a href="#">Privacy Policy</a>.
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
