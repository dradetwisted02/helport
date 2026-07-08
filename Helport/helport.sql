-- Helport Database Initialization Script
-- Import this file in MySQL Workbench to set up the Helport database and the default user.

CREATE DATABASE IF NOT EXISTS `Helport`;
USE `Helport`;

-- Users Table
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(50) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(20) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert default admin user:
-- Username: yourusername
-- Password: yourpassword (hashed using Bcrypt)
-- Phone: 00000000000
-- Email: yourusername@domain.com
INSERT INTO `users` (`username`, `password`, `phone`, `email`)
VALUES (
  'yourusername',
  '$2y$10$vSyvK1mY6n0kI2X85/l4fOq9M6c1V5h5aM8sE3vO5h6d0K6O5yVw.',
  '00000000000',
  'yourusername@domain.com'
)
ON DUPLICATE KEY UPDATE `username`=`username`;
