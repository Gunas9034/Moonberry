<?php
declare(strict_types=1);
require __DIR__ . '/_bootstrap.php';
require_admin();

$statuses = ['pending', 'processing', 'completed', 'cancelled'];
$error = '';
try {
    $db = db();
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        verify_csrf();
        $id = filter_var($_POST['order_id'] ?? '', FILTER_VALIDATE_INT);
        $status = $_POST['status'] ?? '';
        if (($_POST['action'] ?? '') !== 'status' || !$id || !in_array($status, $statuses, true)) {
            throw new RuntimeException('Invalid order status.');
        }
        $db->beginTransaction();
        $previous = lock_order_status($db, $id);
        if ($previous === false || ($previous === 'cancelled' && $status !== 'cancelled')) {
            $db->rollBack();
            throw new RuntimeException('Order not found or already cancelled. Cancelled orders cannot be reopened.');
        }
        if ($previous !== 'cancelled' && $status === 'cancelled') {
            restore_order_stock($db, $id);
        }
        set_order_status($db, $id, $status);
        $db->commit();
        redirect('orders.php', 'Order updated.');
    }
} catch (Throwable $exception) {
    if (isset($db) && $db->inTransaction()) {
        $db->rollBack();
    }
    $error = error_message($exception);
}

$rows = [];
if (isset($db)) {
    try {
        $orders = recent_orders($db);
        $orderItems = recent_order_items($db);
        foreach ($orders as $order) {
            $items = [];
            foreach ($orderItems[$order['id']] ?? [] as $item) {
                $items[] = $item['product_name'] . ($item['variant_name'] !== '' ? ' (' . $item['variant_name'] . ')' : '') . ' × ' . $item['quantity'] . ' at ₹' . number_format((int) $item['price_paise'] / 100, 2);
            }
            $rows[] = [
                'id' => (int) $order['id'],
                'created_at' => $order['created_at'],
                'customer_name' => $order['customer_name'],
                'email' => $order['email'],
                'phone' => $order['phone'],
                'address' => $order['address'],
                'items' => $items,
                'subtotal' => (int) $order['subtotal_paise'] / 100,
                'status' => $order['status'],
            ];
        }
    } catch (Throwable $exception) {
        error_log((string) $exception);
        $error = 'Could not load orders. Check the server logs.';
    }
}

require __DIR__ . '/../../templates/admin/orders.php';
