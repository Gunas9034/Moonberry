<?php
declare(strict_types=1);
require __DIR__ . '/_bootstrap.php';
require_admin();

$statuses = ['pending', 'processing', 'completed', 'cancelled'];
$error = '';
try {
    $db = db();
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        verify_csrf();
        $id = filter_var($_POST['order_id'] ?? '', FILTER_VALIDATE_INT);
        $status = $_POST['status'] ?? '';
        if (($_POST['action'] ?? '') !== 'status' || !$id || !in_array($status, $statuses, true)) {
            throw new RuntimeException('Invalid order status.');
        }
        $db->beginTransaction();
        $query = $db->prepare('SELECT status FROM orders WHERE id = ? FOR UPDATE');
        $query->execute([$id]);
        $previous = $query->fetchColumn();
        if ($previous === false || ($previous === 'cancelled' && $status !== 'cancelled')) {
            $db->rollBack();
            throw new RuntimeException('Order not found or already cancelled. Cancelled orders cannot be reopened.');
        }
        if ($previous !== 'cancelled' && $status === 'cancelled') {
            $db->prepare('UPDATE products p JOIN order_items i ON i.product_id = p.id SET p.stock = p.stock + i.quantity WHERE i.order_id = ?')->execute([$id]);
        }
        $db->prepare('UPDATE orders SET status = ? WHERE id = ?')->execute([$status, $id]);
        $db->commit();
        export_sql();
        redirect('orders.php', 'Order updated.');
    }
} catch (Throwable $exception) {
    if (isset($db) && $db->inTransaction()) {
        $db->rollBack();
    }
    $error = error_message($exception);
}

$rows = [];
if (isset($db)) {
    try {
        $orders = $db->query('SELECT * FROM orders ORDER BY id DESC LIMIT 200')->fetchAll(PDO::FETCH_ASSOC);
        $orderItems = $db->query('SELECT i.order_id, i.product_name, i.quantity, i.price_paise FROM order_items i JOIN (SELECT id FROM orders ORDER BY id DESC LIMIT 200) recent ON recent.id = i.order_id ORDER BY i.order_id DESC')->fetchAll(PDO::FETCH_GROUP | PDO::FETCH_ASSOC);
        foreach ($orders as $order) {
            $items = [];
            foreach ($orderItems[$order['id']] ?? [] as $item) {
                $items[] = $item['product_name'] . ' × ' . $item['quantity'] . ' at ₹' . number_format((int) $item['price_paise'] / 100, 2);
            }
            $rows[] = [
                'id' => (int) $order['id'],
                'created_at' => $order['created_at'],
                'customer_name' => $order['customer_name'],
                'email' => $order['email'],
                'phone' => $order['phone'],
                'address' => $order['address'],
                'items' => $items,
                'subtotal' => (int) $order['subtotal_paise'] / 100,
                'status' => $order['status'],
            ];
        }
    } catch (Throwable $exception) {
        error_log((string) $exception);
        $error = 'Could not load orders. Check the server logs.';
    }
}

render_header('Orders', 'orders.php', $error, take_notice());
?>
<p class="text-muted">Showing the latest 200 orders. Payment is not collected. Cancelling restores inventory and cannot be undone.</p>
<div id="orders-table"></div>
<?php ob_start(); ?>
const csrf = <?= json_for_script($_SESSION['csrf']) ?>;
const statuses = <?= json_for_script($statuses) ?>;
const action = <?= json_for_script(admin_url('orders.php')) ?>;

function hidden(name, value) {
  const input = document.createElement('input');
  input.type = 'hidden';
  input.name = name;
  input.value = value;
  return input;
}

new Tabulator('#orders-table', {
  data: <?= json_for_script($rows) ?>,
  layout: 'fitColumns',
  pagination: true,
  paginationSize: 10,
  paginationSizeSelector: [10, 25, 50, 100],
  placeholder: 'No orders yet',
  initialSort: [{ column: 'id', dir: 'desc' }],
  columns: [
    { title: 'Order', field: 'id', width: 90, sorter: 'number', headerFilter: 'input', formatter: cell => '#' + cell.getValue() },
    { title: 'Date', field: 'created_at', width: 160 },
    { title: 'Customer', field: 'customer_name', headerFilter: 'input', minWidth: 140 },
    { title: 'Email', field: 'email', headerFilter: 'input', minWidth: 160 },
    { title: 'Phone', field: 'phone', headerFilter: 'input' },
    { title: 'Address', field: 'address', formatter: 'textarea', minWidth: 180 },
    {
      title: 'Items', field: 'items', headerSort: false, minWidth: 200,
      formatter: cell => {
        const list = document.createElement('ul');
        list.className = 'list-unstyled mb-0';
        for (const text of cell.getValue()) {
          const item = document.createElement('li');
          item.textContent = text;
          list.append(item);
        }
        return list;
      }
    },
    { title: 'Subtotal', field: 'subtotal', hozAlign: 'right', sorter: 'number', formatter: 'money', formatterParams: { symbol: '₹', decimal: '.', thousand: ',', precision: 2 } },
    { title: 'Status', field: 'status', headerFilter: 'list', headerFilterParams: { values: statuses, clearable: true }, formatter: cell => cell.getValue().charAt(0).toUpperCase() + cell.getValue().slice(1) },
    {
      title: 'Update status', headerSort: false, minWidth: 230,
      formatter: cell => {
        const row = cell.getRow().getData();
        const form = document.createElement('form');
        form.method = 'post';
        form.action = action;
        form.className = 'd-flex gap-2';
        const select = document.createElement('select');
        select.name = 'status';
        select.className = 'form-select form-select-sm';
        select.setAttribute('aria-label', 'Status for order ' + row.id);
        for (const status of statuses) {
          const option = new Option(status.charAt(0).toUpperCase() + status.slice(1), status, false, status === row.status);
          select.append(option);
        }
        const button = document.createElement('button');
        button.className = 'btn btn-outline-dark btn-sm';
        button.textContent = 'Update';
        form.append(hidden('csrf', csrf), hidden('action', 'status'), hidden('order_id', row.id), select, button);
        return form;
      }
    }
  ]
});
<?php render_footer(true, (string) ob_get_clean());
