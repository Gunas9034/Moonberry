# Moon Berry

A lightweight, responsive storefront prototype for baby and family essentials.
The site uses Bootstrap 5 and vanilla JavaScript, with no build step. Bootstrap
is loaded from a CDN, with a small inline style for submenu highlighting.

## Run locally

From the project directory, run:

```shell
python -m http.server 8000
```

Open `http://localhost:8000` in a browser. Product information and prices in
`app.js` are sample catalog data. The shopping bag is saved in the browser;
checkout and payment processing are not connected.

Update the `products` array in `app.js` to manage the catalog. Product and
lifestyle photos are loaded from Unsplash. Bootstrap and these photos require
an internet connection.

The `menu` array in `app.js` defines navigation and collection links. Add
submenu entries to an item's `children` array and include their filter IDs in
the corresponding products' `filters` arrays. On desktop, hovering over a menu
opens its submenu; menus also support click and keyboard interaction. On mobile,
the menu opens as a scrollable full-screen panel with shop-by-age and social links.

Products can be opened from their cards, sorted and added to a browser-local
bag. Categories without sample products show an empty state. Accounts, orders
and payments are not connected; this is not a live store.
