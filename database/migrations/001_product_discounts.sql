-- Apply once to an existing Moon Berry database, after taking a backup.
ALTER TABLE products ADD COLUMN discount_percent TINYINT UNSIGNED NOT NULL DEFAULT 0 AFTER price_paise;
