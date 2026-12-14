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
  const body = await response.text();
  return { status: response.status, text: async () => body, json: async () => JSON.parse(body) };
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
function hiddenValue(html, name) {
  const match = html.match(new RegExp(`name="${name}" value="([^"]*)"`));
  assert.ok(match, `${name} field should exist`);
  return match[1].replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}

let response = await request('index.php');
assert.equal(response.status, 200);
assert.match(await response.text(), /app\/static\/js\/app\.js/);
response = await request('app/static/js/app.js');
assert.equal(response.status, 200);
response = await request('index.html');
assert.match(await response.text(), /location\.search \+ location\.hash/);

for (const path of ['database/schema.sql', 'app/models/products.php', 'app/views/admin/index.php', 'app/templates/storefront.html']) {
  const protectedResponse = await request(path);
  assert.ok([403, 404].includes(protectedResponse.status), `${path} must not be publicly accessible`);
}

const initial = product(await catalog());
const order = {
  name: 'Test Customer', email: 'test@example.invalid', phone: '123456789',
  address: 'Test address', items: { langot: 2 },
  prices: { langot: Math.round(initial.price * 100) }
};
response = await postOrder(order);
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
response = await request('admin/add-product.php');
const addHtml = await response.text();
assert.match(addHtml, /id="product-choice"/);
assert.ok(addHtml.includes(`existing:${initial.category.replaceAll('&', '&amp;')}`));
assert.ok(addHtml.includes(`value="${initial.filters[0]}"`));
const dropdownProduct = new URLSearchParams({
  csrf: token, id: 'dropdown-test', name: 'Dropdown test', category: '__new__',
  new_category: 'Dropdown test category', tag: '__new__', new_tag: 'Dropdown test badge',
  image: initial.image, description: 'Test', price: '12.00', discount_percent: '0',
  stock: '3', active: 'on', new_filter: 'dropdown-test-filter'
});
dropdownProduct.append('filter_ids[]', initial.filters[0]);
dropdownProduct.append('filter_ids[]', '__new__');
const invalidDropdownProduct = new URLSearchParams(dropdownProduct);
invalidDropdownProduct.set('price', 'invalid');
response = await adminPost(invalidDropdownProduct, 'admin/add-product.php');
assert.match(await response.text(), /Check the product fields/);
response = await request('admin/add-product.php');
assert.doesNotMatch(await response.text(), /Dropdown test category|Dropdown test badge|dropdown-test-filter/);
response = await adminPost(dropdownProduct, 'admin/add-product.php');
assert.equal(response.status, 302);
let dropdownItem = (await catalog()).find(entry => entry.id === 'dropdown-test');
assert.equal(dropdownItem.category, 'Dropdown test category');
assert.equal(dropdownItem.tag, 'Dropdown test badge');
assert.deepEqual(dropdownItem.filters, [initial.filters[0], 'dropdown-test-filter']);
response = await request('admin/add-product.php?edit=dropdown-test');
const dropdownEdit = await response.text();
assert.match(dropdownEdit, /existing:Dropdown test category/);
assert.match(dropdownEdit, /existing:Dropdown test badge/);
assert.match(dropdownEdit, /value="dropdown-test-filter" selected/);
response = await adminPost({
  csrf: token, id: 'dropdown-test', name: 'Dropdown test', category: initial.category,
  tag: '', image: initial.image, description: 'Test', price: '12.00', discount_percent: '0',
  stock: '3', original_stock: '3', original_variants: '[]', filters: initial.filters[0], active: 'on'
}, 'admin/add-product.php');
assert.equal(response.status, 302);
response = await request('admin/add-product.php');
const reusableOptions = await response.text();
assert.match(reusableOptions, /existing:Dropdown test category/);
assert.match(reusableOptions, /existing:Dropdown test badge/);
assert.match(reusableOptions, /value="dropdown-test-filter"/);
response = await request('admin/add-product.php?edit=langot');
const editHtml = await response.text();
assert.match(editHtml, /name="discount_percent"/);
assert.match(editHtml, /name="stock"/);
response = await adminPost({ action: 'status', csrf: token, order_id: orderId, status: 'cancelled' }, 'admin/orders.php');
assert.equal(response.status, 302);
response = await request('admin/orders.php');
assert.match(await response.text(), /Order updated/);
assert.equal((await catalog()).find(entry => entry.id === 'langot').stock, initial.stock);
response = await adminPost({ action: 'status', csrf: token, order_id: orderId, status: 'cancelled' }, 'admin/orders.php');
assert.equal(response.status, 302);
response = await request('admin/orders.php');
assert.match(await response.text(), /Order updated/);
assert.equal((await catalog()).find(entry => entry.id === 'langot').stock, initial.stock);
response = await adminPost({ action: 'status', csrf: token, order_id: orderId, status: 'pending' }, 'admin/orders.php');
assert.match(await response.text(), /cannot be reopened/);
response = await adminPost({ action: 'status', csrf: 'invalid', order_id: orderId, status: 'pending' }, 'admin/orders.php');
assert.match(await response.text(), /form expired/);

