/* ==========================================================================
   NGAO'S SHOE STORE — Ladies' Luxury Footwear Storefront Logic (v2)
   ========================================================================== */

const CURRENCIES = {
  SGD: { symbol: 'S$', rate: 1, freeShippingThreshold: 300, shippingCost: 22 },
  USD: { symbol: '$', rate: 0.74, freeShippingThreshold: 225, shippingCost: 16 },
  GBP: { symbol: '£', rate: 0.59, freeShippingThreshold: 180, shippingCost: 12 },
  EUR: { symbol: '€', rate: 0.69, freeShippingThreshold: 210, shippingCost: 15 },
};

const SIZE_CONVERSION = {
  EU: ['36', '37', '38', '39', '40', '41'],
  UK: ['3', '4', '5', '6', '7', '8'],
  US: ['6', '7', '8', '9', '10', '11'],
};

const PRODUCTS = [
  {
    id: 'toteme-sculpted-boot',
    brand: 'Toteme',
    name: 'Sculpted Patent Heel Ankle Boot',
    colorway: 'Obsidian Gloss Patent',
    category: 'boots',
    heelGroup: 'mid',
    heelLabel: '75mm Heel',
    colorGroup: 'black',
    swatches: ['#111111', '#5c1624'],
    priceSGD: 890,
    compareAtSGD: null,
    badge: 'NEW IN',
    isNew: true,
    image: 'images/ladies-hero-boots.jpg',
    hoverImage: 'images/ladies-heels-1.jpg',
    gallery: ['images/ladies-hero-boots.jpg', 'images/ladies-heels-1.jpg', 'images/ladies-boots-3.jpg'],
    sizes: ['36', '37', '38', '39', '40', '41'],
    description:
      'Cut in Stockholm and crafted in Italy from high-gloss patent calfskin. Features an elongated architectural toe, concealed side zip, and a poised 75mm sculptural heel.',
    specs: [
      '100% Italian patent calfskin leather',
      '75mm architectural tapered heel',
      'Cushioned leather footbed & leather outsole',
      'Handmade in Italy',
    ],
  },
  {
    id: 'aeyde-uma-maryjane',
    brand: 'Aeyde',
    name: 'Uma Glazed Mary Jane Ballet Flat',
    colorway: 'Deep Oxblood / Silver',
    category: 'flats',
    heelGroup: 'flat',
    heelLabel: '10mm Flat',
    colorGroup: 'oxblood',
    swatches: ['#5c1624', '#111111'],
    priceSGD: 485,
    compareAtSGD: null,
    badge: 'EXCLUSIVE',
    isNew: true,
    image: 'images/ladies-editorial-flats.jpg',
    hoverImage: 'images/editorial-loafers.jpg',
    gallery: ['images/ladies-editorial-flats.jpg', 'images/editorial-loafers.jpg', 'images/ladies-hero-boots.jpg'],
    sizes: ['36', '37', '38', '39', '40', '41'],
    description:
      'Berlin minimalism meets heritage Italian shoemaking. Supple oxblood nappa leather wraps a sleek square toe, finished with a delicate instep strap and signature red heel stitch.',
    specs: [
      'Glazed Italian calfskin upper & lining',
      'Adjustable instep strap with polished silver buckle',
      '10mm stacked leather micro-heel',
      'Handcrafted in family-run Tuscan atelier',
    ],
  },
  {
    id: 'byfar-sofia-ecru-boot',
    brand: 'By Far',
    name: 'Becca Square-Toe Lace-Up Boot',
    colorway: 'Warm Ecru Calfskin',
    category: 'boots',
    heelGroup: 'mid',
    heelLabel: '65mm Block',
    colorGroup: 'ecru',
    swatches: ['#e5ddd3', '#111111'],
    priceSGD: 720,
    compareAtSGD: null,
    badge: 'NEW IN',
    isNew: true,
    image: 'images/ladies-boots-3.jpg',
    hoverImage: 'images/ladies-hero-boots.jpg',
    gallery: ['images/ladies-boots-3.jpg', 'images/ladies-hero-boots.jpg', 'images/shoe-3.jpg'],
    sizes: ['36', '37', '38', '39', '40', '41'],
    description:
      'A crisp neutral boot shaped with a chiselled square toe and tonal cotton laces. Anchored on a stable flared block heel with an inner silver zip for effortless dressing.',
    specs: [
      'Butter-soft smooth calfskin leather',
      '65mm geometric flared block heel',
      'Front lace-up closure with inner side zip',
      'Leather lining & rubber-injected sole',
    ],
  },
  {
    id: 'therow-patent-pump',
    brand: 'The Row',
    name: 'Eve Pointed-Toe Patent Stiletto',
    colorway: 'Noir High-Shine Patent',
    category: 'heels',
    heelGroup: 'high',
    heelLabel: '95mm Stiletto',
    colorGroup: 'black',
    swatches: ['#111111'],
    priceSGD: 1150,
    compareAtSGD: null,
    badge: 'LOW STOCK',
    isNew: true,
    image: 'images/ladies-heels-1.jpg',
    hoverImage: 'images/ladies-pumps-2.jpg',
    gallery: ['images/ladies-heels-1.jpg', 'images/ladies-pumps-2.jpg', 'images/ladies-hero-boots.jpg'],
    sizes: ['36', '37', '38', '39', '40', '41'],
    description:
      'Pure architectural restraint. Sculpted with a razor-sharp pointed toe and a slender 95mm stiletto heel that elevates tailored trousers and evening silhouettes alike.',
    specs: [
      'Mirror-finish black patent leather',
      '95mm slender covered stiletto heel',
      'Full kidskin leather lining & sole',
      'Made in Italy',
    ],
  },
  {
    id: 'jilsander-penny-loafer',
    brand: 'Jil Sander',
    name: 'Sculpted Lug-Sole Penny Loafer',
    colorway: 'Jet Black Polished Calf',
    category: 'flats',
    heelGroup: 'mid',
    heelLabel: '35mm Lug',
    colorGroup: 'black',
    swatches: ['#111111', '#5c1624'],
    priceSGD: 940,
    compareAtSGD: null,
    badge: 'CRAFT',
    isNew: false,
    image: 'images/editorial-loafers.jpg',
    hoverImage: 'images/ladies-editorial-flats.jpg',
    gallery: ['images/editorial-loafers.jpg', 'images/ladies-editorial-flats.jpg', 'images/ladies-hero-boots.jpg'],
    sizes: ['36', '37', '38', '39', '40', '41'],
    description:
      'A modern womenswear staple balancing classic hand-sewn penny keeper detailing with a bold, lightweight rubberized commando sole.',
    specs: [
      'Polished Italian calfskin leather',
      'Traditional hand-stitched apron & penny slot',
      '35mm lightweight lugged rubber outsole',
      'Made in Italy',
    ],
  },
  {
    id: 'manolo-dorsay-suede',
    brand: 'Manolo Blahnik',
    name: 'BB D’Orsay Suede Stiletto Pump',
    colorway: 'Midnight Black Suede',
    category: 'heels',
    heelGroup: 'high',
    heelLabel: '90mm Stiletto',
    colorGroup: 'black',
    swatches: ['#111111', '#1565c0'],
    priceSGD: 840,
    compareAtSGD: 1050,
    badge: 'SALE',
    isNew: false,
    image: 'images/ladies-pumps-2.jpg',
    hoverImage: 'images/ladies-heels-1.jpg',
    gallery: ['images/ladies-pumps-2.jpg', 'images/ladies-heels-1.jpg', 'images/ladies-heels-4.jpg'],
    sizes: ['36', '37', '38', '39', '40', '41'],
    description:
      'An iconic low-cut D’Orsay silhouette crafted from velvety black goat suede. Engineered for poise and balance with a sculpted 90mm heel.',
    specs: [
      'Velvety Italian goat suede upper',
      'Graceful open-arch D’Orsay profile',
      '90mm suede-covered stiletto heel',
      'Signature leather sole, crafted in Italy',
    ],
  },
  {
    id: 'manolo-botanical-satin',
    brand: 'Manolo Blahnik',
    name: 'Lurum Botanical Silk Satin Pump',
    colorway: 'Cobalt / Rose Silk Print',
    category: 'heels',
    heelGroup: 'high',
    heelLabel: '95mm Stiletto',
    colorGroup: 'cobalt',
    swatches: ['#1565c0', '#111111'],
    priceSGD: 795,
    compareAtSGD: 990,
    badge: 'SALE',
    isNew: false,
    image: 'images/ladies-heels-4.jpg',
    hoverImage: 'images/ladies-pumps-2.jpg',
    gallery: ['images/ladies-heels-4.jpg', 'images/ladies-pumps-2.jpg', 'images/ladies-heels-1.jpg'],
    sizes: ['36', '37', '38', '39', '40', '41'],
    description:
      'Luminous silk-blend satin printed with a painterly botanical motif. Finished with a razor-pointed toe and slender evening heel.',
    specs: [
      'Printed Italian silk-viscose satin upper',
      '95mm covered stiletto heel',
      'Padded cream kidskin insole',
      'Handmade in Italy',
    ],
  },
  {
    id: 'cp-women-achilles-gum',
    brand: 'Common Projects',
    name: 'Women’s Original Achilles Low Gum',
    colorway: 'Chalk White / Natural Gum',
    category: 'sneakers',
    heelGroup: 'flat',
    heelLabel: '20mm Sole',
    colorGroup: 'white',
    swatches: ['#ffffff', '#e5ddd3'],
    priceSGD: 515,
    compareAtSGD: 595,
    badge: 'SALE',
    isNew: false,
    image: 'images/shoe-3.jpg',
    hoverImage: 'images/ladies-boots-3.jpg',
    gallery: ['images/shoe-3.jpg', 'images/ladies-boots-3.jpg', 'images/editorial-loafers.jpg'],
    sizes: ['36', '37', '38', '39', '40', '41'],
    description:
      'Minimalist off-duty luxury cut on a sleeker women’s last. Crafted in Italy from supple tumbled white calfskin over a natural gum Margom cupsole.',
    specs: [
      'Full-grain Italian tumbled calfskin leather',
      'Tonal waxed cotton laces & leather lining',
      'Stitched Margom natural gum rubber sole',
      'Made in Italy',
    ],
  },
];

