// ---- Site content: edit this section to change the website ----
const img = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=80`;
const images = {
  baby: img('photo-1522771930-78848d9293e8'),
  sleep: img('photo-1519689680058-324335c77eba'),
  kids: img('photo-1519238263530-99bdd11df2ea'),
  adult: img('photo-1521572163474-6864f9cf17ab'),
  play: img('photo-1515488042361-ee00e0ddd4e4'),
  child: img('photo-1503454537195-1dcabb73ffb9'),
  style: img('photo-1434389677669-e08b4cac3105'),
  hands: img('photo-1544126592-807ade215a0b')
};
const submenuImageAssets = new Map([
  [images.baby, 'assets/submenu/baby.jpg'],
  [images.sleep, 'assets/submenu/sleep.jpg'],
  [images.kids, 'assets/submenu/kids.jpg'],
  [images.adult, 'assets/submenu/adult.jpg'],
  [images.play, 'assets/submenu/play.jpg'],
  [images.child, 'assets/submenu/child.jpg'],
  [images.style, 'assets/submenu/style.jpg'],
  [images.hands, 'assets/submenu/hands.jpg']
]);

const site = {
  announcement: 'Welcome to Moon Berry — a preview of our family essentials',
  hero: { title: 'Soft Comfort\nMade Stress Free', tagline: 'Discover your everyday favourites!', image: images.sleep.replace('w=700', 'w=1800') },
  story: { title: 'Made for the moments that matter.', image: images.hands.replace('w=700', 'w=1000'), text: 'At Moon Berry, we believe the simplest things make the sweetest memories. We create easy, feel-good essentials for the little people you love and the grown-ups who love them.' }
};

const ageMenu = [
  { label: 'Newborn (0m - 9m)', filter: 'age-newborn', subtitle: '0 months - 9 months' },
  { label: 'Toddler (9m - 2y)', filter: 'age-toddler', subtitle: '9 months - 2 years' },
  { label: 'Growing Up (2y+)', filter: 'age-growing', subtitle: '2 years and above' },
  { label: 'Adults', filter: 'age-adult', subtitle: 'For the grown-ups' }
];

// Main menu: each item opens its own collection page; `children` adds a dropdown and sub-category chips.
const menu = [
  { label: 'Cloth Diapers', filter: 'diapers', subtitle: 'Reusable comfort for babies', image: images.sleep, children: [
    { label: 'Freesize Cloth Diapers', filter: 'freesize-diapers', image: images.sleep },
    { label: 'Overnight Cloth Diapers', filter: 'overnight-diapers', image: images.baby },
    { label: 'Newborn Cloth Diapers', filter: 'newborn-diapers', image: images.baby },
    { label: 'Pant-Style Diapers', filter: 'pant-diapers', image: images.child },
    { label: 'Swim Diapers', filter: 'swim-diapers', image: images.play },
    { label: 'Diaper Inserts & Liners', filter: 'diaper-inserts', image: images.sleep },
    { label: 'Special Needs Diapers', filter: 'special-needs-diapers', image: images.baby },
    { label: 'All Cloth Diapers', filter: 'diapers', image: images.sleep }] },
  { label: 'Underwear & Pants', filter: 'underwear', subtitle: 'Everyday pants for kids and adults', image: images.child, children: [
    { label: 'Padded Underwear', filter: 'padded-underwear', image: images.child },
    { label: 'Kids Underwear & Pants', filter: 'kids-pants', image: images.child },
    { label: 'Adult Underwear', filter: 'adult-underwear', image: images.style },
    { label: 'Cycling Shorts', filter: 'cycling-shorts', image: images.adult },
    { label: 'Jogger Pants', filter: 'jogger-pants', image: images.child },
    { label: 'Bedwetting Diapers', filter: 'bedwetting-diapers', image: images.baby },
    { label: 'All Underwear & Pants', filter: 'underwear', image: images.child }] },
  { label: 'Langots & Nappies', filter: 'langots', subtitle: 'Day 0 - 9 months', image: images.baby, children: [
    { label: 'Cotton Langots', filter: 'cotton-langots', image: images.baby },
    { label: 'Baby Nappies', filter: 'baby-nappies', image: images.hands },
    { label: 'Baby Wipes', filter: 'baby-wipes', image: images.hands },
    { label: 'All Langots & Nappies', filter: 'langots', image: images.baby }] },
  { label: 'T-shirts', filter: 'tshirts', subtitle: 'Baby to adult', image: images.kids, children: [
    { label: 'Baby T-shirts', filter: 'baby-tees', image: images.baby },
    { label: 'Kids T-shirts', filter: 'kids-tees', image: images.kids },
    { label: 'Adult T-shirts', filter: 'adult-tees', image: images.adult },
    { label: 'All T-shirts', filter: 'tshirts', image: images.kids }] },
  { label: 'Innerwear', filter: 'inners', subtitle: 'Baby to adult inners', image: images.play, children: [
    { label: 'Baby Innerwear', filter: 'baby-inners', image: images.baby },
    { label: 'Kids Innerwear', filter: 'kids-inners', image: images.child },
    { label: 'Adult Innerwear', filter: 'adult-inners', image: images.adult },
    { label: 'All Innerwear', filter: 'inners', image: images.play }] },
  { label: 'Periods & Mom Care', filter: 'mom', subtitle: 'Care for every mom', image: images.style, children: [
    { label: 'Reusable Period Pads', filter: 'period-pads', image: images.style },
    { label: 'Period Underwear', filter: 'period-underwear', image: images.style },
    { label: 'Teen Period Underwear', filter: 'teen-period-underwear', image: images.child },
    { label: 'Bladder Leak Underwear', filter: 'bladder-underwear', image: images.adult },
    { label: 'All Mom Care', filter: 'mom', image: images.style }] },
  { label: 'Little Essentials', filter: 'little', subtitle: 'Small things that help every day', image: images.hands, children: [
    { label: 'Baby Essentials Kits', filter: 'little-kits', image: images.hands },
    { label: 'Baby Wipes', filter: 'little-baby-wipes', image: images.hands },
    { label: 'Bibs', filter: 'little-bibs', image: images.baby },
    { label: 'All Little Essentials', filter: 'little', image: images.hands }] },
  { label: 'Thermal Wear', filter: 'thermal', subtitle: 'Warm layers for cooler days', image: images.adult, children: [
    { label: 'Kids Thermal Sets', filter: 'kids-thermal', image: images.kids },
    { label: 'Baby Thermal Wear', filter: 'baby-thermal', image: images.baby },
    { label: 'Adult Thermal Wear', filter: 'adult-thermal', image: images.adult },
    { label: 'All Thermal Wear', filter: 'thermal', image: images.adult }] },
  { label: 'New Born Essentials', filter: 'newborn', subtitle: 'For the first days', image: images.baby, children: [
    { label: 'Newborn Starter Kits', filter: 'newborn-kits', image: images.baby },
    { label: 'Cotton Langots', filter: 'newborn-langots', image: images.baby },
    { label: 'Baby Wipes', filter: 'newborn-baby-wipes', image: images.hands },
    { label: 'Nursing & Feeding', filter: 'nursing-feeding', image: images.baby },
    { label: 'Bibs', filter: 'newborn-bibs', image: images.baby },
    { label: 'Bottle Covers', filter: 'bottle-covers', image: images.baby },
    { label: 'Pillows & Swaddles', filter: 'pillows-swaddles', image: images.sleep },
    { label: 'Changing Mats', filter: 'changing-mats', image: images.hands },
    { label: 'All Newborn Essentials', filter: 'newborn', image: images.baby }] },
  { label: 'Gifting', filter: 'gifting', subtitle: 'Gifts for every occasion', image: images.hands, children: [
    { label: 'Newborn Starter Kits', filter: 'gift-newborn-kits', image: images.baby },
    { label: 'Gift Boxes', filter: 'gift-boxes', image: images.sleep },
    { label: 'All Gifts', filter: 'gifting', image: images.hands }] }
];

const products = [
  { id: 'cloth-diaper', name: 'Freesize Cloth Diaper', category: 'Cloth Diapers', description: 'Adjustable and reusable', price: 799, tag: 'Bestseller', filters: ['diapers', 'freesize-diapers', 'age-newborn', 'age-toddler'], image: images.sleep },
  { id: 'night-diaper', name: 'Overnight Cloth Diaper', category: 'Cloth Diapers', description: 'Extra absorbent for sleep', price: 899, tag: 'New', filters: ['diapers', 'overnight-diapers', 'age-toddler'], image: images.baby },
  { id: 'kids-pants', name: 'Kids Everyday Pants', category: 'Underwear & Pants', description: 'Soft stretch cotton', price: 449, tag: 'Kids', filters: ['underwear', 'kids-pants', 'age-growing'], image: images.child },
  { id: 'adult-pants', name: 'Comfort Underwear', category: 'Underwear & Pants', description: 'Breathable everyday wear', price: 399, tag: 'Adult', filters: ['underwear', 'adult-underwear', 'age-adult'], image: images.style },
  { id: 'langot', name: 'Little Love Langot', category: 'Langots & Nappies', description: 'Soft cotton for newborns', price: 349, tag: 'Newborn', filters: ['langots', 'cotton-langots', 'newborn-langots', 'newborn', 'age-newborn'], image: images.baby },
  { id: 'nappy', name: 'Cloud Soft Nappies', category: 'Langots & Nappies', description: 'Gentle, quick-dry layers', price: 549, tag: 'Baby', filters: ['langots', 'baby-nappies', 'age-newborn'], image: images.hands },
  { id: 'baby-tee', name: 'Everyday Baby Tee', category: 'Baby T-shirts', description: 'A soft start to the day', price: 449, tag: 'Baby', filters: ['tshirts', 'baby-tees', 'age-newborn', 'age-toddler'], image: images.sleep },
  { id: 'kids-tee', name: 'Little Explorer Tee', category: 'Kids T-shirts', description: 'Made for play, all day', price: 599, tag: 'Kids', filters: ['tshirts', 'kids-tees', 'age-growing'], image: images.kids },
  { id: 'adult-tee', name: 'The Everyday Tee', category: 'Adult T-shirts', description: 'An easy everyday favourite', price: 799, tag: 'Adult', filters: ['tshirts', 'adult-tees', 'age-adult'], image: images.adult },
  { id: 'baby-inner', name: 'First Layer Vest Set', category: 'Baby Innerwear', description: 'Pack of 3 soft vests', price: 499, tag: 'Baby', filters: ['inners', 'baby-inners', 'age-newborn', 'age-toddler'], image: images.play },
  { id: 'kids-inner', name: 'Everyday Kids Inners', category: 'Kids Innerwear', description: 'Easy comfort for busy days', price: 549, tag: 'Kids', filters: ['inners', 'kids-inners', 'age-growing'], image: images.child },
  { id: 'adult-inner', name: 'The Comfort Layer', category: 'Adult Innerwear', description: 'The first layer you reach for', price: 649, tag: 'Adult', filters: ['inners', 'adult-inners', 'age-adult'], image: images.style },
  { id: 'mom-care', name: 'Reusable Period Pad Set', category: 'Periods & Mom Care', description: 'Comfortable, washable pads', price: 699, tag: 'Mom', filters: ['mom', 'period-pads', 'age-adult'], image: images.style },
  { id: 'little-kit', name: 'Little Essentials Kit', category: 'Little Essentials', description: 'Everyday helpers for baby', price: 599, tag: 'Kit', filters: ['little', 'little-kits', 'age-newborn', 'age-toddler'], image: images.hands },
  { id: 'thermal-set', name: 'Cozy Thermal Set', category: 'Thermal Wear', description: 'Warm, light layers', price: 899, tag: 'Winter', filters: ['thermal', 'kids-thermal', 'age-growing'], image: images.kids },
  { id: 'newborn-kit', name: 'Newborn Starter Kit', category: 'New Born Essentials', description: 'Everything for the first days', price: 1299, tag: 'Starter', filters: ['newborn', 'newborn-kits', 'gift-newborn-kits', 'gifting', 'age-newborn'], image: images.baby },
  { id: 'gift-box', name: 'Moon Berry Gift Box', category: 'Gifting', description: 'A thoughtful welcome gift', price: 1499, tag: 'Gift', filters: ['gifting', 'gift-boxes', 'age-newborn'], image: images.sleep }
];

// ---- Application logic ----
const $ = selector => document.querySelector(selector);
const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const collectionUrl = filter => `#/c/${filter}`;
const submenuImage = (child, parentImage) => {
  const matchingProduct = products.find(product => product.filters.includes(child.filter));
  const source = matchingProduct ? matchingProduct.image : child.image || parentImage || images.baby;
  return submenuImageAssets.get(source) || source;
};

