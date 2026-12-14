<?php
declare(strict_types=1);
require __DIR__ . '/common.php';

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
    foreach ($items as $id => $quantity) {
        if (!is_string($id) || !preg_match('/^[a-z0-9-]{1,80}$/', $id) || !is_int($quantity) || $quantity < 1 || $quantity > 100) {
            respond(400, ['error' => 'Invalid bag quantities.']);
        }
    }
    ksort($items);
    $db = db();
    $db->beginTransaction();
    $get = $db->prepare('SELECT id, name, price_paise, stock, active FROM products WHERE id = ? FOR UPDATE');
    $products = [];
    $subtotal = 0;
    foreach ($items as $id => $quantity) {
        $get->execute([$id]);
        $product = $get->fetch(PDO::FETCH_ASSOC);
        if (!$product || !$product['active'] || (int) $product['stock'] < $quantity) {
            $db->rollBack();
            respond(409, ['error' => 'A product is unavailable or has insufficient stock. Please refresh your bag.']);
        }
        if (!isset($prices[$id]) || !is_int($prices[$id]) || $prices[$id] !== (int) $product['price_paise']) {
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
    $create = $db->prepare('INSERT INTO orders (customer_name, email, phone, address, subtotal_paise) VALUES (?, ?, ?, ?, ?)');
    $create->execute([$fields['name'], $fields['email'], $fields['phone'], $fields['address'], $subtotal]);
    $orderId = $db->lastInsertId();
    $insert = $db->prepare('INSERT INTO order_items (order_id, product_id, product_name, price_paise, quantity) VALUES (?, ?, ?, ?, ?)');
    $decrement = $db->prepare('UPDATE products SET stock = stock - ? WHERE id = ?');
    foreach ($products as [$product, $quantity]) {
        $insert->execute([$orderId, $product['id'], $product['name'], $product['price_paise'], $quantity]);
        $decrement->execute([$quantity, $product['id']]);
    }
    $db->commit();
    export_sql();
    respond(201, ['orderId' => $orderId]);
} catch (JsonException $error) {
    respond(400, ['error' => 'Invalid JSON.']);
} catch (Throwable $error) {
    if (isset($db) && $db->inTransaction()) {
        $db->rollBack();
    }
    apiError($error);
}
