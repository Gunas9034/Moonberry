<?php
declare(strict_types=1);

function approved_reviews(PDO $db, string $productId): array
{
    $query = $db->prepare("SELECT reviewer_name, rating, review_text, created_at FROM product_reviews WHERE product_id = ? AND status = 'approved' ORDER BY id DESC LIMIT 100");
    $query->execute([$productId]);
    return $query->fetchAll(PDO::FETCH_ASSOC);
}

function review_summary(PDO $db, string $productId): array
{
    $query = $db->prepare("SELECT COUNT(*) AS review_count, AVG(rating) AS average_rating FROM product_reviews WHERE product_id = ? AND status = 'approved'");
    $query->execute([$productId]);
    $summary = $query->fetch(PDO::FETCH_ASSOC);
    return ['count' => (int) $summary['review_count'], 'average' => $summary['average_rating'] === null ? null : (float) $summary['average_rating']];
}

function review_product_available(PDO $db, string $productId): bool
{
    $query = $db->prepare('SELECT EXISTS(SELECT 1 FROM products WHERE id = ? AND active = 1)');
    $query->execute([$productId]);
    return (bool) $query->fetchColumn();
}

function review_rate_limited(PDO $db, string $addressHash): bool
{
    $query = $db->prepare('SELECT EXISTS(SELECT 1 FROM product_reviews WHERE address_hash = ? AND created_at >= NOW() - INTERVAL 1 MINUTE)');
    $query->execute([$addressHash]);
    return (bool) $query->fetchColumn();
}

function submit_review(PDO $db, string $productId, string $name, int $rating, string $text, string $addressHash): void
{
    $query = $db->prepare('INSERT INTO product_reviews (product_id, reviewer_name, rating, review_text, address_hash) VALUES (?, ?, ?, ?, ?)');
    $query->execute([$productId, $name, $rating, $text, $addressHash]);
}

function admin_reviews(PDO $db): array
{
    return $db->query("SELECT r.id, r.reviewer_name, r.rating, r.review_text, r.status, r.created_at, p.name AS product_name FROM product_reviews r JOIN products p ON p.id = r.product_id ORDER BY (r.status = 'pending') DESC, r.id DESC LIMIT 200")->fetchAll(PDO::FETCH_ASSOC);
}

function set_review_status(PDO $db, int $id, string $status): bool
{
    $query = $db->prepare('UPDATE product_reviews SET status = ? WHERE id = ?');
    $query->execute([$status, $id]);
    return $query->rowCount() > 0;
}