const LAUNCHES = [
  {
    id: 'launch-toteme-01',
    brand: "NGAO'S x TOTEME",
    name: 'Obsidian Patent Architectural Boot',
    priceSGD: 920,
    image: 'images/ladies-hero-boots.jpg',
    offsetHours: 14,
  },
  {
    id: 'launch-aeyde-02',
    brand: 'AEYDE ATELIER',
    name: 'Uma Oxblood Gallery Mary Jane',
    priceSGD: 510,
    image: 'images/ladies-editorial-flats.jpg',
    offsetHours: 38,
  },
  {
    id: 'launch-byfar-03',
    brand: 'BY FAR ARCHIVE',
    name: 'Becca Ecru Square-Toe Edition',
    priceSGD: 750,
    image: 'images/ladies-boots-3.jpg',
    offsetHours: 66,
  },
  {
    id: 'launch-manolo-04',
    brand: 'MANOLO BLAHNIK',
    name: 'Lurum Cobalt Silk Capsule Pump',
    priceSGD: 990,
    image: 'images/ladies-heels-4.jpg',
    offsetHours: 84,
  },
];

const VALID_IDS = new Set(PRODUCTS.map((p) => p.id));

function loadValidBag() {
  try {
    const raw = JSON.parse(localStorage.getItem('ngao_ladies_bag') || '[]');
    return Array.isArray(raw) ? raw.filter((item) => VALID_IDS.has(item.id)) : [];
  } catch {
    return [];
  }
}

function loadValidWishlist() {
  try {
    const raw = JSON.parse(localStorage.getItem('ngao_ladies_wishlist') || '[]');
    return Array.isArray(raw) ? raw.filter((id) => VALID_IDS.has(id)) : [];
  } catch {
    return [];
  }
}

// Read initial URL filters for shareable links
const initialParams = new URLSearchParams(window.location.search);