const edit = {
  action: 'product', csrf: token, id: initial.id, name: 'Updated test product',
  category: initial.category, description: initial.description, tag: initial.tag,
  image: initial.image, filters: initial.filters.join(','), price: initial.originalPrice,
  discount_percent: initial.discountPercent,
  stock: initial.stock, active: 'on'
};
response = await adminPost({ ...edit, original_stock: initial.stock + 1 }, 'admin/add-product.php');
assert.match(await response.text(), /stock changed/);
assert.equal((await catalog()).find(entry => entry.id === 'langot').name, initial.name);
response = await adminPost({ ...edit, original_stock: initial.stock }, 'admin/add-product.php');
assert.equal(response.status, 302);
response = await request('admin/products.php');
assert.match(await response.text(), /Product saved/);
assert.equal((await catalog()).find(entry => entry.id === 'langot').name, edit.name);

for (const discount of ['-1', '101', '2.5']) {
  response = await adminPost({ ...edit, discount_percent: discount, original_stock: initial.stock }, 'admin/add-product.php');
  assert.match(await response.text(), /whole-number offer/);
}
response = await adminPost({ ...edit, price: '349.01', discount_percent: 50, original_stock: initial.stock }, 'admin/add-product.php');
assert.equal(response.status, 302);
response = await request('admin/products.php');
const productList = await response.text();
assert.match(productList, /"discount":50/);
assert.match(productList, /"salePrice":174\.51/);
let discounted = (await catalog()).find(entry => entry.id === 'langot');
assert.equal(discounted.originalPrice, 349.01);
assert.equal(discounted.discountPercent, 50);
assert.equal(discounted.price, 174.51);
response = await postOrder(order);
assert.equal(response.status, 409);
response = await postOrder({ ...order, prices: { langot: 17451 } });
assert.equal(response.status, 201);
const discountedOrderId = (await response.json()).orderId;
response = await request('admin/orders.php');
const ordersHtml = await response.text();
assert.match(ordersHtml, /174\.51/);
assert.match(ordersHtml, /349\.02/);
response = await adminPost({ action: 'status', csrf: token, order_id: discountedOrderId, status: 'cancelled' }, 'admin/orders.php');
assert.equal(response.status, 302);
assert.equal((await catalog()).find(entry => entry.id === 'langot').stock, initial.stock);

response = await adminPost({ ...edit, price: '349.01', discount_percent: 100, original_stock: initial.stock }, 'admin/add-product.php');
assert.equal(response.status, 302);
discounted = (await catalog()).find(entry => entry.id === 'langot');
assert.equal(discounted.price, 0);
response = await postOrder({ ...order, prices: { langot: 0 } });
assert.equal(response.status, 201);
const freeOrderId = (await response.json()).orderId;
response = await adminPost({ action: 'status', csrf: token, order_id: freeOrderId, status: 'cancelled' }, 'admin/orders.php');
assert.equal(response.status, 302);
assert.equal((await catalog()).find(entry => entry.id === 'langot').stock, initial.stock);

response = await adminPost({ ...edit, name: initial.name, original_stock: initial.stock }, 'admin/add-product.php');
assert.equal(response.status, 302);
response = await request('admin/products.php');
assert.match(await response.text(), /Product saved/);
discounted = (await catalog()).find(entry => entry.id === 'langot');
assert.equal(discounted.price, initial.price);
assert.equal(discounted.discountPercent, initial.discountPercent);

