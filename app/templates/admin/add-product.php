<?php
render_header($isEdit ? 'Edit product' : 'Add product', 'add-product.php', $error, take_notice());
$fields = ['id' => 'ID (lowercase letters, numbers, hyphens)', 'name' => 'Name', 'category' => 'Category', 'description' => 'Description', 'tag' => 'Badge', 'image' => 'Image URL', 'filters' => 'Filter IDs (comma-separated)', 'price' => 'Regular price in INR', 'stock' => 'Stock'];
$selectedFilters = $old['filter_ids'] ?? explode(',', (string) ($values['filters'] ?? ''));
if (!is_array($selectedFilters)) $selectedFilters = [];
?>
<style>
  .product-combobox { position: relative; }
  .product-combobox__list { position: absolute; z-index: 20; top: 100%; left: 0; right: 0; max-height: 15rem; overflow-y: auto; background: #fff; border: 1px solid #ced4da; border-radius: .375rem; box-shadow: 0 .25rem .5rem rgba(0, 0, 0, .12); }
  .product-combobox__option { padding: .5rem .75rem; cursor: pointer; }
  .product-combobox__option:hover, .product-combobox__option.is-active { background: #e9f5f1; }
  .product-combobox__option[aria-selected="true"] { font-weight: 600; }
  .product-combobox__selected { display: flex; flex-wrap: wrap; gap: .35rem; margin-bottom: .35rem; }
  .product-combobox__selected:empty { display: none; }
  .product-combobox__chip { border: 1px solid #ced4da; border-radius: 1rem; background: #f8f9fa; padding: .2rem .55rem; }
</style>
<section class="card card-body">
<form method="post" class="row g-3" autocomplete="off">
<input type="hidden" name="csrf" value="<?= h($_SESSION['csrf']) ?>">
<input type="hidden" name="original_variants" value="<?= h($variantSnapshot) ?>">
<?php if ($isEdit): ?><input type="hidden" name="original_stock" value="<?= h($old['original_stock'] ?? $editing['stock'] ?? '') ?>"><?php endif ?>
<?php foreach ($fields as $field => $label): ?>
<?php if ($field === 'id'): ?>
<div class="col-md-6">
  <label class="form-label" for="product-choice">Product ID</label>
  <select class="form-select" id="product-choice" data-searchable data-url="<?= h(admin_url('add-product.php')) ?>">
    <option value="__new__" <?= !$isEdit ? 'selected' : '' ?>>+ New product</option>
    <?php foreach ($productChoices as $choice): ?><option value="<?= h($choice['id']) ?>" <?= $isEdit && ($editing['id'] ?? '') === $choice['id'] ? 'selected' : '' ?>><?= h($choice['id'] . ' — ' . $choice['name']) ?></option><?php endforeach ?>
  </select>
  <label class="form-label mt-2" for="id">Product ID (lowercase letters, numbers, hyphens)</label>
  <input class="form-control" id="id" name="id" value="<?= h($values['id'] ?? '') ?>" required <?= $isEdit ? 'readonly' : '' ?>>
</div>
<?php elseif ($field === 'category' || $field === 'tag'): ?>
<?php $choiceValue = $old ? (string) ($old[$field] ?? '') : (($values[$field] ?? '') === '' ? '' : 'existing:' . $values[$field]); $newValue = (string) ($old['new_' . $field] ?? ''); ?>
<div class="col-md-6">
  <label class="form-label" for="<?= h($field) ?>"><?= h($label) ?></label>
  <select class="form-select" id="<?= h($field) ?>" name="<?= h($field) ?>" data-searchable data-new-field="new_<?= h($field) ?>" <?= $field === 'category' ? 'required' : '' ?>>
    <option value="__new__" <?= $choiceValue === '__new__' ? 'selected' : '' ?>>+ New <?= h(strtolower($label)) ?></option>
    <option value="" <?= $choiceValue === '' ? 'selected' : '' ?>><?= $field === 'tag' ? 'No badge' : 'Choose a category' ?></option>
    <?php foreach ($optionLists[$field] as $option): ?><option value="existing:<?= h($option) ?>" <?= $choiceValue === 'existing:' . $option || $choiceValue === $option ? 'selected' : '' ?>><?= h($option) ?></option><?php endforeach ?>
  </select>
  <div class="mt-2" id="new_<?= h($field) ?>_group" <?= $choiceValue === '__new__' ? '' : 'hidden' ?>><label class="form-label" for="new_<?= h($field) ?>">New <?= h(strtolower($label)) ?></label><input class="form-control" id="new_<?= h($field) ?>" name="new_<?= h($field) ?>" maxlength="<?= $field === 'category' ? '100' : '50' ?>" value="<?= h($newValue) ?>" <?= $choiceValue === '__new__' ? 'required' : '' ?>></div>
</div>
<?php elseif ($field === 'filters'): ?>
<div class="col-md-6">
  <label class="form-label" for="filter_ids">Filter IDs</label>
  <select class="form-select" id="filter_ids" name="filter_ids[]" multiple size="5" required data-searchable data-new-field="new_filter">
    <option value="__new__" <?= in_array('__new__', $selectedFilters, true) ? 'selected' : '' ?>>+ New filter ID</option>
    <?php foreach ($optionLists['filter'] as $option): ?><option value="<?= h($option) ?>" <?= in_array($option, $selectedFilters, true) ? 'selected' : '' ?>><?= h($option) ?></option><?php endforeach ?>
  </select>
  <div class="form-text">Select one or more IDs. New IDs do not create storefront menus. <noscript>Hold Ctrl or Command to select multiple IDs.</noscript></div>
  <div class="mt-2" id="new_filter_group" <?= in_array('__new__', $selectedFilters, true) ? '' : 'hidden' ?>><label class="form-label" for="new_filter">New filter ID</label><input class="form-control" id="new_filter" name="new_filter" maxlength="4000" pattern="[a-z0-9\-]+" value="<?= h($old['new_filter'] ?? '') ?>" <?= in_array('__new__', $selectedFilters, true) ? 'required' : '' ?>><div class="form-text">Use lowercase letters, numbers and hyphens.</div></div>
</div>
<?php else: ?>
<div class="col-md-6"><label class="form-label" for="<?= h($field) ?>"><?= h($label) ?></label><input class="form-control" id="<?= h($field) ?>" name="<?= h($field) ?>" value="<?= h($values[$field] ?? '') ?>" <?= $field === 'description' ? '' : 'required' ?>></div>
<?php endif ?>
<?php endforeach ?>
<div class="col-md-6"><label class="form-label" for="discount_percent">Offer discount (%)</label><input class="form-control" id="discount_percent" name="discount_percent" type="number" min="0" max="100" step="1" value="<?= h($values['discount_percent'] ?? '0') ?>" required><div class="form-text">Use 0 for no offer. The discount applies to the regular price.</div></div>
<div class="col-12"><label class="form-label" for="variants_text">Sizes and stock</label><textarea class="form-control" id="variants_text" name="variants_text" rows="3"><?= h($variantLines) ?></textarea><div class="form-text">One size per line, for example: Small | 5. All sizes share the product price. Leave empty to use the product stock above. Removed sizes are kept for order history.</div></div>
<?php if ($archivedVariants): ?><div class="col-12"><p class="small text-muted mb-0">Archived sizes (including stock restored by cancellations): <?= h(implode(', ', array_map(static fn(array $variant): string => $variant['name'] . ': ' . $variant['stock'], $archivedVariants))) ?>. Add a size above to reactivate it, using the desired stock.</p></div><?php endif ?>
<?php foreach (['gallery_urls' => 'Additional image URLs (one per line)', 'highlights' => 'Highlights (one per line)', 'specifications' => 'Product specifications', 'usage_details' => 'How to use', 'return_policy' => 'Return policy', 'faq' => 'FAQs (question | answer, one per line)'] as $field => $label): ?>
<div class="col-md-6"><label class="form-label" for="<?= h($field) ?>"><?= h($label) ?></label><textarea class="form-control" id="<?= h($field) ?>" name="<?= h($field) ?>" rows="3" maxlength="8000"><?= h($values[$field] ?? '') ?></textarea></div>
<?php endforeach ?>
<div class="col-12"><label><input type="checkbox" name="active" <?= $active ? 'checked' : '' ?>> Visible in store</label></div>
<div class="col-12 d-flex gap-2"><button class="btn btn-dark">Save product</button><a class="btn btn-outline-secondary" href="<?= h(admin_url('products.php')) ?>">Cancel</a></div>
</form></section>
<script src="../app/static/js/admin-product.js" defer></script>
<?php render_footer();
