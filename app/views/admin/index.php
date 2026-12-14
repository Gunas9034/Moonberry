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
            $attemptRow = login_attempt($db, $addressHash);
            if ($attemptRow && (int) $attemptRow['attempts'] >= 5 && strtotime($attemptRow['last_attempt']) > time() - 900) {
                throw new RuntimeException('Too many login attempts. Try again in 15 minutes.');
            }
            $admin = find_admin($db, $_POST['username'] ?? '');
            if (!$admin || !password_verify((string) ($_POST['password'] ?? ''), $admin['password_hash'])) {
                record_login_attempt($db, $addressHash);
                throw new RuntimeException('Invalid username or password.');
            }
            clear_login_attempts($db, $addressHash);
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
        $summary = order_summary($db);
        $productCount = product_count($db);
    }
} catch (Throwable $exception) {
    $error = error_message($exception);
}

require __DIR__ . '/../../templates/admin/index.php';
