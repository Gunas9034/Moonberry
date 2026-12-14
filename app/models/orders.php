<?php
declare(strict_types=1);

function lock_order_product(PDO $db, string $id)
{
    $query = $db->prepare('SELECT id, name, price_paise, discount_percent, stock, active FROM products WHERE id = ? FOR UPDATE');
    $query->execute([$id]);
    return $query->fetch(PDO::FETCH_ASSOC);
}

function lock_order_variant(PDO $db, string $productId, string $variantId)
{
    $query = $db->prepare('SELECT id, name, stock FROM product_variants WHERE product_id = ? AND id = ? AND active = 1 FOR UPDATE');
    $query->execute([$productId, $variantId]);
    return $query->fetch(PDO::FETCH_ASSOC);
}

function has_product_variants(PDO $db, string $productId): bool
{
    $query = $db->prepare('SELECT EXISTS(SELECT 1 FROM product_variants WHERE product_id = ? AND active = 1)');
    $query->execute([$productId]);
    return (bool) $query->fetchColumn();
}

function insert_order(PDO $db, array $fields, int $subtotal, array $products): string
{
    $create = $db->prepare('INSERT INTO orders (customer_name, email, phone, address, subtotal_paise) VALUES (?, ?, ?, ?, ?)');
    $create->execute([$fields['name'], $fields['email'], $fields['phone'], $fields['address'], $subtotal]);
    $orderId = $db->lastInsertId();
    $insert = $db->prepare('INSERT INTO order_items (order_id, product_id, variant_id, variant_name, product_name, price_paise, quantity) VALUES (?, ?, ?, ?, ?, ?, ?)');
    $decrement = $db->prepare('UPDATE products SET stock = stock - ? WHERE id = ?');
    $decrementVariant = $db->prepare('UPDATE product_variants SET stock = stock - ? WHERE id = ? AND product_id = ?');
    foreach ($products as [$product, $quantity]) {
        $insert->execute([$orderId, $product['id'], $product['variant_id'], $product['variant_name'], $product['name'], $product['price_paise'], $quantity]);
        if ($product['variant_id'] === '0') {
            $decrement->execute([$quantity, $product['id']]);
        } else {
            $decrementVariant->execute([$quantity, $product['variant_id'], $product['id']]);
        }
    }
    return $orderId;
}

function lock_order_status(PDO $db, int $id)
{
    $query = $db->prepare('SELECT status FROM orders WHERE id = ? FOR UPDATE');
    $query->execute([$id]);
    return $query->fetchColumn();
}

function restore_order_stock(PDO $db, int $id): void
{
    $db->prepare('UPDATE products p JOIN order_items i ON i.product_id = p.id SET p.stock = p.stock + i.quantity WHERE i.order_id = ? AND i.variant_id = 0')->execute([$id]);
    $db->prepare('UPDATE product_variants v JOIN order_items i ON i.variant_id = v.id AND i.product_id = v.product_id SET v.stock = v.stock + i.quantity WHERE i.order_id = ? AND i.variant_id <> 0')->execute([$id]);
}

function set_order_status(PDO $db, int $id, string $status): void
{
    $db->prepare('UPDATE orders SET status = ? WHERE id = ?')->execute([$status, $id]);
}

function recent_orders(PDO $db): array
{
    return $db->query('SELECT * FROM orders ORDER BY id DESC LIMIT 200')->fetchAll(PDO::FETCH_ASSOC);
}

function recent_order_items(PDO $db): array
{
    return $db->query('SELECT i.order_id, i.product_name, i.variant_name, i.quantity, i.price_paise FROM order_items i JOIN (SELECT id FROM orders ORDER BY id DESC LIMIT 200) recent ON recent.id = i.order_id ORDER BY i.order_id DESC')->fetchAll(PDO::FETCH_GROUP | PDO::FETCH_ASSOC);
}

function order_summary(PDO $db): array
{
    return $db->query("SELECT COUNT(*) AS orders, COALESCE(SUM(subtotal_paise), 0) AS value FROM orders WHERE status != 'cancelled'")->fetch(PDO::FETCH_ASSOC);
}
