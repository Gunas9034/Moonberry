<?php
declare(strict_types=1);
require __DIR__ . '/../api/common.php';
require __DIR__ . '/../../models/admin.php';
require __DIR__ . '/../../models/products.php';
require __DIR__ . '/../../models/orders.php';

session_set_cookie_params([
    'httponly' => true,
    'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
    'samesite' => 'Strict',
]);
ini_set('session.use_strict_mode', '1');
session_start();
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
$_SESSION['csrf'] = $_SESSION['csrf'] ?? bin2hex(random_bytes(32));

function h($value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function admin_url(string $page = ''): string
{
    return rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'])), '/') . '/' . $page;
}

function redirect(string $page, ?string $notice = null): void
{
    if ($notice !== null) {
        $_SESSION['notice'] = $notice;
    }
    header('Location: ' . admin_url($page));
    exit;
}

function require_admin(): void
{
    if (empty($_SESSION['admin'])) {
        redirect('index.php');
    }
}

function verify_csrf(): void
{
    if (!hash_equals($_SESSION['csrf'], (string) ($_POST['csrf'] ?? ''))) {
        throw new RuntimeException('The form expired. Reload the page and try again.');
    }
}

function take_notice(): string
{
    $notice = (string) ($_SESSION['notice'] ?? '');
    unset($_SESSION['notice']);
    return $notice;
}

function error_message(Throwable $exception): string
{
    if ($exception instanceof RuntimeException && !($exception instanceof PDOException)) {
        return $exception->getMessage();
    }
    error_log((string) $exception);
    return 'The admin service is unavailable. Check the server logs.';
}

function render_header(string $title, string $active, string $error = '', string $notice = ''): void
{
    $links = [
        'index.php' => 'Dashboard',
        'add-product.php' => 'Add product',
        'products.php' => 'Products',
        'orders.php' => 'Orders',
        'reviews.php' => 'Reviews',
        'delivery.php' => 'Delivery',
    ];
    $signedIn = !empty($_SESSION['admin']);
    require __DIR__ . '/../../templates/admin-header.php';
}

function render_footer(bool $tabulator = false, string $script = ''): void
{
    require __DIR__ . '/../../templates/admin-footer.php';
}

function json_for_script($value): string
{
    return json_encode($value, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
}
