<?php render_header('Delivery estimates', 'delivery.php', $error, take_notice()); ?>
<p class="text-muted">Set estimated delivery days for individual PIN codes. These estimates are not delivery guarantees.</p>
<form method="post" class="card card-body mb-4">
  <input type="hidden" name="csrf" value="<?= h($_SESSION['csrf']) ?>">
  <input type="hidden" name="action" value="save">
  <div class="row g-3 align-items-end">
    <div class="col-md-4"><label class="form-label" for="pincode">PIN code</label><input class="form-control" id="pincode" name="pincode" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required></div>
    <div class="col-md-3"><label class="form-label" for="min_days">Minimum days</label><input class="form-control" id="min_days" name="min_days" type="number" min="0" max="90" required></div>
    <div class="col-md-3"><label class="form-label" for="max_days">Maximum days</label><input class="form-control" id="max_days" name="max_days" type="number" min="0" max="90" required></div>
    <div class="col-md-2"><button class="btn btn-dark w-100">Save</button></div>
  </div>
</form>
<?php if (!$rules): ?><p>No delivery estimates configured.</p><?php else: ?>
<div class="table-responsive"><table class="table">
  <thead><tr><th>PIN code</th><th>Estimated days</th><th></th></tr></thead><tbody>
  <?php foreach ($rules as $rule): ?>
  <tr><td><?= h($rule['pincode']) ?></td><td><?= h($rule['min_days']) ?>–<?= h($rule['max_days']) ?></td><td>
    <form method="post"><input type="hidden" name="csrf" value="<?= h($_SESSION['csrf']) ?>"><input type="hidden" name="action" value="delete"><input type="hidden" name="pincode" value="<?= h($rule['pincode']) ?>"><button class="btn btn-sm btn-outline-danger" aria-label="Remove estimate for <?= h($rule['pincode']) ?>">Remove</button></form>
  </td></tr>
  <?php endforeach ?>
  </tbody></table></div>
<?php endif; render_footer(); ?>
