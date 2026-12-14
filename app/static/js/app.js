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
  announcement: 'Welcome to Moon Berry — family essentials for every day',
  hero: { title: 'Soft Comfort\nMade Stress Free', tagline: 'Discover your everyday favourites!', images: [images.sleep, images.baby, images.play].map(image => image.replace('w=700', 'w=1800')) },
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

let products = [];

// ---- Application logic ----
const $ = selector => document.querySelector(selector);
const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 });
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
let bagOpener = bagToggle;

function priceMarkup(product) {
  const original = product.discountPercent > 0
    ? ` <span class="visually-hidden">Original price</span><del class="small text-secondary ms-1">${currency.format(product.originalPrice)}</del>`
    : '';
  return `<span class="visually-hidden">Price</span>${currency.format(product.price)}${original}`;
}

function productCard(product) {
  return `<div class="card h-100 border-0 bg-transparent" data-product-card="${product.id}">
    <div class="position-relative product-card__image">
      <a class="d-block" href="#/p/${product.id}" aria-label="View ${escapeHtml(product.name)}"><div class="ratio ratio-1x1"><img class="object-fit-cover" src="${escapeHtml(product.image)}" alt="" loading="lazy"></div></a>
      ${product.tag ? `<span class="product-card__tag position-absolute top-0 start-0 text-white px-3 py-1">${escapeHtml(product.tag)}</span>` : ''}
      ${product.discountPercent > 0 ? `<span class="product-card__offer position-absolute bottom-0 start-0 m-2 px-3 py-1">${product.discountPercent}% OFF</span>` : ''}
    </div>
    <div class="card-body px-0 pt-2 pb-0 d-flex flex-column">
      <h3 class="product-card__title fw-semibold mb-1"><a class="link-dark text-decoration-none" href="#/p/${product.id}">${escapeHtml(product.name)}</a></h3>
      <p class="fs-5 fw-bold mb-1">${priceMarkup(product)}</p>
      <p class="small text-secondary mb-1">${escapeHtml(product.description)}</p>
      <p class="small fw-semibold ${product.stock ? 'text-success' : 'text-secondary'} mb-2">${product.stock ? `${product.stock} in stock` : 'Out of stock'}</p>
      <button class="btn product-card__button w-100 mt-auto" type="button" data-add="${product.id}" aria-label="${product.variants.length ? 'Choose a size for' : 'Add'} ${escapeHtml(product.name)}${product.variants.length ? '' : ' to cart'}" ${product.stock ? '' : 'disabled'}>${product.stock ? (product.variants.length ? 'CHOOSE SIZE' : 'ADD TO CART') : 'OUT OF STOCK'}</button>
    </div>
  </div>`;
}