response = await request('admin/add-product.php?edit=langot');
let variantSnapshot = hiddenValue(await response.text(), 'original_variants');
const details = {
  ...edit, name: initial.name, original_stock: initial.stock, original_variants: variantSnapshot,
  variants_text: 'Small | 2\nLarge | 3', gallery_urls: 'https://example.invalid/extra.jpg',
  highlights: 'Soft material\nEasy care', specifications: 'Cotton', usage_details: 'Wash gently',
  return_policy: 'Contact the store', faq: 'What is included? | One item'
};
response = await adminPost({ ...details, variants_text: 'Café | 2\nCafe | 3' }, 'admin/add-product.php');
assert.match(await response.text(), /distinct name/);
assert.equal((await catalog()).find(entry => entry.id === 'langot').variants.length, 0);
response = await adminPost(details, 'admin/add-product.php');
assert.equal(response.status, 302);
let sized = (await catalog()).find(entry => entry.id === 'langot');
assert.equal(sized.stock, 5);
assert.deepEqual(sized.variants.map(item => [item.name, item.stock]), [['Small', 2], ['Large', 3]]);
assert.deepEqual(sized.gallery, ['https://example.invalid/extra.jpg']);
assert.equal(sized.specifications, 'Cotton');
const smallKey = `langot:${sized.variants[0].id}`;
const largeKey = `langot:${sized.variants[1].id}`;
response = await postOrder(order);
assert.equal(response.status, 409);
const variantOrder = { ...order, items: { [smallKey]: 1, [largeKey]: 2 }, prices: { [smallKey]: Math.round(sized.price * 100), [largeKey]: Math.round(sized.price * 100) } };
response = await postOrder({ ...variantOrder, items: { [smallKey]: 3 } });
assert.equal(response.status, 409);
response = await request('admin/add-product.php?edit=langot');
variantSnapshot = hiddenValue(await response.text(), 'original_variants');
response = await postOrder(variantOrder);
assert.equal(response.status, 201);
const variantOrderId = (await response.json()).orderId;
sized = (await catalog()).find(entry => entry.id === 'langot');
assert.deepEqual(sized.variants.map(item => item.stock), [1, 1]);
response = await adminPost({ ...details, original_variants: variantSnapshot }, 'admin/add-product.php');
assert.match(await response.text(), /sizes or their stock changed/);
response = await request('admin/orders.php');
const variantOrderHtml = await response.text();
assert.match(variantOrderHtml, /Little Love Langot \(Small\)/);
assert.match(variantOrderHtml, /Little Love Langot \(Large\)/);
response = await adminPost({ action: 'status', csrf: token, order_id: variantOrderId, status: 'cancelled' }, 'admin/orders.php');
assert.equal(response.status, 302);
sized = (await catalog()).find(entry => entry.id === 'langot');
assert.deepEqual(sized.variants.map(item => item.stock), [2, 3]);

response = await postOrder({ ...variantOrder, items: { [smallKey]: 1 } });
assert.equal(response.status, 201);
const archivedOrderId = (await response.json()).orderId;
response = await request('admin/add-product.php?edit=langot');
variantSnapshot = hiddenValue(await response.text(), 'original_variants');
response = await adminPost({ ...details, original_variants: variantSnapshot, variants_text: 'Large | 3' }, 'admin/add-product.php');
assert.equal(response.status, 302);
response = await adminPost({ action: 'status', csrf: token, order_id: archivedOrderId, status: 'cancelled' }, 'admin/orders.php');
assert.equal(response.status, 302);
response = await request('admin/add-product.php?edit=langot');
assert.match(await response.text(), /Small: 2/);

response = await request('api/reviews.php?product=langot');
assert.deepEqual((await response.json()).reviews, []);
response = await request('api/reviews.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ product: 'langot', name: 'Test reviewer', rating: 5, text: 'Test review' }) });
assert.equal(response.status, 201);
response = await request('api/reviews.php?product=langot');
assert.equal((await response.json()).summary.count, 0);
response = await request('api/reviews.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ product: 'langot', name: 'Test reviewer', rating: 5, text: 'Test review' }) });
assert.equal(response.status, 429);
response = await request('admin/reviews.php');
const reviewsHtml = await response.text();
const reviewId = hiddenValue(reviewsHtml, 'review_id');
response = await adminPost({ csrf: token, review_id: reviewId, status: 'approved' }, 'admin/reviews.php');
assert.equal(response.status, 302);
response = await request('api/reviews.php?product=langot');
const approved = await response.json();
assert.equal(approved.summary.count, 1);
assert.equal(approved.summary.average, 5);
assert.equal(approved.reviews[0].review_text, 'Test review');

response = await request('api/delivery.php?pincode=invalid');
assert.equal(response.status, 400);
response = await request('api/delivery.php?pincode=600001');
assert.equal((await response.json()).available, false);
response = await adminPost({ csrf: token, action: 'save', pincode: '600001', min_days: 2, max_days: 5 }, 'admin/delivery.php');
assert.equal(response.status, 302);
response = await request('api/delivery.php?pincode=600001');
assert.deepEqual(await response.json(), { available: true, minDays: 2, maxDays: 5 });
response = await adminPost({ csrf: token, action: 'save', pincode: '600001', min_days: 8, max_days: 2 }, 'admin/delivery.php');
assert.match(await response.text(), /valid delivery range/);
response = await adminPost({ csrf: token, action: 'delete', pincode: '600001' }, 'admin/delivery.php');
assert.equal(response.status, 302);
response = await request('api/delivery.php?pincode=600001');
assert.equal((await response.json()).available, false);
console.log('Integration checks passed.');
