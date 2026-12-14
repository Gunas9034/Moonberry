<?php
declare(strict_types=1);

function catalog_products(PDO $db): array
{
    return $db->query('SELECT id, name, category, description, price_paise, discount_percent, tag, image, filters, stock, gallery_urls, highlights, specifications, usage_details, return_policy, faq FROM products WHERE active = 1 ORDER BY name')->fetchAll(PDO::FETCH_ASSOC);
}

function admin_products(PDO $db): array
{
    return $db->query('SELECT p.id, p.name, p.category, p.price_paise, p.discount_percent, p.stock, p.active, COUNT(v.id) AS variant_count, COALESCE(SUM(v.stock), 0) AS variant_stock FROM products p LEFT JOIN product_variants v ON v.product_id = p.id AND v.active = 1 GROUP BY p.id, p.name, p.category, p.price_paise, p.discount_percent, p.stock, p.active ORDER BY p.name')->fetchAll(PDO::FETCH_ASSOC);
}

function catalog_variants(PDO $db): array
{
    return $db->query('SELECT product_id, id, name, stock FROM product_variants WHERE active = 1 ORDER BY id')->fetchAll(PDO::FETCH_GROUP | PDO::FETCH_ASSOC);
}

function product_variants(PDO $db, string $id, bool $lock = false): array
{
    $query = $db->prepare('SELECT id, name, stock, active FROM product_variants WHERE product_id = ? ORDER BY id' . ($lock ? ' FOR UPDATE' : ''));
    $query->execute([$id]);
    return array_map(static fn(array $variant): array => [
        'id' => (string) $variant['id'], 'name' => $variant['name'], 'stock' => (int) $variant['stock'], 'active' => (int) $variant['active']
    ], $query->fetchAll(PDO::FETCH_ASSOC));
}

function save_variants(PDO $db, string $id, array $variants): void
{
    $db->prepare('UPDATE product_variants SET active = 0 WHERE product_id = ?')->execute([$id]);
    $query = $db->prepare('INSERT INTO product_variants (product_id, name, stock, active) VALUES (?, ?, ?, 1) ON DUPLICATE KEY UPDATE name = VALUES(name), stock = VALUES(stock), active = 1');
    foreach ($variants as $variant) {
        $query->execute([$id, $variant['name'], $variant['stock']]);
    }
    $active = array_filter(product_variants($db, $id, true), static fn(array $variant): bool => (bool) $variant['active']);
    if (count($active) !== count($variants)) {
        throw new RuntimeException('Each size must have a distinct name.');
    }
}

function discounted_price_paise(int $price, int $discount): int
{
    return intdiv($price * (100 - $discount) + 50, 100);
}

function product_count(PDO $db): int
{
    return (int) $db->query('SELECT COUNT(*) FROM products')->fetchColumn();
}

function product_field_options(PDO $db): array
{
    $options = ['category' => [], 'tag' => [], 'filter' => []];
    foreach ($db->query('SELECT field_name, option_value FROM product_field_options')->fetchAll(PDO::FETCH_ASSOC) as $row) {
        $options[$row['field_name']][$row['option_value']] = $row['option_value'];
    }
    foreach ($db->query('SELECT DISTINCT category, tag, filters FROM products')->fetchAll(PDO::FETCH_ASSOC) as $product) {
        foreach (['category' => [$product['category']], 'tag' => [$product['tag']], 'filter' => explode(',', $product['filters'])] as $field => $values) {
            foreach ($values as $value) {
                if ($value !== '') $options[$field][$value] = $value;
            }
        }
    }
    foreach ($options as &$values) {
        $values = array_values($values);
        natcasesort($values);
    }
    unset($values);
    return $options;
}

function save_product_field_options(PDO $db, string $category, string $tag, string $filters): void
{
    $query = $db->prepare('INSERT INTO product_field_options (field_name, value_hash, option_value) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE option_value = VALUES(option_value)');
    foreach (['category' => [$category], 'tag' => [$tag], 'filter' => explode(',', $filters)] as $field => $values) {
        foreach (array_unique($values) as $value) {
            if ($value !== '') $query->execute([$field, hash('sha256', $value), $value]);
        }
    }
}

function find_product(PDO $db, string $id): ?array
{
    $query = $db->prepare('SELECT * FROM products WHERE id = ?');
    $query->execute([$id]);
    return $query->fetch(PDO::FETCH_ASSOC) ?: null;
}

function lock_product_stock(PDO $db, string $id)
{
    $query = $db->prepare('SELECT stock FROM products WHERE id = ? FOR UPDATE');
    $query->execute([$id]);
    return $query->fetchColumn();
}

function save_product(PDO $db, array $values): void
{
    $query = $db->prepare('INSERT INTO products (id, name, category, description, price_paise, discount_percent, tag, image, filters, stock, active, gallery_urls, highlights, specifications, usage_details, return_policy, faq) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE name=VALUES(name), category=VALUES(category), description=VALUES(description), price_paise=VALUES(price_paise), discount_percent=VALUES(discount_percent), tag=VALUES(tag), image=VALUES(image), filters=VALUES(filters), stock=VALUES(stock), active=VALUES(active), gallery_urls=VALUES(gallery_urls), highlights=VALUES(highlights), specifications=VALUES(specifications), usage_details=VALUES(usage_details), return_policy=VALUES(return_policy), faq=VALUES(faq)');
    $query->execute($values);
}
