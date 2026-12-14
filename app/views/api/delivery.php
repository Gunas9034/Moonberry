<?php
declare(strict_types=1);
require __DIR__ . '/common.php';
require __DIR__ . '/../../models/delivery.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    header('Allow: GET');
    respond(405, ['error' => 'Method not allowed.']);
}
$pincode = $_GET['pincode'] ?? '';
if (!is_string($pincode) || !preg_match('/^[0-9]{6}$/', $pincode)) {
    respond(400, ['error' => 'Enter a valid six-digit PIN code.']);
}
try {
    $estimate = delivery_estimate(db(), $pincode);
    respond(200, $estimate
        ? ['available' => true, 'minDays' => (int) $estimate['min_days'], 'maxDays' => (int) $estimate['max_days']]
        : ['available' => false]);
} catch (Throwable $error) {
    apiError($error);
}
