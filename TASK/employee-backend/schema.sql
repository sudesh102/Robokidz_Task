-- Database creation
CREATE DATABASE IF NOT EXISTS employee_db;
USE employee_db;

-- Table structure for the 'employees' table
CREATE TABLE IF NOT EXISTS employees (
    id VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    mobile_number VARCHAR(255) NOT NULL,
    department VARCHAR(255) NOT NULL,
    salary DOUBLE NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uk_employee_email (email)
);
