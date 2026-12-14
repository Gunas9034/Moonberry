<?php
declare(strict_types=1);
require __DIR__ . '/common.php';

try {
    $rows = db()->query('SELECT id, name, category, description, price_paise, tag, image, filters, stock FROM products WHERE active = 1 ORDER BY name')->fetchAll(PDO::FETCH_ASSOC);
    $products = array_map(static function (array $row): array {
        return [
            'id' => $row['id'], 'name' => $row['name'], 'category' => $row['category'],
            'description' => $row['description'], 'price' => (int) $row['price_paise'] / 100,
            'tag' => $row['tag'], 'image' => $row['image'],
            'filters' => array_values(array_filter(explode(',', $row['filters']))),
            'stock' => (int) $row['stock']
        ];
    }, $rows);
    respond(200, ['products' => $products]);
} catch (Throwable $error) {
    apiError($error);
}
