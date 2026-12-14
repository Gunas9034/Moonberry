# Moon Berry

A storefront with a PHP/MySQL backend for product inventory and orders, plus
an admin page. It uses Bootstrap 5 and vanilla JavaScript; there is no build
step. The storefront keeps the shopping bag in the browser. Orders are saved
in MySQL and do not collect payment or automatically calculate shipping.

## Hostinger MCP

The workspace includes a remote Hostinger MCP server configuration for Copilot.
In VS Code, open **Chat: Open Customizations**, select **MCP Servers**, and
start or authenticate the Hostinger server. Complete the Hostinger OAuth prompt
in your browser. Review tool requests before approving actions; the server can
manage Hostinger resources. No API token needs to be saved in the project.

## Setup

1. Use PHP 8.0 or later with PDO MySQL and a MySQL-compatible database with
   InnoDB. Create a database and user in Hostinger, then import
   `database/moonberry.sql` (creates the `moonberry` database and its tables;
   on Hostinger, where the database already exists, remove the first two lines)
   using phpMyAdmin. Optionally import
   `database/sample-products.sql` once for the original sample catalog.
   The sample products start out of stock; edit their details and inventory
   before selling them.
2. Copy `database/config.example.php` to `database/moonberry-config.php`
   (blocked from web access by `database/.htaccess` on Apache). Fill in the
   database connection details there and restrict file access. Never commit or
   share the populated file. Alternatively, set the `MOONBERRY_CONFIG`
   environment variable to an absolute path outside the web root.
3. Upload the site files to the web root and enable HTTPS. With SSH access,
   from the site root run `php admin/create-admin.php YOUR_USERNAME`. Enter a
   strong password when prompted; input may be visible in the terminal.
   Open `/admin/` over HTTPS to sign in. The admin has separate pages, all
   linked from the top menu: Dashboard, Add product (`add-product.php`, also
   used for editing), Products (`products.php`) and Orders (`orders.php`).
   Saving a product redirects to the Products page. The tables use Tabulator
   (loaded from a CDN) with sorting, filtering and pagination.
4. Product filter IDs correspond to the IDs in the `menu` and `ageMenu` arrays
   in `app.js`; use comma-separated IDs without spaces when editing a product.
   Product IDs cannot be changed after creation. Hide a product instead of
   deleting it to retain order history.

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
PHP server. Set `MOONBERRY_TEST_URL` (including a trailing slash),
`MOONBERRY_TEST_ADMIN` and `MOONBERRY_TEST_PASSWORD` in the environment, then
run `node tests/integration.mjs`. The test creates and cancels an order; never
run it against live customer data.
