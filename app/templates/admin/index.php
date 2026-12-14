<?php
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
