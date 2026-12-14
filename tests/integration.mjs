import assert from 'node:assert/strict';

const base = process.env.MOONBERRY_TEST_URL;
const username = process.env.MOONBERRY_TEST_ADMIN;
const password = process.env.MOONBERRY_TEST_PASSWORD;
if (!base || !username || !password) {
  throw new Error('Set MOONBERRY_TEST_URL, MOONBERRY_TEST_ADMIN and MOONBERRY_TEST_PASSWORD for an isolated test database.');
}

let cookie = '';
async function request(path, options = {}) {
  const headers = { ...options.headers };
  if (cookie) headers.Cookie = cookie;
  const response = await fetch(new URL(path, base), { ...options, headers, redirect: 'manual' });
  const setCookie = response.headers.get('set-cookie');
  if (setCookie) cookie = setCookie.split(';')[0];
  return response;
}
async function catalog() {
  const response = await request('api/products.php');
  assert.equal(response.status, 200);
  return (await response.json()).products;
}
function product(products) {
  const item = products.find(entry => entry.id === 'langot');
  assert.ok(item && item.stock >= 2, 'The sample langot must have at least two items in stock.');
  return item;
}
async function postOrder(body) {
  return request('api/orders.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
}
async function adminPost(body, path = 'admin/') {
  return request(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(body)
  });
}
function csrf(html) {
  const token = html.match(/name="csrf" value="([^"]+)"/);
  assert.ok(token, 'Admin form should contain a CSRF token.');
  return token[1];
}

const initial = product(await catalog());
const order = {
  name: 'Test Customer', email: 'test@example.invalid', phone: '123456789',
  address: 'Test address', items: { langot: 2 },
  prices: { langot: Math.round(initial.price * 100) }
};
let response = await postOrder(order);
assert.equal(response.status, 201);
const orderId = (await response.json()).orderId;
assert.equal((await catalog()).find(entry => entry.id === 'langot').stock, initial.stock - 2);

response = await postOrder({ ...order, prices: { langot: -1 } });
assert.equal(response.status, 409);
response = await postOrder({ ...order, items: { langot: initial.stock + 1 } });
assert.equal(response.status, 409);
assert.equal((await catalog()).find(entry => entry.id === 'langot').stock, initial.stock - 2);

response = await request('admin/');
let token = csrf(await response.text());
response = await adminPost({ action: 'login', csrf: token, username, password });
assert.equal(response.status, 302);
response = await request('admin/');
const adminHtml = await response.text();
assert.match(adminHtml, /Sales overview/);
token = csrf(adminHtml);
response = await adminPost({ action: 'status', csrf: token, order_id: orderId, status: 'cancelled' }, 'admin/orders.php');
assert.match(await response.text(), /Order updated/);
assert.equal((await catalog()).find(entry => entry.id === 'langot').stock, initial.stock);
response = await adminPost({ action: 'status', csrf: token, order_id: orderId, status: 'cancelled' }, 'admin/orders.php');
assert.match(await response.text(), /Order updated/);
assert.equal((await catalog()).find(entry => entry.id === 'langot').stock, initial.stock);
response = await adminPost({ action: 'status', csrf: token, order_id: orderId, status: 'pending' }, 'admin/orders.php');
assert.match(await response.text(), /cannot be reopened/);
response = await adminPost({ action: 'status', csrf: 'invalid', order_id: orderId, status: 'pending' }, 'admin/orders.php');
assert.match(await response.text(), /form expired/);

const edit = {
  action: 'product', csrf: token, id: initial.id, name: 'Updated test product',
  category: initial.category, description: initial.description, tag: initial.tag,
  image: initial.image, filters: initial.filters.join(','), price: initial.price,
  stock: initial.stock, active: 'on'
};
response = await adminPost({ ...edit, original_stock: initial.stock + 1 }, 'admin/add-product.php');
assert.match(await response.text(), /stock changed/);
assert.equal((await catalog()).find(entry => entry.id === 'langot').name, initial.name);
response = await adminPost({ ...edit, original_stock: initial.stock }, 'admin/add-product.php');
assert.match(await response.text(), /Product saved/);
assert.equal((await catalog()).find(entry => entry.id === 'langot').name, edit.name);
response = await adminPost({ ...edit, name: initial.name, original_stock: initial.stock }, 'admin/add-product.php');
assert.match(await response.text(), /Product saved/);
console.log('Integration checks passed.');
