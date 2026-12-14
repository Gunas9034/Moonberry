# Moon Berry

A storefront with a PHP/MySQL backend for product inventory and orders, plus
an admin page. It uses Bootstrap 5 and vanilla JavaScript; there is no build
step. The storefront keeps the shopping bag in the browser. Orders are saved
in MySQL and do not collect payment or automatically calculate shipping.

## Project structure

- `index.php`: storefront entry point; `index.html` redirects old links.
- `app/views/`: admin and API request handlers.
- `app/templates/`: storefront and admin presentation.
- `app/models/`: database connection and SQL operations.
- `app/static/`: browser application code.
- `admin/` and `api/`: public entry points for the existing URLs.
- `database/`: database setup files and local MariaDB data, when used.
- `assets/`: existing public image URLs; `tests/`: integration checks.

Existing `index.html` links redirect to the storefront, preserving their
query string and fragment. MariaDB/MySQL stores live data; SQL files are only
used for setup or manual backups. The app does not export customer data to an
SQL file after each change.
An existing `database/moonberry.sql` is now a stale snapshot and may contain
private customer data; secure it and do not use it as an up-to-date backup.
Arrange regular, access-restricted database backups separately.

For an existing installation, back up the database before upgrading. Apply
`database/migrations/001_product_discounts.sql` once if it has not already
been applied, then apply `database/migrations/002_product_details.sql` and
`database/migrations/003_product_field_options.sql` once, in order.
Do not apply these migrations to a new database created with the current
`database/schema.sql`. Existing products retain their prices and stock, and
existing order items retain their original quantities and prices.

## Hostinger MCP

The workspace includes a remote Hostinger MCP server configuration for Copilot.
In VS Code, open **Chat: Open Customizations**, select **MCP Servers**, and
start or authenticate the Hostinger server. Complete the Hostinger OAuth prompt
in your browser. Review tool requests before approving actions; the server can
manage Hostinger resources. No API token needs to be saved in the project.

## Setup

1. Use PHP 8.0 or later with PDO MySQL and a MySQL-compatible database with
   InnoDB. For a new installation, create an empty database and user in
   Hostinger, then import `database/schema.sql` into that database using
   phpMyAdmin. Do not import it into an existing installation. Optionally import
   `database/sample-products.sql` once for the original sample catalog.
   The sample products start out of stock; edit their details and inventory
   before selling them.
2. Copy `database/config.example.php` to a secure location outside the web
   root and fill in the database connection details. Set `MOONBERRY_CONFIG`
   to its absolute path. Alternatively, use `database/moonberry-config.php`
   only when web access to the entire `database/` directory is denied.
   Never commit or share the populated file.
3. Do not upload the local `database/data/` directory, local credentials, or
   old database snapshots. Configure the web server to deny access to
   `database/`, `app/models/`, `app/views/` and `app/templates/` before
   uploading, and enable HTTPS. The included
   `.htaccess` files do this on Apache when overrides are enabled; other
   servers need equivalent rules. Never expose the MariaDB data directory.
   With SSH access,
   from the site root run `php admin/create-admin.php YOUR_USERNAME`. Enter a
   strong password when prompted; input may be visible in the terminal.
   Open `/admin/` over HTTPS to sign in. The admin has separate pages, all
   linked from the top menu: Dashboard, Add product (`add-product.php`, also
   used for editing), Products, Orders, Reviews and Delivery.
   Saving a product redirects to the Products page. The tables use Tabulator
   (loaded from a CDN) with sorting, filtering and pagination.
4. On the product editor, choose an existing product ID to edit it or select
   New product to create one. Click a dropdown and type to search categories,
   badges and filter IDs, or select New to enter a value; new values are
   saved with the product. Select multiple filter IDs individually. Filters corresponding to
   the IDs in `menu` and `ageMenu` in `app/static/js/app.js` connect products
   to existing storefront menus; adding a filter does not create a menu.
   Product IDs cannot be changed after creation. Hide a product instead of
   deleting it to retain order history. Set an offer discount from 0 to 100%
   when adding or editing a product; 0 disables the offer. Sale prices are
   rounded to the nearest paise, and checkout rechecks the current sale price.

## Homepage hero

The homepage hero rotates through three images every five seconds. Edit
`site.hero.images` in `app/static/js/app.js` to change them. Visitors can use
the arrows or swipe and drag to navigate; automatic rotation is disabled when
reduced motion is requested.

## Product details

The product editor accepts up to 10 additional image URLs, highlights,
specifications, usage instructions, a return policy and FAQs. Optional
fields are shown only when provided. Add sizes as `name | stock`, one per
line; sizes share the product price and use independent inventory. Without
sizes, the ordinary product stock is used. Size names and prices are saved
with orders. Removed sizes are archived so cancellations can restore their
stock; the editor shows archived stock when editing the product.

Visitors may submit reviews with a name and rating. Reviews appear only after
approval on the Reviews page; rejected reviews remain hidden. Review
submissions are rate-limited per network address. Set exact six-digit PIN
codes and estimated delivery-day ranges on the Delivery page. These rules
are not displayed on product pages, and estimates are not guarantees or shipping charges.

For local development on Windows, everything lives inside this folder: the
MariaDB data is in `database/data/` and the connection settings are in
`database/moonberry-config.php` (both git-ignored). Run `.\start.ps1` to start
the database and the PHP server, then open `http://localhost:8000`. To move the
project, copy the whole folder (stop MariaDB first). Config lookup order: the
`MOONBERRY_CONFIG` environment variable, then `database/moonberry-config.php`.
Stop any server already using port 8000 before running `.\start.ps1`. Do not
use a static server such as Python's `http.server`: it cannot execute PHP and
may expose PHP source and database credentials to anyone who can reach it.

## Orders

The server checks prices and inventory and deducts stock when an order is
submitted. Admins can update order status; cancelling restores stock and is
irreversible. The sales overview is the value of non-cancelled orders, not
revenue received. There are no customer accounts, payment processing, email
notifications, tax or shipping calculations. Review orders in the admin and
arrange fulfilment and payment separately.

Before accepting real orders, verify the site on your hosting environment,
replace sample catalog content, secure HTTPS and backups, and add appropriate
privacy, order confirmation and operational procedures. Product and lifestyle
photos use Unsplash; Bootstrap and these photos require an internet connection.

## Integration checks

Only against a dedicated test database, import both SQL files, give the sample
`langot` product at least two units of stock, create a test admin, and run the
PHP server with `php -S localhost:8000 -t . router.php`. Set
`MOONBERRY_TEST_URL` (including a trailing slash),
`MOONBERRY_TEST_ADMIN` and `MOONBERRY_TEST_PASSWORD` in the environment, then
run `node tests/integration.mjs`. The test creates and cancels an order; never
run it against live customer data.
