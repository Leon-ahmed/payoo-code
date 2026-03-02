-- Create database
CREATE DATABASE IF NOT EXISTS payoo_db;
USE payoo_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  mobile_number VARCHAR(20) UNIQUE NOT NULL,
  pin VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  balance DECIMAL(10, 2) DEFAULT 0.00,
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Transactions table
CREATE TABLE IF NOT EXISTS transactions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  transaction_type ENUM('add_money', 'cashout', 'transfer') NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  description VARCHAR(255),
  status ENUM('completed', 'pending', 'failed') DEFAULT 'completed',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Add Money History table
CREATE TABLE IF NOT EXISTS add_money (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  agent_id INT,
  commission DECIMAL(10, 2),
  status ENUM('completed', 'pending', 'failed') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Cashout History table
CREATE TABLE IF NOT EXISTS cashout (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  agent_id INT,
  commission DECIMAL(10, 2),
  status ENUM('completed', 'pending', 'failed') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Agents table (ATM machines)
CREATE TABLE IF NOT EXISTS agents (
  id INT PRIMARY KEY AUTO_INCREMENT,
  agent_name VARCHAR(255) NOT NULL,
  mobile_number VARCHAR(20) UNIQUE NOT NULL,
  location VARCHAR(255),
  balance DECIMAL(10, 2) DEFAULT 0.00,
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_user_mobile ON users(mobile_number);
CREATE INDEX idx_transaction_user ON transactions(user_id);
CREATE INDEX idx_addmoney_user ON add_money(user_id);
CREATE INDEX idx_cashout_user ON cashout(user_id);
