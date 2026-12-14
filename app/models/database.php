<?php
declare(strict_types=1);

function db(): PDO
{
    static $db;
    if (!$db) {
        $configFile = getenv('MOONBERRY_CONFIG') ?: dirname(__DIR__, 2) . '/database/moonberry-config.php';
        if (!is_file($configFile)) {
            throw new RuntimeException('Database configuration is missing.');
        }
        $config = require $configFile;
        $db = new PDO(
            'mysql:host=' . $config['host'] . ';port=' . ($config['port'] ?? 3306) . ';dbname=' . $config['database'] . ';charset=utf8mb4',
            $config['username'],
            $config['password'],
            [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_EMULATE_PREPARES => false]
        );
    }
    return $db;
}