function startHeroSlideshow() {
  const hero = $('.hero');
  const slides = [...document.querySelectorAll('.hero-slide')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let timer;
  let pointerStart;
  let suppressClick = false;

  slides.forEach((slide, index) => {
    slide.addEventListener('error', () => console.warn(`Could not load hero image ${index + 1}.`));
    slide.src = site.hero.images[index];
  });

  function advance(direction) {
    for (let offset = 1; offset < slides.length; offset++) {
      const next = (current + direction * offset + slides.length) % slides.length;
      if (slides[next].complete && slides[next].naturalWidth > 0) {
        slides[current].classList.remove('is-active');
        slides[next].classList.add('is-active');
        current = next;
        break;
      }
    }
  }

  function resetTimer() {
    clearInterval(timer);
    if (!reducedMotion.matches) timer = setInterval(() => advance(1), 5000);
  }

  $('#hero-previous').addEventListener('click', () => { advance(-1); resetTimer(); });
  $('#hero-next').addEventListener('click', () => { advance(1); resetTimer(); });
  hero.addEventListener('dragstart', event => event.preventDefault());
  hero.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || event.target.closest('button')) return;
    pointerStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  window.addEventListener('pointerup', event => {
    if (!pointerStart || event.pointerId !== pointerStart.id) return;
    const dx = event.clientX - pointerStart.x;
    const dy = event.clientY - pointerStart.y;
    pointerStart = undefined;
    if (Math.abs(dx) < 60 || Math.abs(dx) <= Math.abs(dy) * 1.2) return;
    advance(dx < 0 ? 1 : -1);
    resetTimer();
    suppressClick = true;
    setTimeout(() => { suppressClick = false; }, 0);
  });
  window.addEventListener('pointercancel', event => {
    if (pointerStart && event.pointerId === pointerStart.id) pointerStart = undefined;
  });
  hero.addEventListener('click', event => {
    if (suppressClick) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);
  reducedMotion.addEventListener('change', resetTimer);
  resetTimer();
}

function renderChrome() {
  $('#announcement').textContent = site.announcement;
  const ageLinks = ageMenu.map(item => `<a class="link-dark text-decoration-none" href="${collectionUrl(item.filter)}">${item.label}</a>`).join('');
  $('#age-menu').innerHTML = ageLinks;
  $('#mobile-age-menu').innerHTML = ageLinks;
  $('#mobile-social').innerHTML = $('#social-media').innerHTML;
  $('#main-menu').innerHTML = menu.map((item, index) => item.children ? `
    <li class="nav-item dropdown nav-dropdown">
      <button type="button" class="nav-link dropdown-toggle nav-trigger" aria-expanded="false" aria-controls="menu-${item.filter}"><img class="mobile-menu-image d-xl-none" src="${escapeHtml(submenuImage(item, item.image))}" alt=""><span>${item.label}</span></button>
      <div class="dropdown-menu shadow overflow-auto ${index >= menu.length / 2 ? 'dropdown-menu-xl-end' : ''}" id="menu-${item.filter}" data-bs-popper="static">${item.children.map(child => `<a class="dropdown-item d-flex align-items-center gap-2 py-2" href="${collectionUrl(child.filter)}"><img class="rounded object-fit-cover flex-shrink-0" src="${escapeHtml(submenuImage(child, item.image))}" alt="" width="44" height="40" loading="eager" decoding="async"><span>${child.label}</span></a>`).join('')}</div>
    </li>` : `<li class="nav-item"><a class="nav-link" href="${collectionUrl(item.filter)}"><img class="mobile-menu-image d-xl-none" src="${escapeHtml(submenuImage(item, item.image))}" alt=""><span>${item.label}</span></a></li>`).join('');
  $('#footer-menu').innerHTML = menu.map(item => `<a class="link-light link-opacity-75 text-decoration-none" href="${collectionUrl(item.filter)}">${item.label}</a>`).join('');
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
  const images = [...new Set([product.image, ...product.gallery])];
  const highlights = product.highlights.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  const details = [
    ['Description', product.description], ['Product specifications', product.specifications],
    ['How to use', product.usageDetails], ['Return policy', product.returnPolicy]
  ];
  const faqs = product.faq.split(/\r?\n/).map(line => line.split('|')).filter(parts => parts.length >= 2 && parts[0].trim() && parts.slice(1).join('|').trim());
  const related = products.filter(item => item.id !== product.id && item.filters.some(filter => product.filters.includes(filter))).slice(0, 4);
  $('#product-detail').innerHTML = `
    <nav aria-label="breadcrumb"><ol class="breadcrumb small"><li class="breadcrumb-item"><a class="link-dark" href="#/">Home</a></li><li class="breadcrumb-item active" aria-current="page">${escapeHtml(product.name)}</li></ol></nav>
    <div class="row g-4 g-lg-5">
      <div class="col-lg-6">
        <div class="ratio ratio-1x1 product-card__image"><img id="product-main-image" class="object-fit-cover" src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}"></div>
        ${images.length > 1 ? `<div class="d-flex gap-2 overflow-auto mt-3" aria-label="Product images">${images.map((image, index) => `<button type="button" class="btn p-0 border product-thumbnail" data-product-image="${escapeHtml(image)}" aria-label="Show product image ${index + 1}" aria-pressed="${index === 0}"><img src="${escapeHtml(image)}" alt="" width="68" height="68" class="object-fit-cover rounded"></button>`).join('')}</div>` : ''}
      </div>
      <div class="col-lg-6">
        <p class="text-success text-uppercase small fw-semibold mb-2">${escapeHtml(product.category)}</p>
        <h1 class="display-6 fw-semibold">${escapeHtml(product.name)}</h1>
        ${product.discountPercent > 0 ? `<p><span class="product-card__offer px-3 py-1">${product.discountPercent}% OFF</span></p>` : ''}
        <p class="fs-4 fw-semibold mb-2">${priceMarkup(product)}</p>
        <p class="small fw-semibold" id="product-stock">${product.stock ? `${product.stock} in stock` : 'Out of stock'}</p>
        ${product.variants.length ? `<fieldset class="mb-3"><legend class="fs-6 fw-semibold">Choose a size</legend><div class="d-flex flex-wrap gap-2">${product.variants.map(variant => `<label class="product-size"><input type="radio" name="product-size" value="${escapeHtml(variant.id)}" ${variant.stock ? '' : 'disabled'}><span>${escapeHtml(variant.name)}${variant.stock ? ` · ${variant.stock} available` : ' · Out of stock'}</span></label>`).join('')}</div></fieldset><p class="text-danger small" id="size-error" role="alert"></p>` : ''}
        <button class="btn product-card__button btn-lg w-100 mb-4" type="button" data-add="${product.id}" data-detail-add ${product.stock ? '' : 'disabled'}>${product.stock ? 'Add to cart' : 'Out of stock'}</button>
        ${highlights.length ? `<section class="mb-4"><h2 class="h5">Highlights</h2><ul class="product-highlights">${highlights.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul></section>` : ''}
        <div class="product-details">${details.filter(([, text]) => text).map(([title, text]) => `<details class="border-top py-3"><summary class="fw-semibold">${title}</summary><p class="text-secondary mt-2 mb-0 product-detail-text">${escapeHtml(text)}</p></details>`).join('')}
        ${faqs.length ? `<details class="border-top py-3"><summary class="fw-semibold">Frequently asked questions</summary>${faqs.map(parts => `<div class="mt-3"><h3 class="h6">${escapeHtml(parts[0].trim())}</h3><p class="text-secondary mb-0 product-detail-text">${escapeHtml(parts.slice(1).join('|').trim())}</p></div>`).join('')}</details>` : ''}</div>
      </div>
    </div>
    <section class="border-top mt-5 pt-4" id="reviews-section"><h2 class="h4">Customer reviews</h2><div id="product-reviews" aria-live="polite">Loading reviews…</div>
      <details class="mt-3"><summary class="fw-semibold">Write a review</summary><form id="review-form" class="row g-3 mt-1" data-product="${product.id}"><div class="col-md-4"><label class="form-label" for="review-name">Name</label><input id="review-name" name="name" class="form-control" maxlength="100" required></div><div class="col-md-3"><label class="form-label" for="review-rating">Rating</label><select id="review-rating" name="rating" class="form-select" required><option value="">Choose rating</option>${[5, 4, 3, 2, 1].map(n => `<option value="${n}">${n} / 5</option>`).join('')}</select></div><div class="col-12"><label class="form-label" for="review-text">Review</label><textarea id="review-text" name="text" class="form-control" maxlength="2000" rows="3" required></textarea></div><div class="col-12"><button class="btn btn-dark">Submit review</button><p class="small mt-2" id="review-result" role="status"></p></div></form></details>
    </section>
    ${related.length ? `<section class="border-top mt-5 pt-4"><h2 class="h4 mb-3">You may also like</h2><div class="row row-cols-2 row-cols-lg-4 g-3">${related.map(item => `<article class="col">${productCard(item)}</article>`).join('')}</div></section>` : ''}`;
  loadReviews(product.id);
}

async function loadReviews(id) {
  const container = $('#product-reviews');
  try {
    const response = await fetch(`api/reviews.php?product=${encodeURIComponent(id)}`, { cache: 'no-store' });
    const data = await response.json();
    if (!response.ok || !Array.isArray(data.reviews)) throw new Error(data.error || 'Could not load reviews.');
    if (!container.isConnected) return;
    container.innerHTML = data.reviews.length ? `<p class="fw-semibold">${Number(data.summary.average).toFixed(1)} / 5 · ${data.summary.count} ${data.summary.count === 1 ? 'review' : 'reviews'}</p>${data.reviews.map(review => `<article class="border-bottom py-3"><div class="fw-semibold">${escapeHtml(review.reviewer_name)} <span class="text-success">${review.rating}/5</span></div><p class="mb-0 mt-1 product-detail-text">${escapeHtml(review.review_text)}</p></article>`).join('')}${data.summary.count > data.reviews.length ? '<p class="small text-secondary mt-2">Showing the latest 100 reviews.</p>' : ''}` : '<p class="text-secondary">No approved reviews yet.</p>';
  } catch (error) {
    console.error('Could not load reviews:', error);
    if (container.isConnected) container.textContent = 'Could not load reviews. Please try again later.';
  }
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
  const items = Object.entries(bag).map(([key, quantity]) => {
    const [id, variantId] = key.split(':');
    const product = products.find(item => item.id === id);
    const variant = product && variantId ? product.variants.find(item => item.id === variantId) : null;
    return product && (!variantId || variant) ? { key, quantity, product, variant } : null;
  }).filter(Boolean);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + Math.round(item.product.price * 100) * item.quantity, 0);
  const savings = items.reduce((sum, item) => sum + (Math.round(item.product.originalPrice * 100) - Math.round(item.product.price * 100)) * item.quantity, 0);
  $('#bag-count').textContent = totalItems;
  $('#bag-drawer-count').textContent = totalItems;
  bagToggle.setAttribute('aria-label', `Open shopping bag, ${totalItems} ${totalItems === 1 ? 'item' : 'items'}`);
  $('#bag-total').textContent = currency.format(total / 100);
  $('#bag-savings').hidden = savings <= 0;
  $('#bag-savings').textContent = savings > 0 ? `You saved ${currency.format(savings / 100)} on products` : '';
  $('#checkout-button').disabled = items.length === 0;
  if (!items.length) $('#checkout-form').hidden = true;
  $('#bag-items').innerHTML = items.length ? `<div class="bag-item-list">${items.map(({ key, quantity, product, variant }) => {
    const label = `${product.name}${variant ? ` ${variant.name}` : ''}`;
    const stock = variant ? variant.stock : product.stock;
    return `<article class="bag-item">
      <img class="bag-item__image" src="${escapeHtml(product.image)}" alt="">
      <div class="bag-item__details">
        <div class="bag-item__heading"><div><h3 class="bag-item__name mb-0">${escapeHtml(product.name)}</h3>${variant ? `<p class="small text-secondary mb-0">${escapeHtml(variant.name)}</p>` : ''}</div>
          <div class="bag-item__price"><strong>${currency.format(Math.round(product.price * 100) * quantity / 100)}</strong>${product.discountPercent > 0 ? `<br><del class="small text-secondary">${currency.format(Math.round(product.originalPrice * 100) * quantity / 100)}</del>` : ''}</div>
        </div>
        <div class="bag-item__controls">
          <button class="bag-remove" type="button" data-remove="${escapeHtml(key)}" aria-label="Remove ${escapeHtml(label)} from cart"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M9 7V4h6v3m-9 0 1 13h10l1-13M10 10v7m4-7v7"/></svg></button>
          <div class="bag-quantity"><button type="button" data-change="${escapeHtml(key)}" data-delta="-1" aria-label="Remove one ${escapeHtml(label)}">−</button><span>${quantity}</span><button type="button" data-change="${escapeHtml(key)}" data-delta="1" aria-label="Add one ${escapeHtml(label)}" ${quantity >= Math.min(stock, 100) ? 'disabled' : ''}>+</button></div>
        </div>
      </div>
    </article>`;
  }).join('')}</div>` : '<p class="text-secondary">Your cart is empty. Explore our collection to find something you like.</p>';
  const suggestions = items.length ? products.filter(product => product.stock > 0 && !items.some(item => item.product.id === product.id) && items.some(item => product.filters.some(filter => item.product.filters.includes(filter)))).slice(0, 3) : [];
  $('#bag-recommendations').innerHTML = suggestions.length ? `<section class="bag-recommendations"><h3 class="mb-0">You might also like</h3>${suggestions.map(product => `<a class="bag-recommendation" href="#/p/${escapeHtml(product.id)}" data-bag-link><img src="${escapeHtml(product.image)}" alt="" loading="lazy"><span>${escapeHtml(product.name)}<br><strong>${currency.format(product.price)}</strong></span></a>`).join('')}</section>` : '';
}

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2500);
}

