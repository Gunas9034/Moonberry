-- Apply once after 002_product_details.sql, after taking a database backup.
CREATE TABLE product_field_options (
    field_name ENUM('category', 'tag', 'filter') NOT NULL,
    value_hash CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
    option_value TEXT NOT NULL,
    PRIMARY KEY (field_name, value_hash)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
