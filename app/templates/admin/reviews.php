<?php render_header('Reviews', 'reviews.php', $error, take_notice()); ?>
<p class="text-muted">Showing the latest 200 reviews, with pending reviews first. Only approved reviews appear in the store.</p>
<?php if (!$reviews): ?><p>No reviews found.</p><?php endif ?>
<?php foreach ($reviews as $review): ?>
<article class="card card-body mb-3">
  <div class="d-flex flex-wrap justify-content-between gap-2">
    <h2 class="h6 mb-1"><?= h($review['product_name']) ?></h2>
    <span class="badge text-bg-secondary"><?= h(ucfirst($review['status'])) ?></span>
  </div>
  <p class="small text-muted mb-2"><?= h($review['reviewer_name']) ?> · <?= h($review['rating']) ?>/5 · <?= h($review['created_at']) ?></p>
  <p style="white-space: pre-line"><?= h($review['review_text']) ?></p>
  <form method="post" class="d-flex gap-2">
    <input type="hidden" name="csrf" value="<?= h($_SESSION['csrf']) ?>">
    <input type="hidden" name="review_id" value="<?= h($review['id']) ?>">
    <button class="btn btn-sm btn-success" name="status" value="approved" <?= $review['status'] === 'approved' ? 'disabled' : '' ?>>Approve</button>
    <button class="btn btn-sm btn-outline-danger" name="status" value="rejected" <?= $review['status'] === 'rejected' ? 'disabled' : '' ?>>Reject</button>
  </form>
</article>
<?php endforeach ?>
<?php render_footer(); ?>
