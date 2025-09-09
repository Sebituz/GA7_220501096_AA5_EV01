-- Crea base de datos y tabla para usuarios
CREATE DATABASE IF NOT EXISTS login_api_db DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE login_api_db;

-- Tabla de usuarios minimalista
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
