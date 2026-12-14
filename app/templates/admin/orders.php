<?php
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
