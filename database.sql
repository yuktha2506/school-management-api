CREATE DATABASE IF NOT EXISTS school_management;

USE school_management;

CREATE TABLE IF NOT EXISTS schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  address VARCHAR(500) NOT NULL,
  latitude FLOAT NOT NULL,
  longitude FLOAT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_school_coordinates (latitude, longitude)
);

INSERT INTO schools (name, address, latitude, longitude)
VALUES
  ('ABC Public School', 'Chennai', 13.0827, 80.2707),
  ('Sunrise Matriculation School', 'T Nagar, Chennai', 13.0418, 80.2341),
  ('Green Valley International School', 'Velachery, Chennai', 12.9784, 80.2209);
