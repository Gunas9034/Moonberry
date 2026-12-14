-- Apply once after 001_product_discounts.sql, after taking a database backup.
ALTER TABLE products
    ADD COLUMN gallery_urls TEXT NULL,
    ADD COLUMN highlights TEXT NULL,
    ADD COLUMN specifications TEXT NULL,
    ADD COLUMN usage_details TEXT NULL,
    ADD COLUMN return_policy TEXT NULL,
    ADD COLUMN faq TEXT NULL;

CREATE TABLE product_variants (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    product_id VARCHAR(80) NOT NULL,
    name VARCHAR(80) NOT NULL,
    stock INT UNSIGNED NOT NULL DEFAULT 0,
    active TINYINT(1) NOT NULL DEFAULT 1,
    UNIQUE KEY product_variant_name (product_id, name),
    FOREIGN KEY (product_id) REFERENCES products (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

ALTER TABLE order_items
    ADD COLUMN variant_id BIGINT UNSIGNED NOT NULL DEFAULT 0 AFTER product_id,
    ADD COLUMN variant_name VARCHAR(80) NOT NULL DEFAULT '' AFTER variant_id,
    DROP PRIMARY KEY,
    ADD PRIMARY KEY (order_id, product_id, variant_id);

CREATE TABLE product_reviews (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    product_id VARCHAR(80) NOT NULL,
    reviewer_name VARCHAR(100) NOT NULL,
    rating TINYINT UNSIGNED NOT NULL,
    review_text TEXT NOT NULL,
    status ENUM('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending',
    address_hash CHAR(64) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX review_product_status (product_id, status),
    INDEX review_address_time (address_hash, created_at),
    FOREIGN KEY (product_id) REFERENCES products (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE delivery_rules (
    pincode CHAR(6) NOT NULL PRIMARY KEY,
    min_days TINYINT UNSIGNED NOT NULL,
    max_days TINYINT UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
