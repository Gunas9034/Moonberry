<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title><?= h($title) ?> | Moon Berry Admin</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/tabulator-tables@6.3.1/dist/css/tabulator_bootstrap5.min.css"></head>
<body class="bg-light">
<nav class="navbar navbar-expand-md navbar-dark bg-dark"><div class="container">
<a class="navbar-brand" href="<?= h(admin_url('index.php')) ?>">Moon Berry Admin</a>
<?php if ($signedIn): ?>
<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#admin-nav" aria-controls="admin-nav" aria-expanded="false" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>
<div class="collapse navbar-collapse" id="admin-nav">
<ul class="navbar-nav me-auto">
<?php foreach ($links as $page => $label): ?><li class="nav-item"><a class="nav-link<?= $active === $page ? ' active' : '' ?>"<?= $active === $page ? ' aria-current="page"' : '' ?> href="<?= h(admin_url($page)) ?>"><?= h($label) ?></a></li><?php endforeach ?>
<li class="nav-item"><a class="nav-link" href="../">Storefront</a></li>
</ul>
<form method="post" action="<?= h(admin_url('index.php')) ?>" class="d-flex"><input type="hidden" name="csrf" value="<?= h($_SESSION['csrf']) ?>"><input type="hidden" name="action" value="logout"><button class="btn btn-outline-light btn-sm">Sign out</button></form>
</div>
<?php endif ?>
</div></nav>
<main class="container py-4">
<h1 class="h3 mb-4"><?= h($title) ?></h1>
<?php if ($error): ?><div class="alert alert-danger" role="alert"><?= h($error) ?></div><?php endif ?>
<?php if ($notice): ?><div class="alert alert-success" role="status"><?= h($notice) ?></div><?php endif ?>
