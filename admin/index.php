<?php
declare(strict_types=1);
require __DIR__ . '/_bootstrap.php';

function money($paise): string
{
    return '₹' . number_format((int) $paise / 100, 2);
}

$error = '';
$summary = ['orders' => 0, 'value' => 0];
$productCount = 0;
try {
    $db = db();
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        verify_csrf();
        $action = $_POST['action'] ?? '';
        if ($action === 'login') {
            $addressHash = hash('sha256', $_SERVER['REMOTE_ADDR'] ?? 'unknown');
            $attempt = $db->prepare('SELECT attempts, last_attempt FROM login_attempts WHERE address_hash = ?');
            $attempt->execute([$addressHash]);
            $attemptRow = $attempt->fetch(PDO::FETCH_ASSOC);
            if ($attemptRow && (int) $attemptRow['attempts'] >= 5 && strtotime($attemptRow['last_attempt']) > time() - 900) {
                throw new RuntimeException('Too many login attempts. Try again in 15 minutes.');
            }
            $user = $db->prepare('SELECT id, password_hash FROM admin WHERE username = ?');
            $user->execute([$_POST['username'] ?? '']);
            $admin = $user->fetch(PDO::FETCH_ASSOC);
            if (!$admin || !password_verify((string) ($_POST['password'] ?? ''), $admin['password_hash'])) {
                $record = $db->prepare('INSERT INTO login_attempts (address_hash, attempts, last_attempt) VALUES (?, 1, NOW()) ON DUPLICATE KEY UPDATE attempts = IF(last_attempt < NOW() - INTERVAL 15 MINUTE, 1, attempts + 1), last_attempt = NOW()');
                $record->execute([$addressHash]);
                throw new RuntimeException('Invalid username or password.');
            }
            $db->prepare('DELETE FROM login_attempts WHERE address_hash = ?')->execute([$addressHash]);
            session_regenerate_id(true);
            $_SESSION['admin'] = $admin['id'];
            $_SESSION['csrf'] = bin2hex(random_bytes(32));
            redirect('index.php');
        }
        if (empty($_SESSION['admin'])) {
            http_response_code(403);
            throw new RuntimeException('Please sign in.');
        }
        if ($action === 'logout') {
            $_SESSION = [];
            session_destroy();
            redirect('index.php');
        }
    }
    if (!empty($_SESSION['admin'])) {
        $summary = $db->query("SELECT COUNT(*) AS orders, COALESCE(SUM(subtotal_paise), 0) AS value FROM orders WHERE status != 'cancelled'")->fetch(PDO::FETCH_ASSOC);
        $productCount = (int) $db->query('SELECT COUNT(*) FROM products')->fetchColumn();
    }
} catch (Throwable $exception) {
    $error = error_message($exception);
}

render_header('Dashboard', 'index.php', $error, take_notice());
if (empty($_SESSION['admin'])): ?>
<form method="post" class="card card-body mx-auto" style="max-width:28rem">
<h2 class="h4">Sign in</h2><input type="hidden" name="csrf" value="<?= h($_SESSION['csrf']) ?>"><input type="hidden" name="action" value="login">
<label class="form-label" for="username">Username</label><input class="form-control mb-3" id="username" name="username" autocomplete="username" required>
<label class="form-label" for="password">Password</label><input class="form-control mb-3" id="password" name="password" type="password" autocomplete="current-password" required>
<button class="btn btn-dark">Sign in</button></form>
<?php else: ?>
<section class="row g-3 mb-4" aria-label="Sales overview">
<div class="col-md-4"><div class="card card-body"><div class="text-muted small">Non-cancelled orders</div><div class="fs-3"><?= h($summary['orders']) ?></div></div></div>
<div class="col-md-4"><div class="card card-body"><div class="text-muted small">Order value (not payment received)</div><div class="fs-3"><?= h(money($summary['value'])) ?></div></div></div>
<div class="col-md-4"><div class="card card-body"><div class="text-muted small">Products</div><div class="fs-3"><?= h($productCount) ?></div></div></div>
</section>
<div class="d-flex flex-wrap gap-2">
<a class="btn btn-dark" href="<?= h(admin_url('add-product.php')) ?>">Add product</a>
<a class="btn btn-outline-dark" href="<?= h(admin_url('products.php')) ?>">View products</a>
<a class="btn btn-outline-dark" href="<?= h(admin_url('orders.php')) ?>">View orders</a>
</div>
<?php endif;
render_footer();
