<?php
declare(strict_types=1);
require __DIR__ . '/_bootstrap.php';
require_admin();

$error = '';
$editing = null;
$old = [];
$variantSnapshot = '[]';
$variantLines = '';
$archivedVariants = [];
$optionLists = ['category' => [], 'tag' => [], 'filter' => []];
$productChoices = [];
try {
    $db = db();
    $optionLists = product_field_options($db);
    $productChoices = $db->query('SELECT id, name FROM products ORDER BY name, id')->fetchAll(PDO::FETCH_ASSOC);
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        verify_csrf();
        $old = $_POST;
        $id = trim((string) ($_POST['id'] ?? ''));
        $name = trim((string) ($_POST['name'] ?? ''));
        $categoryChoice = (string) ($_POST['category'] ?? '');
        $category = trim($categoryChoice === '__new__' ? (string) ($_POST['new_category'] ?? '') : (str_starts_with($categoryChoice, 'existing:') ? substr($categoryChoice, 9) : $categoryChoice));
        $description = trim((string) ($_POST['description'] ?? ''));
        $tagChoice = (string) ($_POST['tag'] ?? '');
        $tag = trim($tagChoice === '__new__' ? (string) ($_POST['new_tag'] ?? '') : (str_starts_with($tagChoice, 'existing:') ? substr($tagChoice, 9) : $tagChoice));
        $image = trim((string) ($_POST['image'] ?? ''));
        if (isset($_POST['filter_ids'])) {
            if (!is_array($_POST['filter_ids'])) {
                throw new RuntimeException('Choose valid filter IDs.');
            }
            $selectedFilters = [];
            foreach ($_POST['filter_ids'] as $filter) {
                if (!is_string($filter)) throw new RuntimeException('Choose valid filter IDs.');
                $selectedFilters[] = trim($filter === '__new__' ? (string) ($_POST['new_filter'] ?? '') : $filter);
            }
            $filters = implode(',', array_unique($selectedFilters));
        } else {
            $filters = trim((string) ($_POST['filters'] ?? ''));
        }
        $price = (string) ($_POST['price'] ?? '');
        $discount = (string) ($_POST['discount_percent'] ?? '');
        $stock = (string) ($_POST['stock'] ?? '');
        $variantLines = trim((string) ($_POST['variants_text'] ?? ''));
        $variantSnapshot = (string) ($_POST['original_variants'] ?? '[]');
        $old['filters'] = $filters;
        $details = [];
        foreach (['gallery_urls', 'highlights', 'specifications', 'usage_details', 'return_policy', 'faq'] as $field) {
            $details[$field] = trim((string) ($_POST[$field] ?? ''));
            if (strlen($details[$field]) > 8000) {
                throw new RuntimeException('Each product detail must be at most 8000 characters.');
            }
        }
        if (!preg_match('/^[a-z0-9-]{1,80}$/', $id) || $name === '' || strlen($name) > 150 || $category === '' || strlen($category) > 100 || strlen($description) > 4000 || strlen($tag) > 50 || strlen($image) > 2048 || !filter_var($image, FILTER_VALIDATE_URL) || !in_array(strtolower((string) parse_url($image, PHP_URL_SCHEME)), ['http', 'https'], true) || !preg_match('/^[a-z0-9-]+(?:,[a-z0-9-]+)*$/', $filters) || strlen($filters) > 4000 || !preg_match('/^\d{1,7}(?:\.\d{1,2})?$/', $price) || !preg_match('/^(?:100|[0-9]{1,2})$/', $discount) || !preg_match('/^\d{1,7}$/', $stock)) {
            throw new RuntimeException('Check the product fields. Use a whole-number offer from 0 to 100, comma-separated filter IDs without spaces and a valid image URL.');
        }
        $gallery = $details['gallery_urls'] === '' ? [] : preg_split('/\R/', $details['gallery_urls']);
        if (count($gallery) > 10) {
            throw new RuntimeException('Use at most 10 additional image URLs.');
        }
        foreach ($gallery as $url) {
            $url = trim($url);
            if (strlen($url) > 2048 || !filter_var($url, FILTER_VALIDATE_URL) || !in_array(strtolower((string) parse_url($url, PHP_URL_SCHEME)), ['http', 'https'], true)) {
                throw new RuntimeException('Each additional image must be a valid HTTP or HTTPS URL.');
            }
        }
        $variants = [];
        $names = [];
        $lines = $variantLines === '' ? [] : preg_split('/\R/', $variantLines);
        if (count($lines) > 50) {
            throw new RuntimeException('Use at most 50 sizes.');
        }
        foreach ($lines as $line) {
            $parts = explode('|', $line);
            $namePart = trim($parts[0]);
            $quantity = isset($parts[1]) ? trim($parts[1]) : '';
            $nameKey = strtolower($namePart);
            if (count($parts) !== 2 || $namePart === '' || strlen($namePart) > 80 || !preg_match('/^\d{1,7}$/', $quantity) || isset($names[$nameKey])) {
                throw new RuntimeException('Enter each size once as size | stock, one per line.');
            }
            $names[$nameKey] = true;
            $variants[] = ['name' => $namePart, 'stock' => (int) $quantity];
        }
        if ($details['faq'] !== '') {
            foreach (preg_split('/\R/', $details['faq']) as $line) {
                $parts = explode('|', $line, 2);
                if (count($parts) !== 2 || trim($parts[0]) === '' || trim($parts[1]) === '') {
                    throw new RuntimeException('Enter each FAQ as question | answer, one per line.');
                }
            }
        }
        $priceParts = explode('.', $price);
        $paise = (int) $priceParts[0] * 100 + (int) str_pad($priceParts[1] ?? '', 2, '0');
        $db->beginTransaction();
        $existingStock = lock_product_stock($db, $id);
        $originalStock = $_POST['original_stock'] ?? null;
        if (($existingStock !== false && (!is_string($originalStock) || $originalStock !== (string) $existingStock)) || ($existingStock === false && $originalStock !== null)) {
            $db->rollBack();
            throw new RuntimeException('The product or its stock changed. Reload the page before saving.');
        }
        $currentVariants = json_encode(product_variants($db, $id, true), JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
        if ($variantSnapshot !== $currentVariants) {
            $db->rollBack();
            throw new RuntimeException('The product sizes or their stock changed. Reload the page before saving.');
        }
        if ($existingStock !== false) {
            $previous = find_product($db, $id);
            save_product_field_options($db, $previous['category'], $previous['tag'], $previous['filters']);
        }
        save_product($db, [$id, $name, $category, $description, $paise, (int) $discount, $tag, $image, $filters, (int) $stock, isset($_POST['active']) ? 1 : 0, $details['gallery_urls'], $details['highlights'], $details['specifications'], $details['usage_details'], $details['return_policy'], $details['faq']]);
        save_variants($db, $id, $variants);
        save_product_field_options($db, $category, $tag, $filters);
        $db->commit();
        redirect('products.php', 'Product saved.');
    }
    if (isset($_GET['edit'])) {
        $editing = find_product($db, (string) $_GET['edit']);
        if ($editing) {
            $existingVariants = product_variants($db, $editing['id']);
            $variantSnapshot = json_encode($existingVariants, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
            $activeVariants = array_filter($existingVariants, static fn(array $variant): bool => (bool) $variant['active']);
            $archivedVariants = array_filter($existingVariants, static fn(array $variant): bool => !$variant['active']);
            $variantLines = implode("\n", array_map(static fn(array $variant): string => $variant['name'] . ' | ' . $variant['stock'], $activeVariants));
        }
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

require __DIR__ . '/../../templates/admin/add-product.php';
