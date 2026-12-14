<?php
declare(strict_types=1);
require __DIR__ . '/_bootstrap.php';
require_admin();

$error = '';
$rows = [];
try {
    $products = admin_products(db());
    foreach ($products as $product) {
        $rows[] = [
            'id' => $product['id'],
            'name' => $product['name'],
            'category' => $product['category'],
            'price' => (int) $product['price_paise'] / 100,
            'discount' => (int) $product['discount_percent'],
            'salePrice' => discounted_price_paise((int) $product['price_paise'], (int) $product['discount_percent']) / 100,
            'stock' => (int) ($product['variant_count'] ? $product['variant_stock'] : $product['stock']),
            'visible' => $product['active'] ? 'Yes' : 'No',
            'editUrl' => admin_url('add-product.php') . '?edit=' . rawurlencode($product['id']),
        ];
    }
} catch (Throwable $exception) {
    $error = error_message($exception);
}

require __DIR__ . '/../../templates/admin/products.php';
