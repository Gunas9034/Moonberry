<?php
declare(strict_types=1);

function login_attempt(PDO $db, string $addressHash)
{
    $query = $db->prepare('SELECT attempts, last_attempt FROM login_attempts WHERE address_hash = ?');
    $query->execute([$addressHash]);
    return $query->fetch(PDO::FETCH_ASSOC);
}

function find_admin(PDO $db, string $username)
{
    $query = $db->prepare('SELECT id, password_hash FROM admin WHERE username = ?');
    $query->execute([$username]);
    return $query->fetch(PDO::FETCH_ASSOC);
}

function record_login_attempt(PDO $db, string $addressHash): void
{
    $query = $db->prepare('INSERT INTO login_attempts (address_hash, attempts, last_attempt) VALUES (?, 1, NOW()) ON DUPLICATE KEY UPDATE attempts = IF(last_attempt < NOW() - INTERVAL 15 MINUTE, 1, attempts + 1), last_attempt = NOW()');
    $query->execute([$addressHash]);
}

function clear_login_attempts(PDO $db, string $addressHash): void
{
    $db->prepare('DELETE FROM login_attempts WHERE address_hash = ?')->execute([$addressHash]);
}

function create_admin(PDO $db, string $username, string $passwordHash): void
{
    $db->prepare('INSERT INTO admin (username, password_hash) VALUES (?, ?)')->execute([$username, $passwordHash]);
}