const state = {
  currency: localStorage.getItem('ngao_currency') || 'SGD',
  category: initialParams.get('category') || 'all',
  heel: initialParams.get('heel') || 'all',
  color: initialParams.get('color') || 'all',
  brand: initialParams.get('brand') || 'all',
  sort: initialParams.get('sort') || 'featured',
  bag: loadValidBag(),
  wishlist: loadValidWishlist(),
  enteredDraws: JSON.parse(localStorage.getItem('ngao_ladies_draws') || '{}'),
  promoApplied: false,
  activeSlide: 0,
  activeProductId: null,
  sizeSystem: 'EU',
  selectedSizeIdx: 2,
  activeLaunchId: null,
};

const launchTargets = Object.fromEntries(
  LAUNCHES.map((l) => [l.id, Date.now() + l.offsetHours * 3600 * 1000 + 27 * 60 * 1000])
);

/* ==========================================================================
   Helpers
   ========================================================================== */

function formatPrice(sgdAmount) {
  const cur = CURRENCIES[state.currency] || CURRENCIES.SGD;
  const converted = Math.round(sgdAmount * cur.rate);
  return `${cur.symbol}${converted.toLocaleString()}`;
}

function saveState() {
  localStorage.setItem('ngao_currency', state.currency);
  localStorage.setItem('ngao_ladies_bag', JSON.stringify(state.bag));
  localStorage.setItem('ngao_ladies_wishlist', JSON.stringify(state.wishlist));
  localStorage.setItem('ngao_ladies_draws', JSON.stringify(state.enteredDraws));
}