function setBagOpen(open, opener = bagToggle) {
  if (open && !bagDrawer.classList.contains('show')) bagOpener = opener;
  bagDrawer.classList.toggle('show', open);
  document.body.classList.toggle('bag-open', open);
  bagDrawer.setAttribute('aria-hidden', String(!open));
  bagDrawer.inert = !open;
  bagToggle.setAttribute('aria-expanded', String(open));
  backdrop.hidden = !open;
  if (open) $('#bag-close').focus();
  else (bagOpener.isConnected ? bagOpener : bagToggle).focus();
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
  const thumbnail = event.target.closest('[data-product-image]');
  if (thumbnail) {
    $('#product-main-image').src = thumbnail.dataset.productImage;
    document.querySelectorAll('[data-product-image]').forEach(button => button.setAttribute('aria-pressed', String(button === thumbnail)));
  }
  const add = event.target.closest('[data-add]');
  if (add) {
    const product = products.find(item => item.id === add.dataset.add);
    if (!product) return;
    if (product.variants.length && !add.hasAttribute('data-detail-add')) {
      location.hash = `#/p/${product.id}`;
      return;
    }
    const variantId = product.variants.length ? $('#product-detail input[name="product-size"]:checked')?.value : null;
    const variant = variantId ? product.variants.find(item => item.id === variantId) : null;
    if (product.variants.length && !variant) {
      $('#size-error').textContent = 'Please choose a size.';
      return;
    }
    const key = variant ? `${product.id}:${variant.id}` : product.id;
    const stock = variant ? variant.stock : product.stock;
    if ((bag[key] || 0) >= Math.min(stock, 100)) {
      showToast('No more stock is available for this item.');
      return;
    }
    bag[key] = (bag[key] || 0) + 1;
    saveBag();
    renderBag();
    $('#checkout-success').textContent = '';
    setBagOpen(true, add);
  }
  const remove = event.target.closest('[data-remove]');
  if (remove) {
    delete bag[remove.dataset.remove];
    saveBag();
    renderBag();
    $('#bag-close').focus();
  }
  if (event.target.closest('[data-bag-link]')) setBagOpen(false);
  const change = event.target.closest('[data-change]');
  if (change) {
    const key = change.dataset.change;
    const [id, variantId] = key.split(':');
    const product = products.find(item => item.id === id);
    const variant = product && variantId ? product.variants.find(item => item.id === variantId) : null;
    const stock = variant ? variant.stock : product?.stock;
    if (!product || (variantId && !variant) || (Number(change.dataset.delta) > 0 && bag[key] >= Math.min(stock, 100))) {
      showToast('No more stock is available for this item.');
      return;
    }
    bag[key] += Number(change.dataset.delta);
    if (bag[key] <= 0) delete bag[key];
    saveBag();
    renderBag();
    const replacement = [...bagDrawer.querySelectorAll('[data-change]')].find(button => button.dataset.change === key && button.dataset.delta === change.dataset.delta && !button.disabled);
    (replacement || $('#bag-close')).focus();
  }
  const card = event.target.closest('[data-product-card]');
  if (card && !event.target.closest('a, button')) location.hash = `#/p/${card.dataset.productCard}`;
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
document.addEventListener('change', event => {
  if (event.target.matches('#product-detail input[name="product-size"]')) {
    const product = products.find(item => item.id === $('#product-detail [data-detail-add]').dataset.add);
    const variant = product?.variants.find(item => item.id === event.target.value);
    if (variant) {
      $('#product-stock').textContent = `${variant.stock} in stock`;
      $('#size-error').textContent = '';
    }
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
  if (event.key === 'Tab' && bagDrawer.classList.contains('show')) {
    const focusable = [...bagDrawer.querySelectorAll('button:not(:disabled), a[href], input:not(:disabled), textarea:not(:disabled)')].filter(element => element.getClientRects().length);
    if (event.shiftKey && document.activeElement === focusable[0]) {
      event.preventDefault();
      focusable[focusable.length - 1].focus();
    } else if (!event.shiftKey && document.activeElement === focusable[focusable.length - 1]) {
      event.preventDefault();
      focusable[0].focus();
    }
  }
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
document.addEventListener('submit', async event => {
  const form = event.target;
  if (form.id === 'review-form') {
    event.preventDefault();
    const result = $('#review-result');
    const button = form.querySelector('button');
    const fields = Object.fromEntries(new FormData(form));
    button.disabled = true;
    result.textContent = '';
    try {
      const response = await fetch('api/reviews.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product: form.dataset.product, name: fields.name, rating: Number(fields.rating), text: fields.text })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not submit the review.');
      form.reset();
      result.textContent = data.message;
    } catch (error) {
      console.error('Review submission failed:', error);
      result.textContent = error.message || 'Could not submit the review. Please try again later.';
    } finally {
      button.disabled = false;
    }
  }
});
$('#checkout-button').addEventListener('click', () => {
  $('#checkout-form').hidden = false;
  $('#checkout-name').focus();
});
$('#checkout-form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const submit = form.querySelector('button[type="submit"]');
  const errorMessage = $('#checkout-error');
  errorMessage.textContent = '';
  submit.disabled = true;
  try {
    const fields = Object.fromEntries(new FormData(form));
    const response = await fetch('api/orders.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...fields, items: bag, prices: Object.fromEntries(Object.keys(bag).map(key => {
        const product = products.find(item => item.id === key.split(':')[0]);
        return [key, Math.round(product.price * 100)];
      })) })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Could not submit your order.');
    for (const [key, quantity] of Object.entries(bag)) {
      const [id, variantId] = key.split(':');
      const product = products.find(item => item.id === id);
      if (variantId) {
        const variant = product.variants.find(item => item.id === variantId);
        variant.stock -= quantity;
        product.stock = product.variants.reduce((sum, item) => sum + item.stock, 0);
      } else {
        product.stock -= quantity;
      }
    }
    bag = {};
    saveBag();
    renderBag();
    renderChrome();
    const productMatch = location.hash.match(/^#\/p\/([\w-]+)$/);
    const collectionMatch = location.hash.match(/^#\/c\/([\w-]+)$/);
    const searchMatch = location.hash.match(/^#\/search\/(.+)$/);
    if (productMatch) {
      const product = products.find(item => item.id === productMatch[1]);
      if (product) renderProduct(product);
    } else if (collectionMatch && collections[collectionMatch[1]]) {
      renderCollection(collectionMatch[1]);
    } else if (searchMatch) {
      renderCollection('all', decodeURIComponent(searchMatch[1]));
    }
    form.reset();
    form.hidden = true;
    $('#checkout-success').textContent = `Order #${result.orderId} submitted. No payment was collected.`;
  } catch (error) {
    console.error('Order submission failed:', error);
    errorMessage.textContent = error instanceof TypeError || error instanceof SyntaxError
      ? 'The connection failed. Your order may have been submitted; please check with the store before retrying.'
      : error.message || 'Could not submit your order. Please check with the store before retrying.';
  } finally {
    submit.disabled = false;
  }
});

async function start() {
  startHeroSlideshow();
  try {
    const response = await fetch('api/products.php', { cache: 'no-store' });
    if (!response.headers.get('content-type')?.toLowerCase().includes('application/json')) {
      throw new Error('The catalog endpoint did not return JSON. Make sure the site is served by PHP, not a static server.');
    }
    const data = await response.json();
    if (!response.ok || !Array.isArray(data.products)) throw new Error(data.error || 'Invalid catalog response.');
    products = data.products;
    try {
      const saved = JSON.parse(localStorage.getItem('moonberry-bag') || '{}');
      if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
        for (const [key, quantity] of Object.entries(saved)) {
          const [id, variantId, extra] = key.split(':');
          const product = products.find(item => item.id === id);
          const variant = product && variantId ? product.variants.find(item => item.id === variantId) : null;
          if (!product || extra !== undefined || (product.variants.length && !variant) || (!product.variants.length && variantId)) continue;
          const stock = variant ? variant.stock : product.stock;
          if (Number.isSafeInteger(quantity) && quantity > 0 && stock > 0) bag[key] = Math.min(quantity, stock, 100);
        }
      }
    } catch (error) {
      console.warn('Could not load the saved shopping bag.', error);
    }
    renderChrome();
    renderBag();
    route();
  } catch (error) {
    console.error('Could not load the catalog:', error);
    $('#catalog-error').hidden = false;
  }
}
start();