const collections = { all: { label: 'All products', subtitle: 'Everything for the whole family' } };
ageMenu.forEach(item => { collections[item.filter] = item; });
menu.forEach(item => {
  collections[item.filter] = item;
  (item.children || []).forEach(child => {
    if (child.filter !== item.filter) collections[child.filter] = { label: child.label, subtitle: item.subtitle, parent: item };
  });
});

const searchInput = $('#search-input');
const searchPanel = $('#search-panel');
const searchToggle = $('#search-toggle');
const menuToggle = $('#menu-toggle');
const nav = $('#primary-nav');
const bagDrawer = $('#bag-drawer');
const bagToggle = $('#bag-toggle');
const backdrop = $('#drawer-backdrop');
const toast = $('#toast');
let bag = {};
let toastTimer;

try {
  const saved = JSON.parse(localStorage.getItem('moonberry-bag') || '{}');
  if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
    for (const product of products) {
      if (Number.isSafeInteger(saved[product.id]) && saved[product.id] > 0) bag[product.id] = saved[product.id];
    }
  }
} catch (error) {
  console.warn('Could not load the saved shopping bag.', error);
}

function productCard(product) {
  return `<div class="card h-100 border-0 bg-transparent">
    <div class="position-relative">
      <a class="d-block" href="#/p/${product.id}" aria-label="View ${escapeHtml(product.name)}"><div class="ratio ratio-1x1"><img class="object-fit-cover rounded" src="${product.image}" alt="" loading="lazy"></div></a>
      <span class="badge text-bg-light position-absolute top-0 start-0 m-2">${escapeHtml(product.tag)}</span>
      <button class="btn btn-light rounded-circle position-absolute bottom-0 end-0 m-2 fs-5" type="button" data-add="${product.id}" aria-label="Add ${escapeHtml(product.name)} to bag">+</button>
    </div>
    <div class="card-body px-0"><p class="small text-success text-uppercase mb-1">${escapeHtml(product.category)}</p><h3 class="h5 product-title"><a class="link-dark text-decoration-none" href="#/p/${product.id}">${escapeHtml(product.name)}</a></h3><p class="small text-secondary mb-2">${escapeHtml(product.description)}</p><p class="fw-semibold mb-0">${currency.format(product.price)}</p></div>
  </div>`;
}

