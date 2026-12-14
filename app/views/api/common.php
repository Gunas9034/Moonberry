<?php
declare(strict_types=1);
require_once __DIR__ . '/../../models/database.php';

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
