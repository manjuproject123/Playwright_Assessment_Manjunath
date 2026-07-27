-- sample_data.sql
-- Seed data for Playwright Assessment Framework

-- Connect to the target database
\c playwright_assessment;

-- Clear any existing data
TRUNCATE TABLE users RESTART IDENTITY CASCADE;
TRUNCATE TABLE employees RESTART IDENTITY CASCADE;
TRUNCATE TABLE products RESTART IDENTITY CASCADE;
TRUNCATE TABLE execution_history RESTART IDENTITY CASCADE;

-- Insert user login data (tomsmith/SuperSecretPassword! for herokuapp login)
INSERT INTO users (username, password) VALUES 
('tomsmith', 'SuperSecretPassword!');

-- Insert employee records with current and permanent address details
INSERT INTO employees (first_name, last_name, email, age, salary, department, current_address, permanent_address) VALUES 
('John', 'Doe', 'john.doe@example.com', 30, 75000.00, 'IT', '123 Tech Lane, Silicon Valley', '456 Home Street, New York'),
('Jane', 'Smith', 'jane.smith@example.com', 28, 85000.00, 'HR', '789 Office Way, San Francisco', '789 Office Way, San Francisco'),
('Bob', 'Johnson', 'bob.johnson@example.com', 35, 95000.00, 'Finance', '101 Money Road, Boston', '101 Money Road, Boston');

-- Insert product verification data
INSERT INTO products (name, price, availability) VALUES 
('T-Shirt', 400.00, 'In Stock'),
('Sleeveless Dress', 1000.00, 'In Stock');
