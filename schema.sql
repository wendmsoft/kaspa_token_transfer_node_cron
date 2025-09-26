-- Create database if it does not exist
CREATE DATABASE IF NOT EXISTS `abimakasp` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `abimakasp`;

-- Payouts table stores pending/sent/failed transfers
CREATE TABLE IF NOT EXISTS `payouts` (
  `id` BIGINT PRIMARY KEY AUTO_INCREMENT,
  `destination_address` VARCHAR(128) NOT NULL,
  `amount_kas` DECIMAL(18,8) NOT NULL,
  `status` ENUM('pending','sent','failed') NOT NULL DEFAULT 'pending',
  `tx_id` VARCHAR(128) NULL,
  `fail_reason` VARCHAR(255) NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_payouts_status_id` (`status`, `id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
