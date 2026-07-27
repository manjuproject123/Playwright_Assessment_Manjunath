-- database.sql
-- Set up database and table structures for Playwright Assessment Framework

-- Force disconnect all active connections to the database to allow recreating it
SELECT pg_terminate_backend(pg_stat_activity.pid)
FROM pg_stat_activity
WHERE pg_stat_activity.datname = 'playwright_assessment'
  AND pid <> pg_backend_pid();

DROP DATABASE IF EXISTS playwright_assessment;
CREATE DATABASE playwright_assessment;

-- Connect to the newly created database
\c playwright_assessment;

-- Table for user login credentials
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(100) NOT NULL
);

-- Table for employees (TextBox and WebTable CRUD tests)
CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    age INT NOT NULL,
    salary NUMERIC(12, 2) NOT NULL,
    department VARCHAR(100) NOT NULL,
    current_address VARCHAR(255),
    permanent_address VARCHAR(255)
);

-- Table for products metadata (Question 3 - Product Search validation)
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    availability VARCHAR(100) NOT NULL
);

-- Table to store Playwright test execution runs and history
CREATE TABLE execution_history (
    id SERIAL PRIMARY KEY,
    test_name VARCHAR(255) NOT NULL,
    status VARCHAR(50) NOT NULL,
    execution_time INT NOT NULL, -- Execution duration in milliseconds
    browser VARCHAR(100) NOT NULL,
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