function syncUrlParams() {
  const params = new URLSearchParams();
  if (state.category !== 'all') params.set('category', state.category);
  if (state.heel !== 'all') params.set('heel', state.heel);
  if (state.color !== 'all') params.set('color', state.color);
  if (state.brand !== 'all') params.set('brand', state.brand);
  if (state.sort !== 'featured') params.set('sort', state.sort);
  const query = params.toString();
  const nextUrl = query ? `${window.location.pathname}?${query}` : window.location.pathname;
  window.history.replaceState(null, '', nextUrl);
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

/* ==========================================================================
   Rendering: Catalog, Launches, Designers
   ========================================================================== */

function getFilteredProducts() {
  let list = [...PRODUCTS];

  if (state.category === 'sale') {
    list = list.filter((p) => p.compareAtSGD !== null);
  } else if (state.category !== 'all') {
    list = list.filter((p) => p.category === state.category);
  }

  if (state.heel !== 'all') {
    list = list.filter((p) => p.heelGroup === state.heel);
  }

  if (state.color !== 'all') {
    list = list.filter((p) => p.colorGroup === state.color);
  }

  if (state.brand !== 'all') {
    list = list.filter((p) => p.brand === state.brand);
  }

  if (state.sort === 'price-asc') {
    list.sort((a, b) => a.priceSGD - b.priceSGD);
  } else if (state.sort === 'price-desc') {
    list.sort((a, b) => b.priceSGD - a.priceSGD);
  } else if (state.sort === 'newest') {
    list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
  }

  return list;
}

function renderCatalog() {
  syncUrlParams();
  const grid = document.getElementById('product-grid');
  const countEl = document.getElementById('result-count');
  const headingEl = document.getElementById('catalog-heading');
  const brandChip = document.getElementById('active-brand-chip');
  const brandLabel = document.getElementById('active-brand-label');

  const categoryTitles = {
    all: "NEW IN: WOMEN'S SHOES",
    heels: 'HEELS & PUMPS',
    boots: 'ANKLE BOOTS',
    flats: 'BALLET FLATS & LOAFERS',
    sneakers: 'LUXURY SNEAKERS',
    sale: 'ARCHIVE SALE',
  };
  headingEl.textContent = categoryTitles[state.category] || "WOMEN'S SHOES";

  if (state.brand !== 'all') {
    brandChip.hidden = false;
    brandLabel.textContent = `DESIGNER: ${state.brand}`;
  } else {
    brandChip.hidden = true;
  }

  const products = getFilteredProducts();
  countEl.textContent = `${products.length} ${products.length === 1 ? 'STYLE' : 'STYLES'}`;

  if (products.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; padding: 4rem 1rem; text-align: center; border: 1px solid var(--border-hairline);">
        <p style="margin: 0 0 1rem; color: var(--ink-secondary);">No silhouettes match your current filter selection.</p>
        <button type="button" class="btn btn--outline" id="reset-filters-btn">RESET ALL FILTERS</button>
      </div>
    `;
    document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
      state.category = 'all';
      state.heel = 'all';
      state.color = 'all';
      state.brand = 'all';
      syncFilterControls();
      renderCatalog();
    });
    return;
  }

  grid.innerHTML = products
    .map((product) => {
      const isSaved = state.wishlist.includes(product.id);
      const isSale = product.compareAtSGD !== null;
      return `
        <article class="product-card" data-product-id="${product.id}">
          <div class="product-card__media" data-open-product="${product.id}">
            ${
              product.badge
                ? `<span class="product-badge ${isSale ? 'product-badge--sale' : ''}">${product.badge}</span>`
                : ''
            }
            <button
              type="button"
              class="wishlist-btn ${isSaved ? 'is-saved' : ''}"
              data-toggle-wishlist="${product.id}"
              aria-label="${isSaved ? 'Remove from wishlist' : 'Save to wishlist'}"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
            <img
              src="${product.image}"
              alt="${product.brand} ${product.name} in ${product.colorway}"
              class="product-card__img"
              loading="lazy"
              width="500"
              height="500"
            >
            <img
              src="${product.hoverImage}"
              alt=""
              aria-hidden="true"
              class="product-card__img product-card__img--hover"
              loading="lazy"
              width="500"
              height="500"
            >
            <span class="heel-spec-pill">${product.heelLabel}</span>
            <div class="quick-sizes" aria-label="Quick add size">
              <span class="quick-sizes__label">QUICK ADD (EU)</span>
              <div class="quick-sizes__row">
                ${product.sizes
                  .map(
                    (sz) =>
                      `<button type="button" class="quick-size-btn" data-quick-add="${product.id}" data-size="EU ${sz}">${sz}</button>`
                  )
                  .join('')}
              </div>
            </div>
          </div>

          <div class="product-card__body" data-open-product="${product.id}">
            <div class="product-card__top-row">
              <span class="product-card__brand">${product.brand}</span>
              <span class="card-swatches" aria-hidden="true">
                ${product.swatches.map((hex) => `<span class="swatch-dot" style="background:${hex}"></span>`).join('')}
              </span>
            </div>
            <h3 class="product-card__name">${product.name}</h3>
            <span class="product-card__color">${product.colorway}</span>
            <div class="product-card__price">
              <span class="${isSale ? 'price-sale' : ''}">${formatPrice(product.priceSGD)}</span>
              ${isSale ? `<span class="price-compare">${formatPrice(product.compareAtSGD)}</span>` : ''}
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderLaunches() {
  const grid = document.getElementById('launches-grid');
  grid.innerHTML = LAUNCHES.map((item) => {
    const ticket = state.enteredDraws[item.id];
    return `
      <article class="launch-card" data-launch-id="${item.id}">
        <div class="launch-card__media">
          <span class="launch-card__status">DRAW OPEN</span>
          <img src="${item.image}" alt="${item.brand} ${item.name}" loading="lazy" width="500" height="375">
        </div>
        <div class="launch-card__body">
          <span class="launch-card__brand">${item.brand}</span>
          <h3 class="launch-card__name">${item.name}</h3>
          <span class="launch-card__price">${formatPrice(item.priceSGD)}</span>
          <div class="countdown-grid" data-countdown="${item.id}" aria-label="Time remaining to enter draw">
            <div class="countdown-unit"><span class="countdown-val" data-d>00</span><span class="countdown-lbl">DAYS</span></div>
            <div class="countdown-unit"><span class="countdown-val" data-h>00</span><span class="countdown-lbl">HRS</span></div>
            <div class="countdown-unit"><span class="countdown-val" data-m>00</span><span class="countdown-lbl">MIN</span></div>
            <div class="countdown-unit"><span class="countdown-val" data-s>00</span><span class="countdown-lbl">SEC</span></div>
          </div>
          <button
            type="button"
            class="btn btn--light btn--full launch-card__cta ${ticket ? 'is-entered' : ''}"
            data-open-raffle="${item.id}"
          >
            ${ticket ? `ENTERED (${ticket.size}) ✓` : 'ENTER DRAW'}
          </button>
        </div>
      </article>
    `;
  }).join('');
  updateCountdowns();
}

function updateCountdowns() {
  const now = Date.now();
  for (const item of LAUNCHES) {
    const el = document.querySelector(`[data-countdown="${item.id}"]`);
    if (!el) continue;
    const diff = Math.max(0, launchTargets[item.id] - now);
    const days = Math.floor(diff / 86400000);
    const hrs = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    el.querySelector('[data-d]').textContent = String(days).padStart(2, '0');
    el.querySelector('[data-h]').textContent = String(hrs).padStart(2, '0');
    el.querySelector('[data-m]').textContent = String(mins).padStart(2, '0');
    el.querySelector('[data-s]').textContent = String(secs).padStart(2, '0');
  }
}

function renderBrandsDirectory() {
  const brandCounts = PRODUCTS.reduce((acc, p) => {
    acc[p.brand] = (acc[p.brand] || 0) + 1;
    return acc;
  }, {});

  const brands = Object.keys(brandCounts).sort();

  const select = document.getElementById('brand-filter');
  select.innerHTML =
    '<option value="all">All Designers</option>' +
    brands.map((b) => `<option value="${b}">${b}</option>`).join('');

  const extraShowcaseBrands = ['Khaite'];
  const allGridBrands = [...brands, ...extraShowcaseBrands];

  const grid = document.getElementById('brands-grid');
  grid.innerHTML = allGridBrands
    .map((brand) => {
      const count = brandCounts[brand] || 0;
      return `
        <button type="button" class="brand-tile" data-select-brand="${brand}">
          <span>${brand}</span>
          <span class="brand-tile__count">${count > 0 ? `${count}` : 'SOON'}</span>
        </button>
      `;
    })
    .join('');
}

function syncFilterControls() {
  document.querySelectorAll('#category-pills .category-pill').forEach((pill) => {
    const active = pill.dataset.category === state.category;
    pill.classList.toggle('is-active', active);
    pill.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('#heel-filter-pills .subfilter-pill').forEach((pill) => {
    pill.classList.toggle('is-active', pill.dataset.heel === state.heel);
  });
  document.querySelectorAll('#color-filter-pills .subfilter-pill').forEach((pill) => {
    pill.classList.toggle('is-active', pill.dataset.color === state.color);
  });
  document.getElementById('brand-filter').value = state.brand;
  document.getElementById('sort-select').value = state.sort;
}

/* ==========================================================================
   Shopping Bag & Wishlist
   ========================================================================== */

function addToBag(productId, sizeLabel) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = state.bag.find((item) => item.id === productId && item.size === sizeLabel);
  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({ id: productId, size: sizeLabel, qty: 1 });
  }
  saveState();
  renderBag();
  showToast(`Added ${product.brand} (${sizeLabel}) to bag`);
}

function renderBag() {
  const totalQty = state.bag.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('bag-count').textContent = totalQty;
  document.getElementById('drawer-bag-count').textContent = totalQty;

  const container = document.getElementById('bag-items');
  const footer = document.getElementById('bag-footer');
  const cur = CURRENCIES[state.currency] || CURRENCIES.SGD;

  const subtotalSGD = state.bag.reduce((sum, item) => {
    const prod = PRODUCTS.find((p) => p.id === item.id);
    return sum + (prod ? prod.priceSGD * item.qty : 0);
  }, 0);

  const remainingSGD = Math.max(0, 300 - subtotalSGD);
  const progress = Math.min(100, (subtotalSGD / 300) * 100);
  const meterText = document.getElementById('shipping-meter-text');
  const meterFill = document.getElementById('shipping-meter-fill');
  meterFill.style.width = `${progress}%`;
  meterText.innerHTML =
    remainingSGD === 0 && subtotalSGD > 0
      ? '<strong>COMPLIMENTARY EXPRESS SHIPPING UNLOCKED</strong>'
      : `ADD <strong>${formatPrice(remainingSGD)}</strong> MORE FOR COMPLIMENTARY EXPRESS SHIPPING`;

  if (state.bag.length === 0) {
    container.innerHTML = `
      <div class="bag-empty">
        <p>Your shopping bag is currently empty.</p>
        <button type="button" class="btn btn--outline" id="bag-continue-btn">EXPLORE WOMEN'S SHOES</button>
      </div>
    `;
    footer.hidden = true;
    document.getElementById('bag-continue-btn')?.addEventListener('click', () => {
      document.getElementById('bag-drawer').close();
    });
    return;
  }

  footer.hidden = false;
  container.innerHTML = state.bag
    .map((item) => {
      const prod = PRODUCTS.find((p) => p.id === item.id);
      if (!prod) return '';
      return `
        <div class="bag-item">
          <img src="${prod.image}" alt="${prod.name}" class="bag-item__img" width="82" height="82">
          <div>
            <div class="bag-item__top">
              <div>
                <div class="bag-item__brand">${prod.brand}</div>
                <div class="bag-item__name">${prod.name}</div>
                <div class="bag-item__meta">Size: ${item.size} &middot; ${prod.colorway}</div>
              </div>
              <button type="button" class="bag-item__remove" data-remove-bag="${item.id}|${item.size}">Remove</button>
            </div>
            <div class="bag-item__bottom">
              <div class="qty-control">
                <button type="button" data-qty-delta="-1" data-bag-key="${item.id}|${item.size}" aria-label="Decrease quantity">&minus;</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-delta="1" data-bag-key="${item.id}|${item.size}" aria-label="Increase quantity">+</button>
              </div>
              <strong>${formatPrice(prod.priceSGD * item.qty)}</strong>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  const discountSGD = state.promoApplied ? Math.round(subtotalSGD * 0.1) : 0;
  const discountedSGD = subtotalSGD - discountSGD;
  const shippingSGD = discountedSGD >= 300 ? 0 : Math.round(cur.shippingCost / cur.rate);
  const totalSGD = discountedSGD + shippingSGD;

  document.getElementById('bag-subtotal').textContent = formatPrice(subtotalSGD);
  document.getElementById('bag-discount-row').hidden = !state.promoApplied;
  document.getElementById('bag-discount').textContent = `-${formatPrice(discountSGD)}`;
  document.getElementById('bag-shipping').textContent = shippingSGD === 0 ? 'FREE' : formatPrice(shippingSGD);
  document.getElementById('bag-total').textContent = formatPrice(totalSGD);
}

function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  const product = PRODUCTS.find((p) => p.id === productId);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    showToast(`Removed ${product?.brand || 'item'} from wishlist`);
  } else {
    state.wishlist.push(productId);
    showToast(`Saved ${product?.brand || 'item'} to wishlist`);
  }
  saveState();
  renderCatalog();
  renderWishlist();
  if (state.activeProductId === productId) {
    updateModalWishlistButton(productId);
  }
}

function renderWishlist() {
  const badge = document.getElementById('wishlist-count');
  badge.textContent = state.wishlist.length;
  badge.hidden = state.wishlist.length === 0;

  const container = document.getElementById('wishlist-items');
  if (state.wishlist.length === 0) {
    container.innerHTML = `<div class="bag-empty"><p>No saved footwear yet. Tap the heart icon on any silhouette to save it here.</p></div>`;
    return;
  }

  container.innerHTML = state.wishlist
    .map((id) => {
      const prod = PRODUCTS.find((p) => p.id === id);
      if (!prod) return '';
      return `
        <div class="bag-item">
          <img src="${prod.image}" alt="${prod.name}" class="bag-item__img" width="82" height="82">
          <div>
            <div class="bag-item__top">
              <div>
                <div class="bag-item__brand">${prod.brand}</div>
                <div class="bag-item__name">${prod.name}</div>
                <div class="bag-item__meta">${formatPrice(prod.priceSGD)}</div>
              </div>
              <button type="button" class="bag-item__remove" data-toggle-wishlist="${prod.id}">Remove</button>
            </div>
            <div class="bag-item__bottom">
              <button type="button" class="btn btn--outline" style="min-height:32px; padding:0.3rem 0.75rem;" data-open-product="${prod.id}">SELECT SIZE</button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');
}

/* ==========================================================================
   Modals: Upgraded Product Quick View, Raffle Entry, Search, Checkout
   ========================================================================== */

function updateModalWishlistButton(productId) {
  const btn = document.getElementById('modal-wishlist-toggle');
  const saved = state.wishlist.includes(productId);
  btn.textContent = saved ? 'SAVED IN WISHLIST ✓' : 'SAVE TO WISHLIST';
}

function renderModalSizes() {
  const sizes = SIZE_CONVERSION[state.sizeSystem] || SIZE_CONVERSION.EU;
  const sizeGrid = document.getElementById('modal-size-grid');
  sizeGrid.innerHTML = sizes
    .map(
      (val, idx) =>
        `<button type="button" class="size-option-btn ${idx === state.selectedSizeIdx ? 'is-selected' : ''}" data-modal-size-idx="${idx}">${state.sizeSystem} ${val}</button>`
    )
    .join('');

  document.querySelectorAll('.size-sys-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.sizeSys === state.sizeSystem);
  });

  const activeLabel = `${state.sizeSystem} ${sizes[state.selectedSizeIdx]}`;
  document.getElementById('modal-add-to-bag').textContent = `ADD TO BAG — ${activeLabel}`;
}

function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  state.activeProductId = productId;
  state.selectedSizeIdx = 2;

  const img = document.getElementById('modal-product-img');
  img.src = product.image;
  img.alt = `${product.brand} ${product.name}`;

  const badge = document.getElementById('modal-product-badge');
  if (product.badge) {
    badge.textContent = product.badge;
    badge.className = `product-badge ${product.compareAtSGD ? 'product-badge--sale' : ''}`;
    badge.hidden = false;
  } else {
    badge.hidden = true;
  }

  document.getElementById('modal-heel-badge').textContent = product.heelLabel;

  // Multi-angle thumbnail switcher
  const thumbs = document.getElementById('modal-thumbs');
  thumbs.innerHTML = product.gallery
    .map(
      (src, idx) => `
      <button type="button" class="modal-thumb-btn ${idx === 0 ? 'is-active' : ''}" data-modal-thumb="${src}" aria-label="View angle ${idx + 1}">
        <img src="${src}" alt="" width="120" height="120">
      </button>
    `
    )
    .join('');

  document.getElementById('modal-product-brand').textContent = product.brand;
  document.getElementById('modal-product-title').textContent = product.name;
  document.getElementById('modal-product-colorway').textContent = `${product.colorway} · ${product.heelLabel}`;
  document.getElementById('modal-product-desc').textContent = product.description;

  const isSale = product.compareAtSGD !== null;
  document.getElementById('modal-product-price').innerHTML = `
    <span class="${isSale ? 'price-sale' : ''}">${formatPrice(product.priceSGD)}</span>
    ${isSale ? `<span class="price-compare">${formatPrice(product.compareAtSGD)}</span>` : ''}
  `;

  renderModalSizes();

  document.getElementById('modal-product-specs').innerHTML = product.specs
    .map((spec) => `<li>${spec}</li>`)
    .join('');

  // Related silhouettes ("You May Also Like")
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);
  document.getElementById('modal-related-grid').innerHTML = related
    .map(
      (r) => `
      <button type="button" class="related-card" data-open-product="${r.id}">
        <img src="${r.image}" alt="${r.name}" width="120" height="120">
        <div class="related-card__brand">${r.brand}</div>
        <div class="related-card__price">${formatPrice(r.priceSGD)}</div>
      </button>
    `
    )
    .join('');

  updateModalWishlistButton(productId);
  document.getElementById('wishlist-drawer').close();
  document.getElementById('search-modal').close();
  const modal = document.getElementById('product-modal');
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}

function openRaffleModal(launchId) {
  const launch = LAUNCHES.find((l) => l.id === launchId);
  if (!launch) return;
  state.activeLaunchId = launchId;

  document.getElementById('raffle-modal-title').textContent = `${launch.brand} — ${launch.name}`;
  document.getElementById('raffle-modal-price').textContent = `RETAIL: ${formatPrice(launch.priceSGD)}`;

  const existing = state.enteredDraws[launchId];
  const form = document.getElementById('raffle-form');
  const conf = document.getElementById('raffle-confirmation');

  if (existing) {
    form.hidden = true;
    conf.hidden = false;
    document.getElementById('raffle-ticket-id').textContent = `${existing.ticket} (${existing.size})`;
  } else {
    form.hidden = false;
    conf.hidden = true;
    form.reset();
  }

  document.getElementById('raffle-modal').showModal();
}

function renderSearchResults(query) {
  const resultsEl = document.getElementById('search-results');
  const q = query.trim().toLowerCase();
  const matches = q
    ? PRODUCTS.filter(
        (p) =>
          p.brand.toLowerCase().includes(q) ||
          p.name.toLowerCase().includes(q) ||
          p.colorway.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.heelLabel.toLowerCase().includes(q)
      )
    : PRODUCTS.slice(0, 4);

  if (matches.length === 0) {
    resultsEl.innerHTML = `<p style="color: var(--ink-muted); padding: 1rem 0;">No women's shoes found for "${query}".</p>`;
    return;
  }

  resultsEl.innerHTML = matches
    .map(
      (p) => `
      <button type="button" class="search-result-item" data-open-product="${p.id}">
        <img src="${p.image}" alt="${p.name}" width="60" height="60">
        <div>
          <div class="product-card__brand">${p.brand}</div>
          <div style="font-size:13.5px;">${p.name}</div>
          <div style="font-size:12px; color:var(--ink-muted);">${p.colorway} &middot; ${p.heelLabel}</div>
        </div>
        <strong>${formatPrice(p.priceSGD)}</strong>
      </button>
    `
    )
    .join('');
}

function openCheckoutModal() {
  document.getElementById('bag-drawer').close();
  const summary = document.getElementById('checkout-summary');
  const subtotalSGD = state.bag.reduce((sum, item) => {
    const p = PRODUCTS.find((x) => x.id === item.id);
    return sum + (p ? p.priceSGD * item.qty : 0);
  }, 0);
  const discountSGD = state.promoApplied ? Math.round(subtotalSGD * 0.1) : 0;
  const totalSGD = subtotalSGD - discountSGD;

  summary.innerHTML =
    state.bag
      .map((item) => {
        const p = PRODUCTS.find((x) => x.id === item.id);
        return `<div class="checkout-summary__line"><span>${item.qty} &times; ${p.brand} ${p.name} (${item.size})</span><span>${formatPrice(p.priceSGD * item.qty)}</span></div>`;
      })
      .join('') +
    (state.promoApplied
      ? `<div class="checkout-summary__line"><span>Promo NGAO10 (-10%)</span><span>-${formatPrice(discountSGD)}</span></div>`
      : '') +
    `<div class="checkout-summary__line checkout-summary__line--total"><span>TOTAL DUE</span><span>${formatPrice(totalSGD)}</span></div>`;

  document.getElementById('checkout-form').hidden = false;
  document.getElementById('checkout-success').hidden = true;
  document.getElementById('checkout-modal').showModal();
}

/* ==========================================================================
   Hero Carousel
   ========================================================================== */

let heroInterval;
function setHeroSlide(index) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  state.activeSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, i) => {
    const active = i === state.activeSlide;
    slide.classList.toggle('is-active', active);
    slide.setAttribute('aria-hidden', String(!active));
  });
  dots.forEach((dot, i) => {
    const active = i === state.activeSlide;
    dot.classList.toggle('is-active', active);
    dot.setAttribute('aria-selected', String(active));
  });
}

