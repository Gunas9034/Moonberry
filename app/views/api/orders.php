<?php
declare(strict_types=1);
require __DIR__ . '/common.php';
require __DIR__ . '/../../models/products.php';
require __DIR__ . '/../../models/orders.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, ['error' => 'Method not allowed.']);
}
if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) {
    respond(415, ['error' => 'Expected JSON.']);
}

try {
    $input = json_decode(file_get_contents('php://input'), true, 32, JSON_THROW_ON_ERROR);
    if (!is_array($input)) {
        respond(400, ['error' => 'Invalid order.']);
    }
    $fields = [];
    foreach (['name' => 150, 'email' => 254, 'phone' => 40, 'address' => 1000] as $key => $limit) {
        $value = $input[$key] ?? null;
        if (!is_string($value) || trim($value) === '' || strlen(trim($value)) > $limit) {
            respond(400, ['error' => 'Please provide a valid ' . $key . '.']);
        }
        $fields[$key] = trim($value);
    }
    if (!filter_var($fields['email'], FILTER_VALIDATE_EMAIL)) {
        respond(400, ['error' => 'Please provide a valid email address.']);
    }
    $items = $input['items'] ?? null;
    $prices = $input['prices'] ?? null;
    if (!is_array($items) || !is_array($prices) || count($items) === 0 || count($items) > 50) {
        respond(400, ['error' => 'Your bag must contain 1 to 50 different products.']);
    }
    foreach ($items as $key => $quantity) {
        if (!is_string($key) || !preg_match('/^[a-z0-9-]{1,80}(?::[1-9][0-9]{0,19})?$/', $key) || !is_int($quantity) || $quantity < 1 || $quantity > 100) {
            respond(400, ['error' => 'Invalid bag quantities.']);
        }
    }
    ksort($items);
    $db = db();
    $db->beginTransaction();
    $products = [];
    $subtotal = 0;
    foreach ($items as $key => $quantity) {
        [$id, $variantId] = array_pad(explode(':', $key, 2), 2, '0');
        $product = lock_order_product($db, $id);
        if (!$product || !$product['active']) {
            $db->rollBack();
            respond(409, ['error' => 'A product is unavailable or has insufficient stock. Please refresh your bag.']);
        }
        $product['variant_id'] = $variantId;
        $product['variant_name'] = '';
        if ($variantId !== '0') {
            $variant = lock_order_variant($db, $id, $variantId);
            if (!$variant || (int) $variant['stock'] < $quantity) {
                $db->rollBack();
                respond(409, ['error' => 'A product size is unavailable or has insufficient stock. Please refresh your bag.']);
            }
            $product['variant_name'] = $variant['name'];
        } elseif (has_product_variants($db, $id) || (int) $product['stock'] < $quantity) {
            $db->rollBack();
            respond(409, ['error' => 'Choose an available product size or refresh your bag.']);
        }
        $product['price_paise'] = discounted_price_paise((int) $product['price_paise'], (int) $product['discount_percent']);
        if (!isset($prices[$key]) || !is_int($prices[$key]) || $prices[$key] !== $product['price_paise']) {
            $db->rollBack();
            respond(409, ['error' => 'A product price changed. Please refresh the page before ordering.']);
        }
        $subtotal += (int) $product['price_paise'] * $quantity;
        if ($subtotal > 4294967295) {
            $db->rollBack();
            respond(400, ['error' => 'Order total is too large.']);
        }
        $products[] = [$product, $quantity];
    }
    $orderId = insert_order($db, $fields, $subtotal, $products);
    $db->commit();
    respond(201, ['orderId' => $orderId]);
} catch (JsonException $error) {
    respond(400, ['error' => 'Invalid JSON.']);
} catch (Throwable $error) {
    if (isset($db) && $db->inTransaction()) {
        $db->rollBack();
    }
    apiError($error);
}
