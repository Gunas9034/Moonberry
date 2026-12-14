<?php
declare(strict_types=1);

function db(): PDO
{
    static $db;
    if (!$db) {
        $configFile = getenv('MOONBERRY_CONFIG') ?: dirname(__DIR__) . '/database/moonberry-config.php';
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

// Rewrites database/moonberry.sql with the schema and every row, so the file always mirrors the live data.
function export_sql(): void
{
    try {
        $db = db();
        $database = (string) $db->query('SELECT DATABASE()')->fetchColumn();
        $quote = static fn(string $name): string => '`' . str_replace('`', '``', $name) . '`';
        $out = 'CREATE DATABASE IF NOT EXISTS ' . $quote($database) . " CHARACTER SET utf8mb4;\nUSE " . $quote($database) . ";\nSET FOREIGN_KEY_CHECKS=0;\n\n";
        $tables = $db->query("SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE() AND TABLE_TYPE = 'BASE TABLE' ORDER BY TABLE_NAME")->fetchAll(PDO::FETCH_COLUMN);
        $order = ['admin', 'products', 'orders', 'order_items', 'login_attempts'];
        usort($tables, static function (string $a, string $b) use ($order): int {
            $rank = static fn(string $name): int => ($i = array_search($name, $order, true)) === false ? count($order) : $i;
            return [$rank($a), $a] <=> [$rank($b), $b];
        });
        foreach ($tables as $table) {
            $create = $db->query('SHOW CREATE TABLE ' . $quote($table))->fetch(PDO::FETCH_NUM)[1];
            $count = (int) $db->query('SELECT COUNT(*) FROM ' . $quote($table))->fetchColumn();
            $out .= "-- ============================================================\n-- Table: $table ($count rows)\n-- ============================================================\n";
            $out .= 'DROP TABLE IF EXISTS ' . $quote($table) . ";\n" . $create . ";\n\n";
            $rows = $db->query('SELECT * FROM ' . $quote($table))->fetchAll(PDO::FETCH_NUM);
            if ($rows) {
                $out .= "-- Data for table: $table\n";
            }
            foreach (array_chunk($rows, 100) as $chunk) {
                $values = array_map(static fn(array $row): string => '(' . implode(',', array_map(static fn($value): string => $value === null ? 'NULL' : $db->quote((string) $value), $row)) . ')', $chunk);
                $out .= 'INSERT INTO ' . $quote($table) . " VALUES\n" . implode(",\n", $values) . ";\n";
            }
            $out .= "\n";
        }
        $out .= "SET FOREIGN_KEY_CHECKS=1;\n";
        $file = __DIR__ . '/../database/moonberry.sql';
        file_put_contents($file . '.tmp', $out, LOCK_EX);
        rename($file . '.tmp', $file);
    } catch (Throwable $error) {
        error_log('SQL export failed: ' . $error);
    }
}

function respond(int $status, array $data): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    exit;
}

function apiError(Throwable $error): void
{
    error_log((string) $error);
    respond(500, ['error' => 'The service is unavailable. Please try again later.']);
}
