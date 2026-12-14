<?php
declare(strict_types=1);
require __DIR__ . '/common.php';
require __DIR__ . '/../../models/reviews.php';

try {
    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        $id = $_GET['product'] ?? '';
        if (!is_string($id) || !preg_match('/^[a-z0-9-]{1,80}$/', $id)) {
            respond(400, ['error' => 'Invalid product.']);
        }
        if (!review_product_available(db(), $id)) {
            respond(404, ['error' => 'Product not found.']);
        }
        $reviews = approved_reviews(db(), $id);
        foreach ($reviews as &$review) {
            $review['rating'] = (int) $review['rating'];
        }
        unset($review);
        respond(200, ['reviews' => $reviews, 'summary' => review_summary(db(), $id)]);
    }
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        header('Allow: GET, POST');
        respond(405, ['error' => 'Method not allowed.']);
    }
    if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) {
        respond(415, ['error' => 'Expected JSON.']);
    }
    $input = json_decode(file_get_contents('php://input'), true, 16, JSON_THROW_ON_ERROR);
    if (!is_array($input) || !isset($input['product'], $input['name'], $input['rating'], $input['text']) ||
        !is_string($input['product']) || !preg_match('/^[a-z0-9-]{1,80}$/', $input['product']) ||
        !is_string($input['name']) || trim($input['name']) === '' || strlen(trim($input['name'])) > 100 ||
        !is_int($input['rating']) || $input['rating'] < 1 || $input['rating'] > 5 ||
        !is_string($input['text']) || trim($input['text']) === '' || strlen(trim($input['text'])) > 2000) {
        respond(400, ['error' => 'Please provide a name, rating and review within the length limits.']);
    }
    $db = db();
    if (!review_product_available($db, $input['product'])) {
        respond(404, ['error' => 'Product not found.']);
    }
    $addressHash = hash('sha256', $_SERVER['REMOTE_ADDR'] ?? 'unknown');
    if (review_rate_limited($db, $addressHash)) {
        respond(429, ['error' => 'Please wait a minute before submitting another review.']);
    }
    submit_review($db, $input['product'], trim($input['name']), $input['rating'], trim($input['text']), $addressHash);
    respond(201, ['message' => 'Thank you. Your review will appear after admin approval.']);
} catch (JsonException $error) {
    respond(400, ['error' => 'Invalid JSON.']);
} catch (Throwable $error) {
    apiError($error);
}
