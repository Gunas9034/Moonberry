<?php
declare(strict_types=1);
if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}
require __DIR__ . '/../api/common.php';

$username = $argv[1] ?? '';
if (!preg_match('/^[a-zA-Z0-9._-]{3,80}$/', $username)) {
    fwrite(STDERR, "Usage: php admin/create-admin.php USERNAME\n");
    exit(1);
}
fwrite(STDOUT, "Enter a password of at least 12 characters: ");
$password = rtrim((string) fgets(STDIN), "\r\n");
if (strlen($password) < 12) {
    fwrite(STDERR, "Password is too short.\n");
    exit(1);
}
$statement = db()->prepare('INSERT INTO admin (username, password_hash) VALUES (?, ?)');
$statement->execute([$username, password_hash($password, PASSWORD_DEFAULT)]);
export_sql();
echo "Admin created.\n";
