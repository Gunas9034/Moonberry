<?php
declare(strict_types=1);
require __DIR__ . '/common.php';
require __DIR__ . '/../../models/products.php';

try {
    $rows = catalog_products(db());
    $variants = catalog_variants(db());
    $products = array_map(static function (array $row) use ($variants): array {
        $sizes = array_map(static fn(array $variant): array => [
            'id' => (string) $variant['id'], 'name' => $variant['name'], 'stock' => (int) $variant['stock']
        ], $variants[$row['id']] ?? []);
        return [
            'id' => $row['id'], 'name' => $row['name'], 'category' => $row['category'],
            'description' => $row['description'],
            'price' => discounted_price_paise((int) $row['price_paise'], (int) $row['discount_percent']) / 100,
            'originalPrice' => (int) $row['price_paise'] / 100,
            'discountPercent' => (int) $row['discount_percent'],
            'tag' => $row['tag'], 'image' => $row['image'],
            'filters' => array_values(array_filter(explode(',', $row['filters']))),
            'stock' => $sizes ? array_sum(array_column($sizes, 'stock')) : (int) $row['stock'],
            'variants' => $sizes,
            'gallery' => array_values(array_filter(array_map('trim', preg_split('/\R/', $row['gallery_urls'] ?? '')))),
            'highlights' => $row['highlights'] ?? '',
            'specifications' => $row['specifications'] ?? '',
            'usageDetails' => $row['usage_details'] ?? '',
            'returnPolicy' => $row['return_policy'] ?? '',
            'faq' => $row['faq'] ?? ''
        ];
    }, $rows);
    respond(200, ['products' => $products]);
} catch (Throwable $error) {
    apiError($error);
}
