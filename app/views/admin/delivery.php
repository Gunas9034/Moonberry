<?php
declare(strict_types=1);
require __DIR__ . '/_bootstrap.php';
require __DIR__ . '/../../models/delivery.php';
require_admin();

$error = '';
$rules = [];
try {
    $db = db();
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        verify_csrf();
        $pincode = $_POST['pincode'] ?? '';
        $action = $_POST['action'] ?? '';
        if (!is_string($pincode) || !preg_match('/^[0-9]{6}$/', $pincode)) {
            throw new RuntimeException('Enter a valid six-digit PIN code.');
        }
        if ($action === 'delete') {
            delete_delivery_rule($db, $pincode);
        } elseif ($action === 'save') {
            $min = filter_var($_POST['min_days'] ?? '', FILTER_VALIDATE_INT);
            $max = filter_var($_POST['max_days'] ?? '', FILTER_VALIDATE_INT);
            if ($min === false || $max === false || $min < 0 || $max > 90 || $min > $max) {
                throw new RuntimeException('Enter a valid delivery range from 0 to 90 days.');
            }
            save_delivery_rule($db, $pincode, $min, $max);
        } else {
            throw new RuntimeException('Invalid delivery action.');
        }
        redirect('delivery.php', 'Delivery rule updated.');
    }
    $rules = delivery_rules($db);
} catch (Throwable $exception) {
    $error = error_message($exception);
}
require __DIR__ . '/../../templates/admin/delivery.php';