function renderChrome() {
  $('#announcement').textContent = site.announcement;
  const ageLinks = ageMenu.map(item => `<a class="link-dark text-decoration-none" href="${collectionUrl(item.filter)}">${item.label}</a>`).join('');
  $('#age-menu').innerHTML = ageLinks;
  $('#mobile-age-menu').innerHTML = ageLinks;
  $('#mobile-social').innerHTML = $('#social-media').innerHTML;
  $('#main-menu').innerHTML = menu.map((item, index) => item.children ? `
    <li class="nav-item dropdown nav-dropdown">
      <button type="button" class="nav-link dropdown-toggle nav-trigger" aria-expanded="false" aria-controls="menu-${item.filter}"><img class="mobile-menu-image d-xl-none" src="${submenuImage(item, item.image)}" alt=""><span>${item.label}</span></button>
      <div class="dropdown-menu shadow overflow-auto ${index >= menu.length / 2 ? 'dropdown-menu-xl-end' : ''}" id="menu-${item.filter}" data-bs-popper="static">${item.children.map(child => `<a class="dropdown-item d-flex align-items-center gap-2 py-2" href="${collectionUrl(child.filter)}"><img class="rounded object-fit-cover flex-shrink-0" src="${submenuImage(child, item.image)}" alt="" width="44" height="40" loading="eager" decoding="async"><span>${child.label}</span></a>`).join('')}</div>
    </li>` : `<li class="nav-item"><a class="nav-link" href="${collectionUrl(item.filter)}"><img class="mobile-menu-image d-xl-none" src="${submenuImage(item, item.image)}" alt=""><span>${item.label}</span></a></li>`).join('');
  $('#footer-menu').innerHTML = menu.map(item => `<a class="link-light link-opacity-75 text-decoration-none" href="${collectionUrl(item.filter)}">${item.label}</a>`).join('');
  $('#hero-image').src = site.hero.image;
  $('#hero-title').innerHTML = escapeHtml(site.hero.title).replace('\n', '<br>');
  $('#hero-tagline').textContent = site.hero.tagline;
  $('#story-image').src = site.story.image;
  $('#story-title').textContent = site.story.title;
  $('#story-text').textContent = site.story.text;
  $('#category-tiles').innerHTML = menu.map(item => `
    <div class="col"><a class="card h-100 border-0 text-decoration-none text-dark" href="${collectionUrl(item.filter)}">
      <div class="ratio ratio-1x1"><img class="card-img-top object-fit-cover rounded" src="${item.image}" alt="" loading="lazy"></div>
      <div class="card-body px-0"><h3 class="h6 fw-semibold mb-0">${item.label}</h3></div></a></div>`).join('');
  $('#category-rows').innerHTML = menu.map(item => `
    <section class="container-xxl py-4">
      <div class="d-flex justify-content-between align-items-end mb-3"><div><h2 class="h4 fw-bold text-uppercase mb-1">${item.label}</h2><p class="text-secondary text-uppercase small mb-0">${item.subtitle}</p></div><a class="link-dark small fw-semibold" href="${collectionUrl(item.filter)}">View all →</a></div>
      <div class="d-flex gap-3 overflow-auto pb-2">${products.filter(product => product.filters.includes(item.filter)).slice(0, 8).map(product => `<article class="flex-shrink-0" style="width:min(220px,60vw)">${productCard(product)}</article>`).join('')}</div>
    </section>`).join('');
  $('#year').textContent = new Date().getFullYear();
}

