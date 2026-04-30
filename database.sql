
-- DATABASE
CREATE DATABASE tongonapgan_db;
USE tongonapgan_db;

-- MEMBERS TABLE
CREATE TABLE members (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100),
    member_number VARCHAR(20) UNIQUE,
    province VARCHAR(100),
    district VARCHAR(100),
    date_joined TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- USERS / LOGIN TABLE
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    login_id VARCHAR(20) UNIQUE,
    password VARCHAR(100),
    role VARCHAR(20)
);

-- INSERT ADMIN LOGIN (33322 / hek0049611)
INSERT INTO users (login_id, password, role)
VALUES ('33322', 'hek0049611', 'admin');

-- IMAGE UPLOAD TABLE
CREATE TABLE uploads (
    id INT AUTO_INCREMENT PRIMARY KEY,
    file_name VARCHAR(255),
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);