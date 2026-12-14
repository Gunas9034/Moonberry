<?php
render_header('Products', 'products.php', $error, take_notice());
?>
<div class="d-flex justify-content-end mb-3"><a class="btn btn-dark" href="<?= h(admin_url('add-product.php')) ?>">Add product</a></div>
<div id="products-table"></div>
<?php ob_start(); ?>
new Tabulator('#products-table', {
  data: <?= json_for_script($rows) ?>,
  layout: 'fitColumns',
  pagination: true,
  paginationSize: 10,
  paginationSizeSelector: [10, 25, 50, 100],
  placeholder: 'No products found',
  initialSort: [{ column: 'name', dir: 'asc' }],
  columns: [
    { title: 'ID', field: 'id', headerFilter: 'input' },
    { title: 'Product', field: 'name', headerFilter: 'input', minWidth: 180 },
    { title: 'Category', field: 'category', headerFilter: 'input' },
    { title: 'Regular price', field: 'price', hozAlign: 'right', formatter: 'money', formatterParams: { symbol: '₹', decimal: '.', thousand: ',', precision: 2 }, sorter: 'number' },
    { title: 'Offer', field: 'discount', hozAlign: 'right', sorter: 'number', formatter: cell => cell.getValue() + '%' },
    { title: 'Sale price', field: 'salePrice', hozAlign: 'right', formatter: 'money', formatterParams: { symbol: '₹', decimal: '.', thousand: ',', precision: 2 }, sorter: 'number' },
    { title: 'Stock', field: 'stock', hozAlign: 'right', sorter: 'number' },
    { title: 'Visible', field: 'visible', headerFilter: 'list', headerFilterParams: { values: ['Yes', 'No'], clearable: true } },
    {
      title: 'Action', headerSort: false, hozAlign: 'center',
      formatter: cell => {
        const link = document.createElement('a');
        link.className = 'btn btn-outline-dark btn-sm';
        link.href = cell.getRow().getData().editUrl;
        link.textContent = 'Edit';
        return link;
      }
    }
  ]
});
<?php render_footer(true, (string) ob_get_clean());