function showView(name) {
  $('#home-view').hidden = name !== 'home';
  $('#collection-view').hidden = name !== 'collection';
  $('#product-view').hidden = name !== 'product';
}

function renderProduct(product) {
  document.title = `${product.name} | Moon Berry`;
  $('#product-detail').innerHTML = `
    <nav aria-label="breadcrumb"><ol class="breadcrumb small"><li class="breadcrumb-item"><a class="link-dark" href="#/">Home</a></li><li class="breadcrumb-item active" aria-current="page">${escapeHtml(product.name)}</li></ol></nav>
    <div class="row g-4 g-lg-5">
      <div class="col-md-6"><div class="ratio ratio-1x1"><img class="object-fit-cover rounded" src="${product.image}" alt="${escapeHtml(product.name)}"></div></div>
      <div class="col-md-6"><p class="text-success text-uppercase small fw-semibold">${escapeHtml(product.category)}</p><h1 class="display-6 fw-semibold">${escapeHtml(product.name)}</h1><p class="fs-4 fw-semibold">${currency.format(product.price)}</p><p class="text-secondary">${escapeHtml(product.description)}</p><p class="small text-secondary">This product and its price are illustrative. Checkout is not connected.</p><button class="btn btn-dark btn-lg w-100" type="button" data-add="${product.id}">Add to bag</button></div>
    </div>`;
}

