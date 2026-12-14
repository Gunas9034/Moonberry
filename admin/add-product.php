<?php
declare(strict_types=1);
require __DIR__ . '/_bootstrap.php';
require_admin();

$error = '';
$editing = null;
$old = [];
try {
    $db = db();
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        verify_csrf();
        $id = trim((string) ($_POST['id'] ?? ''));
        $name = trim((string) ($_POST['name'] ?? ''));
        $category = trim((string) ($_POST['category'] ?? ''));
        $description = trim((string) ($_POST['description'] ?? ''));
        $tag = trim((string) ($_POST['tag'] ?? ''));
        $image = trim((string) ($_POST['image'] ?? ''));
        $filters = trim((string) ($_POST['filters'] ?? ''));
        $price = (string) ($_POST['price'] ?? '');
        $stock = (string) ($_POST['stock'] ?? '');
        $old = $_POST;
        if (!preg_match('/^[a-z0-9-]{1,80}$/', $id) || $name === '' || strlen($name) > 150 || $category === '' || strlen($category) > 100 || strlen($description) > 4000 || strlen($tag) > 50 || strlen($image) > 2048 || !filter_var($image, FILTER_VALIDATE_URL) || !in_array(strtolower((string) parse_url($image, PHP_URL_SCHEME)), ['http', 'https'], true) || !preg_match('/^[a-z0-9-]+(?:,[a-z0-9-]+)*$/', $filters) || strlen($filters) > 4000 || !preg_match('/^\d{1,7}(?:\.\d{1,2})?$/', $price) || !preg_match('/^\d{1,7}$/', $stock)) {
            throw new RuntimeException('Check the product fields. Use comma-separated filter IDs without spaces and a valid image URL.');
        }
        $priceParts = explode('.', $price);
        $paise = (int) $priceParts[0] * 100 + (int) str_pad($priceParts[1] ?? '', 2, '0');
        $db->beginTransaction();
        $existing = $db->prepare('SELECT stock FROM products WHERE id = ? FOR UPDATE');
        $existing->execute([$id]);
        $existingStock = $existing->fetchColumn();
        $originalStock = $_POST['original_stock'] ?? null;
        if (($existingStock !== false && (!is_string($originalStock) || $originalStock !== (string) $existingStock)) || ($existingStock === false && $originalStock !== null)) {
            $db->rollBack();
            throw new RuntimeException('The product or its stock changed. Reload the page before saving.');
        }
        $save = $db->prepare('INSERT INTO products (id, name, category, description, price_paise, tag, image, filters, stock, active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE name=VALUES(name), category=VALUES(category), description=VALUES(description), price_paise=VALUES(price_paise), tag=VALUES(tag), image=VALUES(image), filters=VALUES(filters), stock=VALUES(stock), active=VALUES(active)');
        $save->execute([$id, $name, $category, $description, $paise, $tag, $image, $filters, (int) $stock, isset($_POST['active']) ? 1 : 0]);
        $db->commit();
        export_sql();
        redirect('products.php', 'Product saved.');
    }
    if (isset($_GET['edit'])) {
        $query = $db->prepare('SELECT * FROM products WHERE id = ?');
        $query->execute([(string) $_GET['edit']]);
        $editing = $query->fetch(PDO::FETCH_ASSOC) ?: null;
    }
} catch (Throwable $exception) {
    if (isset($db) && $db->inTransaction()) {
        $db->rollBack();
    }
    $error = error_message($exception);
    if ($editing === null && isset($_POST['original_stock'], $_POST['id'])) {
        $editing = ['id' => $_POST['id']];
    }
}

$values = $old;
if ($editing && !$old) {
    $values = $editing;
    $values['price'] = number_format((int) $editing['price_paise'] / 100, 2, '.', '');
}
$isEdit = $editing !== null;
$active = $old ? isset($old['active']) : (!$editing || $editing['active']);

render_header($isEdit ? 'Edit product' : 'Add product', 'add-product.php', $error, take_notice());
$fields = ['id' => 'ID (lowercase letters, numbers, hyphens)', 'name' => 'Name', 'category' => 'Category', 'description' => 'Description', 'tag' => 'Badge', 'image' => 'Image URL', 'filters' => 'Filter IDs (comma-separated)', 'price' => 'Price in INR', 'stock' => 'Stock'];
?>
<section class="card card-body">
<form method="post" class="row g-3" autocomplete="off">
<input type="hidden" name="csrf" value="<?= h($_SESSION['csrf']) ?>">
<?php if ($isEdit): ?><input type="hidden" name="original_stock" value="<?= h($old['original_stock'] ?? $editing['stock'] ?? '') ?>"><?php endif ?>
<?php foreach ($fields as $field => $label): ?>
<div class="col-md-6"><label class="form-label" for="<?= h($field) ?>"><?= h($label) ?></label><input class="form-control" id="<?= h($field) ?>" name="<?= h($field) ?>" value="<?= h($values[$field] ?? '') ?>" <?= in_array($field, ['tag', 'description'], true) ? '' : 'required' ?> <?= $field === 'id' && $isEdit ? 'readonly' : '' ?>></div>
<?php endforeach ?>
<div class="col-12"><label><input type="checkbox" name="active" <?= $active ? 'checked' : '' ?>> Visible in store</label></div>
<div class="col-12 d-flex gap-2"><button class="btn btn-dark">Save product</button><a class="btn btn-outline-secondary" href="<?= h(admin_url('products.php')) ?>">Cancel</a></div>
</form></section>
<?php render_footer();
