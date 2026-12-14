<?php
declare(strict_types=1);
require __DIR__ . '/_bootstrap.php';
require __DIR__ . '/../../models/reviews.php';
require_admin();

$error = '';
$reviews = [];
try {
    $db = db();
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        verify_csrf();
        $id = filter_var($_POST['review_id'] ?? '', FILTER_VALIDATE_INT);
        $status = $_POST['status'] ?? '';
        if (!$id || !in_array($status, ['approved', 'rejected'], true)) {
            throw new RuntimeException('Invalid review action.');
        }
        if (!set_review_status($db, $id, $status)) {
            throw new RuntimeException('Review not found or already has that status.');
        }
        redirect('reviews.php', 'Review updated.');
    }
    $reviews = admin_reviews($db);
} catch (Throwable $exception) {
    $error = error_message($exception);
}
require __DIR__ . '/../../templates/admin/reviews.php';