function renderCollection(filter, searchTerm = '') {
  const collection = searchTerm
    ? { label: 'Search results', subtitle: `Results for “${searchTerm}”` }
    : collections[filter];
  const sort = $('#sort-select').value;
  const sorters = { 'price-asc': (a, b) => a.price - b.price, 'price-desc': (a, b) => b.price - a.price, name: (a, b) => a.name.localeCompare(b.name) };
  const term = searchTerm.toLowerCase();
  const matches = products
    .filter(product => searchTerm
      ? `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(term)
      : filter === 'all' || product.filters.includes(filter))
    .sort(sorters[sort] || (() => 0));
  const parent = collection.parent || (collection.children ? collection : null);
  document.title = `${collection.label} | Moon Berry`;
  $('#crumb-current').textContent = collection.label;
  $('#collection-title').textContent = collection.label;
  $('#collection-subtitle').textContent = collection.subtitle;
  $('#collection-chips').innerHTML = parent ? parent.children.map(child => `<a class="btn btn-sm ${child.filter === filter ? 'btn-dark' : 'btn-outline-secondary'}" href="${collectionUrl(child.filter)}">${child.label}</a>`).join('') : '';
  $('#product-grid').innerHTML = matches.map(product => `<article class="col">${productCard(product)}</article>`).join('');
  $('#product-count').textContent = `${matches.length} ${matches.length === 1 ? 'item' : 'items'}`;
  $('#empty-state').hidden = matches.length > 0;
}

function route() {
  const hash = decodeURIComponent(location.hash);
  const collectionMatch = hash.match(/^#\/c\/([\w-]+)$/);
  const productMatch = hash.match(/^#\/p\/([\w-]+)$/);
  const searchMatch = hash.match(/^#\/search\/(.+)$/);
  const product = productMatch && products.find(item => item.id === productMatch[1]);
  closeMenus();
  if (product) {
    showView('product');
    renderProduct(product);
    window.scrollTo(0, 0);
  } else if (collectionMatch && collections[collectionMatch[1]]) {
    $('#sort-select').value = 'featured';
    showView('collection');
    renderCollection(collectionMatch[1]);
    window.scrollTo(0, 0);
  } else if (searchMatch) {
    $('#sort-select').value = 'featured';
    showView('collection');
    renderCollection('all', searchMatch[1]);
    window.scrollTo(0, 0);
  } else {
    showView('home');
    document.title = 'Moon Berry | Baby, Kids & Family Essentials';
    const target = hash.startsWith('#/') ? null : document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }
}

function saveBag() {
  try {
    localStorage.setItem('moonberry-bag', JSON.stringify(bag));
    return true;
  } catch (error) {
    console.warn('Could not save the shopping bag.', error);
    showToast('Your bag could not be saved on this browser.');
    return false;
  }
}

function renderBag() {
  const items = products.filter(product => bag[product.id]);
  const totalItems = items.reduce((sum, product) => sum + bag[product.id], 0);
  const total = items.reduce((sum, product) => sum + product.price * bag[product.id], 0);
  $('#bag-count').textContent = totalItems;
  bagToggle.setAttribute('aria-label', `Open shopping bag, ${totalItems} ${totalItems === 1 ? 'item' : 'items'}`);
  $('#bag-total').textContent = currency.format(total);
  $('#bag-items').innerHTML = items.length ? items.map(product => `
    <div class="d-flex justify-content-between gap-3 py-3 border-bottom"><div><h3 class="h6">${escapeHtml(product.name)}</h3><p class="small text-secondary mb-2">${currency.format(product.price)} each</p><div class="d-flex align-items-center gap-2"><button class="btn btn-sm btn-outline-secondary" type="button" data-change="${product.id}" data-delta="-1" aria-label="Remove one ${escapeHtml(product.name)}">−</button><span>${bag[product.id]}</span><button class="btn btn-sm btn-outline-secondary" type="button" data-change="${product.id}" data-delta="1" aria-label="Add one ${escapeHtml(product.name)}">+</button></div></div><strong>${currency.format(product.price * bag[product.id])}</strong></div>`).join('') : '<p class="text-secondary">Your bag is empty. Explore our collection to find something you like.</p>';
}

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2500);
}

function setBagOpen(open) {
  bagDrawer.classList.toggle('show', open);
  bagDrawer.setAttribute('aria-hidden', String(!open));
  bagDrawer.inert = !open;
  bagToggle.setAttribute('aria-expanded', String(open));
  backdrop.hidden = !open;
  if (open) $('#bag-close').focus();
  else bagToggle.focus();
}

function setDropdownOpen(dropdown, open) {
  dropdown.querySelector('.dropdown-menu').classList.toggle('show', open);
  dropdown.querySelector('.nav-trigger').setAttribute('aria-expanded', String(open));
}

function closeDropdowns() {
  document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
    setDropdownOpen(dropdown, false);
  });
}

function closeMenus() {
  nav.classList.remove('show');
  document.body.classList.remove('mobile-menu-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open menu');
  closeDropdowns();
}

function closeSearch() {
  searchPanel.hidden = true;
  searchToggle.setAttribute('aria-expanded', 'false');
}

function runSearch() {
  const term = searchInput.value.trim();
  closeSearch();
  location.hash = term ? `#/search/${encodeURIComponent(term)}` : '#/c/all';
  searchInput.value = '';
}

document.addEventListener('click', event => {
  const add = event.target.closest('[data-add]');
  if (add) {
    const product = products.find(item => item.id === add.dataset.add);
    if (!product) return;
    bag[product.id] = (bag[product.id] || 0) + 1;
    const saved = saveBag();
    renderBag();
    if (saved) showToast(`${product.name} added to your bag.`);
  }
  const change = event.target.closest('[data-change]');
  if (change) {
    const id = change.dataset.change;
    bag[id] += Number(change.dataset.delta);
    if (bag[id] <= 0) delete bag[id];
    saveBag();
    renderBag();
  }
  const trigger = event.target.closest('.nav-trigger');
  if (trigger) {
    const dropdown = trigger.closest('.nav-dropdown');
    const open = trigger.getAttribute('aria-expanded') !== 'true';
    closeDropdowns();
    setDropdownOpen(dropdown, open);
  } else if (event.target.closest('.nav-dropdown .dropdown-item, #mobile-age-menu a, #main-menu > .nav-item > a')) {
    closeMenus();
  } else if (!event.target.closest('.nav-dropdown')) {
    closeDropdowns();
  }
});
nav.addEventListener('pointerover', event => {
  if (event.pointerType !== 'mouse' || !window.matchMedia('(min-width: 1200px) and (hover: hover)').matches) return;
  const dropdown = event.target.closest('.nav-dropdown');
  if (dropdown && !dropdown.contains(event.relatedTarget)) {
    closeDropdowns();
    setDropdownOpen(dropdown, true);
  }
});
nav.addEventListener('pointerout', event => {
  if (event.pointerType !== 'mouse' || !window.matchMedia('(min-width: 1200px) and (hover: hover)').matches) return;
  const dropdown = event.target.closest('.nav-dropdown');
  if (dropdown && !dropdown.contains(event.relatedTarget) && !dropdown.contains(document.activeElement)) {
    setDropdownOpen(dropdown, false);
  }
});
nav.addEventListener('focusout', event => {
  const dropdown = event.target.closest('.nav-dropdown');
  if (dropdown && !dropdown.contains(event.relatedTarget)) {
    setDropdownOpen(dropdown, false);
  }
});
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('show');
  document.body.classList.toggle('mobile-menu-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  if (open) $('#mobile-menu-close').focus();
});
$('#mobile-menu-close').addEventListener('click', () => {
  closeMenus();
  menuToggle.focus();
});
window.matchMedia('(min-width: 1200px)').addEventListener('change', closeMenus);
searchToggle.addEventListener('click', () => {
  searchPanel.hidden = !searchPanel.hidden;
  searchToggle.setAttribute('aria-expanded', String(!searchPanel.hidden));
  if (!searchPanel.hidden) searchInput.focus();
});
$('#search-button').addEventListener('click', runSearch);
searchInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') runSearch();
});
$('#sort-select').addEventListener('change', () => {
  const hash = decodeURIComponent(location.hash);
  const searchMatch = hash.match(/^#\/search\/(.+)$/);
  const collectionMatch = hash.match(/^#\/c\/([\w-]+)$/);
  renderCollection(collectionMatch ? collectionMatch[1] : 'all', searchMatch ? searchMatch[1] : '');
});
bagToggle.addEventListener('click', () => setBagOpen(true));
$('#bag-close').addEventListener('click', () => setBagOpen(false));
$('#continue-shopping').addEventListener('click', () => setBagOpen(false));
backdrop.addEventListener('click', () => setBagOpen(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (bagDrawer.classList.contains('show')) setBagOpen(false);
    if (!searchPanel.hidden) {
      closeSearch();
      searchToggle.focus();
    }
    const mobileMenuOpen = nav.classList.contains('show');
    const activeDropdown = document.activeElement.closest('.nav-dropdown');
    closeMenus();
    if (mobileMenuOpen) menuToggle.focus();
    else if (activeDropdown) activeDropdown.querySelector('.nav-trigger').focus();
  }
});
window.addEventListener('hashchange', route);
renderChrome();
renderBag();
route();
