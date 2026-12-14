<?php
declare(strict_types=1);

function delivery_estimate(PDO $db, string $pincode)
{
    $query = $db->prepare('SELECT min_days, max_days FROM delivery_rules WHERE pincode = ?');
    $query->execute([$pincode]);
    return $query->fetch(PDO::FETCH_ASSOC);
}

function delivery_rules(PDO $db): array
{
    return $db->query('SELECT pincode, min_days, max_days FROM delivery_rules ORDER BY pincode')->fetchAll(PDO::FETCH_ASSOC);
}

function save_delivery_rule(PDO $db, string $pincode, int $min, int $max): void
{
    $query = $db->prepare('INSERT INTO delivery_rules (pincode, min_days, max_days) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE min_days = VALUES(min_days), max_days = VALUES(max_days)');
    $query->execute([$pincode, $min, $max]);
}

function delete_delivery_rule(PDO $db, string $pincode): void
{
    $db->prepare('DELETE FROM delivery_rules WHERE pincode = ?')->execute([$pincode]);
}
