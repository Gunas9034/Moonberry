<?php
declare(strict_types=1);
require __DIR__ . '/../api/common.php';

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
    ];
    $signedIn = !empty($_SESSION['admin']);
    ?>
<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title><?= h($title) ?> | Moon Berry Admin</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/tabulator-tables@6.3.1/dist/css/tabulator_bootstrap5.min.css"></head>
<body class="bg-light">
<nav class="navbar navbar-expand-md navbar-dark bg-dark"><div class="container">
<a class="navbar-brand" href="<?= h(admin_url('index.php')) ?>">Moon Berry Admin</a>
<?php if ($signedIn): ?>
<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#admin-nav" aria-controls="admin-nav" aria-expanded="false" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>
<div class="collapse navbar-collapse" id="admin-nav">
<ul class="navbar-nav me-auto">
<?php foreach ($links as $page => $label): ?><li class="nav-item"><a class="nav-link<?= $active === $page ? ' active' : '' ?>"<?= $active === $page ? ' aria-current="page"' : '' ?> href="<?= h(admin_url($page)) ?>"><?= h($label) ?></a></li><?php endforeach ?>
<li class="nav-item"><a class="nav-link" href="../index.html">Storefront</a></li>
</ul>
<form method="post" action="<?= h(admin_url('index.php')) ?>" class="d-flex"><input type="hidden" name="csrf" value="<?= h($_SESSION['csrf']) ?>"><input type="hidden" name="action" value="logout"><button class="btn btn-outline-light btn-sm">Sign out</button></form>
</div>
<?php endif ?>
</div></nav>
<main class="container py-4">
<h1 class="h3 mb-4"><?= h($title) ?></h1>
<?php if ($error): ?><div class="alert alert-danger" role="alert"><?= h($error) ?></div><?php endif ?>
<?php if ($notice): ?><div class="alert alert-success" role="status"><?= h($notice) ?></div><?php endif ?>
<?php
}

function render_footer(bool $tabulator = false, string $script = ''): void
{
    ?>
</main>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous"></script>
<?php if ($tabulator): ?><script src="https://cdn.jsdelivr.net/npm/tabulator-tables@6.3.1/dist/js/tabulator.min.js"></script><?php endif ?>
<?php if ($script !== ''): ?><script><?= $script ?></script><?php endif ?>
</body></html>
<?php
}

function json_for_script($value): string
{
    return json_encode($value, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
}