function startHeroAutoplay() {
  clearInterval(heroInterval);
  heroInterval = setInterval(() => setHeroSlide(state.activeSlide + 1), 7000);
}

/* ==========================================================================
   Safari Fallback for <dialog closedby="any"> (Modern Web Guidance)
   ========================================================================== */

function setupDialogLightDismissFallback() {
  if ('closedBy' in HTMLDialogElement.prototype) return;

  const isOutside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };

  for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      if (dialog.classList.contains('side-drawer')) {
        const sheet = dialog.querySelector('.side-drawer__sheet');
        pressedOutside = sheet && !sheet.contains(e.target);
      } else {
        pressedOutside = isOutside(e, dialog);
      }
    });
    dialog.addEventListener('pointerup', (e) => {
      if (dialog.classList.contains('side-drawer')) {
        const sheet = dialog.querySelector('.side-drawer__sheet');
        if (pressedOutside && sheet && !sheet.contains(e.target)) dialog.close();
      } else if (pressedOutside && isOutside(e, dialog)) {
        dialog.close();
      }
    });
  }
}

/* ==========================================================================
   Initialization & Event Wiring
   ========================================================================== */

function scrollToCatalog() {
  document.getElementById('catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function init() {
  const currencySelect = document.getElementById('currency-select');
  currencySelect.value = state.currency;
  currencySelect.addEventListener('change', (e) => {
    state.currency = e.target.value;
    saveState();
    renderCatalog();
    renderLaunches();
    renderBag();
    renderWishlist();
    const cur = CURRENCIES[state.currency];
    document.getElementById('shipping-promo-text').innerHTML =
      `COMPLIMENTARY EXPRESS SHIPPING ON ORDERS OVER ${cur.symbol}${cur.freeShippingThreshold} — USE CODE <strong>NGAO10</strong> FOR 10% OFF`;
  });

  renderBrandsDirectory();
  syncFilterControls();
  renderCatalog();
  renderLaunches();
  renderBag();
  renderWishlist();
  startHeroAutoplay();
  setInterval(updateCountdowns, 1000);
  setupDialogLightDismissFallback();

  // Mega-menu toggle
  const megaTrigger = document.getElementById('footwear-mega-trigger');
  const megaMenu = document.getElementById('footwear-mega-menu');
  const closeMega = () => {
    megaMenu.hidden = true;
    megaTrigger.setAttribute('aria-expanded', 'false');
  };
  megaTrigger.addEventListener('click', () => {
    const nextOpen = megaMenu.hidden;
    megaMenu.hidden = !nextOpen;
    megaTrigger.setAttribute('aria-expanded', String(nextOpen));
  });
  document.addEventListener('click', (e) => {
    if (!megaMenu.hidden && !megaMenu.contains(e.target) && e.target !== megaTrigger) {
      closeMega();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !megaMenu.hidden) closeMega();
  });

  // Delegated clicks across the page
  document.addEventListener('click', (e) => {
    const target = e.target;

    const quickBtn = target.closest('[data-quick-add]');
    if (quickBtn) {
      e.stopPropagation();
      addToBag(quickBtn.dataset.quickAdd, quickBtn.dataset.size);
      return;
    }

    const wishBtn = target.closest('[data-toggle-wishlist]');
    if (wishBtn) {
      e.stopPropagation();
      toggleWishlist(wishBtn.dataset.toggleWishlist);
      return;
    }

    const openProd = target.closest('[data-open-product]');
    if (openProd) {
      openProductModal(openProd.dataset.openProduct);
      return;
    }

    const raffleBtn = target.closest('[data-open-raffle]');
    if (raffleBtn) {
      openRaffleModal(raffleBtn.dataset.openRaffle);
      return;
    }

    const pill = target.closest('[data-category]');
    if (pill) {
      state.category = pill.dataset.category;
      syncFilterControls();
      renderCatalog();
      return;
    }

    const heelPill = target.closest('[data-heel]');
    if (heelPill) {
      state.heel = heelPill.dataset.heel;
      syncFilterControls();
      renderCatalog();
      return;
    }

    const colorPill = target.closest('[data-color]');
    if (colorPill) {
      state.color = colorPill.dataset.color;
      syncFilterControls();
      renderCatalog();
      return;
    }

    const catFilter = target.closest('[data-nav-filter], [data-hero-filter], [data-editorial-filter], [data-footer-cat], [data-mega-category], [data-mobile-cat]');
    if (catFilter) {
      const cat =
        catFilter.dataset.navFilter ||
        catFilter.dataset.heroFilter ||
        catFilter.dataset.editorialFilter ||
        catFilter.dataset.footerCat ||
        catFilter.dataset.megaCategory ||
        catFilter.dataset.mobileCat;
      state.category = cat;
      state.heel = 'all';
      state.color = 'all';
      state.brand = 'all';
      syncFilterControls();
      renderCatalog();
      closeMega();
      document.getElementById('mobile-nav-drawer').close();
      scrollToCatalog();
      return;
    }

    const brandBtn = target.closest('[data-select-brand], [data-mega-brand]');
    if (brandBtn) {
      const chosen = brandBtn.dataset.selectBrand || brandBtn.dataset.megaBrand;
      if (!PRODUCTS.some((p) => p.brand === chosen)) {
        showToast(`${chosen} Autumn / Winter collection arriving soon`);
        return;
      }
      state.brand = chosen;
      state.category = 'all';
      state.heel = 'all';
      state.color = 'all';
      syncFilterControls();
      renderCatalog();
      closeMega();
      scrollToCatalog();
      return;
    }

    const modalThumb = target.closest('[data-modal-thumb]');
    if (modalThumb) {
      document.getElementById('modal-product-img').src = modalThumb.dataset.modalThumb;
      document.querySelectorAll('.modal-thumb-btn').forEach((b) => {
        b.classList.toggle('is-active', b === modalThumb);
      });
      return;
    }

    const sizeSysBtn = target.closest('[data-size-sys]');
    if (sizeSysBtn) {
      state.sizeSystem = sizeSysBtn.dataset.sizeSys;
      renderModalSizes();
      return;
    }

    const modalSizeBtn = target.closest('[data-modal-size-idx]');
    if (modalSizeBtn) {
      state.selectedSizeIdx = Number(modalSizeBtn.dataset.modalSizeIdx);
      renderModalSizes();
      return;
    }

    const qtyBtn = target.closest('[data-qty-delta]');
    if (qtyBtn) {
      const [id, size] = qtyBtn.dataset.bagKey.split('|');
      const delta = Number(qtyBtn.dataset.qtyDelta);
      const item = state.bag.find((i) => i.id === id && i.size === size);
      if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
          state.bag = state.bag.filter((i) => !(i.id === id && i.size === size));
        }
        saveState();
        renderBag();
      }
      return;
    }

    const removeBtn = target.closest('[data-remove-bag]');
    if (removeBtn) {
      const [id, size] = removeBtn.dataset.removeBag.split('|');
      state.bag = state.bag.filter((i) => !(i.id === id && i.size === size));
      saveState();
      renderBag();
      return;
    }

    if (target.closest('.mobile-nav-anchor')) {
      document.getElementById('mobile-nav-drawer').close();
    }
  });

  // Toolbar dropdowns
  document.getElementById('brand-filter').addEventListener('change', (e) => {
    state.brand = e.target.value;
    renderCatalog();
  });
  document.getElementById('sort-select').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderCatalog();
  });
  document.getElementById('clear-brand-filter').addEventListener('click', () => {
    state.brand = 'all';
    syncFilterControls();
    renderCatalog();
  });

  // Hero controls
  document.getElementById('hero-prev').addEventListener('click', () => {
    setHeroSlide(state.activeSlide - 1);
    startHeroAutoplay();
  });
  document.getElementById('hero-next').addEventListener('click', () => {
    setHeroSlide(state.activeSlide + 1);
    startHeroAutoplay();
  });
  document.querySelectorAll('.hero-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      setHeroSlide(Number(dot.dataset.slideTo));
      startHeroAutoplay();
    });
  });

  // Header drawers & modals
  const bagDrawer = document.getElementById('bag-drawer');
  const wishlistDrawer = document.getElementById('wishlist-drawer');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  const searchModal = document.getElementById('search-modal');
  const productModal = document.getElementById('product-modal');
  const raffleModal = document.getElementById('raffle-modal');
  const checkoutModal = document.getElementById('checkout-modal');

  document.getElementById('bag-open-btn').addEventListener('click', () => bagDrawer.showModal());
  document.getElementById('bag-drawer-close').addEventListener('click', () => bagDrawer.close());

  document.getElementById('wishlist-open-btn').addEventListener('click', () => wishlistDrawer.showModal());
  document.getElementById('wishlist-drawer-close').addEventListener('click', () => wishlistDrawer.close());

  document.getElementById('mobile-menu-open').addEventListener('click', () => mobileDrawer.showModal());
  document.getElementById('mobile-nav-close').addEventListener('click', () => mobileDrawer.close());

  document.getElementById('search-open-btn').addEventListener('click', () => {
    renderSearchResults('');
    searchModal.showModal();
    document.getElementById('search-input').focus();
  });
  document.getElementById('search-modal-close').addEventListener('click', () => searchModal.close());
  document.getElementById('search-input').addEventListener('input', (e) => renderSearchResults(e.target.value));

  document.getElementById('product-modal-close').addEventListener('click', () => productModal.close());
  document.getElementById('modal-add-to-bag').addEventListener('click', () => {
    if (state.activeProductId) {
      const sizes = SIZE_CONVERSION[state.sizeSystem] || SIZE_CONVERSION.EU;
      const sizeLabel = `${state.sizeSystem} ${sizes[state.selectedSizeIdx]}`;
      addToBag(state.activeProductId, sizeLabel);
      productModal.close();
      bagDrawer.showModal();
    }
  });
  document.getElementById('modal-wishlist-toggle').addEventListener('click', () => {
    if (state.activeProductId) toggleWishlist(state.activeProductId);
  });

  // Raffle form
  document.getElementById('raffle-modal-close').addEventListener('click', () => raffleModal.close());
  document.getElementById('raffle-done-btn').addEventListener('click', () => raffleModal.close());
  document.getElementById('raffle-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const size = document.getElementById('raffle-size').value.split(' / ')[0];
    const ticket = `NGAO-${Math.floor(100000 + Math.random() * 900000)}`;
    state.enteredDraws[state.activeLaunchId] = { size, ticket };
    saveState();
    renderLaunches();
    document.getElementById('raffle-form').hidden = true;
    document.getElementById('raffle-confirmation').hidden = false;
    document.getElementById('raffle-ticket-id').textContent = `${ticket} (${size})`;
  });

  // Promo code
  document.getElementById('promo-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('promo-input');
    const status = document.getElementById('promo-status');
    if (input.value.trim().toUpperCase() === 'NGAO10') {
      state.promoApplied = true;
      status.textContent = 'CODE NGAO10 APPLIED — 10% OFF YOUR ORDER';
      status.style.color = '#166534';
      status.hidden = false;
      renderBag();
    } else {
      status.textContent = 'INVALID CODE — TRY NGAO10';
      status.style.color = '#b81d24';
      status.hidden = false;
    }
  });

  // Checkout
  document.getElementById('proceed-checkout-btn').addEventListener('click', openCheckoutModal);
  document.getElementById('checkout-modal-close').addEventListener('click', () => checkoutModal.close());
  document.getElementById('checkout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const ref = `#NSS-${Math.floor(100000 + Math.random() * 900000)}`;
    document.getElementById('order-ref').textContent = ref;
    document.getElementById('checkout-form').hidden = true;
    document.getElementById('checkout-success').hidden = false;
    state.bag = [];
    state.promoApplied = false;
    saveState();
    renderBag();
  });
  document.getElementById('checkout-done-btn').addEventListener('click', () => checkoutModal.close());

  // Newsletter
  document.getElementById('newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletter-email');
    const feedback = document.getElementById('newsletter-feedback');
    if (!email.value.includes('@')) {
      feedback.textContent = 'Please enter a valid email address.';
      feedback.style.color = '#b81d24';
      return;
    }
    feedback.textContent = "Welcome to Ngao's Shoe Store. Check your inbox for early Launch access.";
    feedback.style.color = '#166534';
    email.value = '';
  });
}

document.addEventListener('DOMContentLoaded', init);
