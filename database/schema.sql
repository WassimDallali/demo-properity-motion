-- Create database
CREATE DATABASE IF NOT EXISTS property_motion;
USE property_motion;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  business_name VARCHAR(255) NOT NULL,
  office_address VARCHAR(255) NOT NULL,
  post_code VARCHAR(50) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Refresh tokens table
CREATE TABLE IF NOT EXISTS refresh_tokens (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  token VARCHAR(500) NOT NULL UNIQUE,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_token (token),
  INDEX idx_user_id (user_id),
  INDEX idx_expires_at (expires_at)
);

-- Properties table
CREATE TABLE IF NOT EXISTS properties (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  property_name VARCHAR(255) NOT NULL,
  address VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  country VARCHAR(100) NOT NULL,
  post_code VARCHAR(50) NOT NULL,
  property_reference VARCHAR(100),
  property_value DECIMAL(15, 2),
  property_type VARCHAR(50),
  access_property VARCHAR(100),
  property_status ENUM('Sale', 'Let') DEFAULT 'Sale',
  dimension DECIMAL(10, 2),
  bedrooms INT,
  bathrooms INT,
  floors INT,
  parking BOOLEAN DEFAULT FALSE,
  garden BOOLEAN DEFAULT FALSE,
  garage BOOLEAN DEFAULT FALSE,
  marketing_percentage INT DEFAULT 0,
  compliance_percentage INT DEFAULT 0,
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Insert mock user (password: password123 - hashed with bcrypt)
-- This is a bcrypt hash for "password123" with 10 rounds
INSERT INTO users (business_name, office_address, post_code, email, password) VALUES
('Demo Property Agency', '123 Business Street', 'SW1A 1AA', 'demo@property.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy');

-- Insert mock properties
INSERT INTO properties (user_id, property_name, address, city, country, post_code, property_reference, property_value, property_type, access_property, property_status, dimension, bedrooms, bathrooms, floors, parking, garden, garage, marketing_percentage, compliance_percentage) VALUES
(1, 'Test', '19 College Parade Salusbury Road', 'London', 'UK', 'NW6 3RP', '12', 800.00, 'Penthouse', 'Concierge/Porter', 'Let', 100.00, 2, 1, 1, FALSE, TRUE, FALSE, 20, 20),
(1, 'Test', '19 College Parade Salusbury Road', 'London', 'UK', 'NW6 3RP', '13', 1200.00, 'Apartment', 'Main Entrance', 'Sale', 100.00, 4, 2, 2, TRUE, TRUE, TRUE, 0, 0),
(1, 'Test', '19 College Parade Salusbury Road', 'London', 'UK', 'NW6 3RP', '14', 1500.00, 'House', 'Side Entrance', 'Sale', 100.00, 4, 2, 2, TRUE, FALSE, TRUE, 0, 0);

