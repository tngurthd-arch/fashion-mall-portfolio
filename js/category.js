const CATEGORY_TREE = {
  all: {
    label: 'All',
    subs: [
      { key: 'all', label: '전체' },
      { key: 'fw26', label: 'Fall Winter 26' },
      { key: 'trending', label: 'New & Trending' },
      { key: 'down', label: 'Down / Outerwear' },
      { key: 'windstopper', label: 'Windstopper' },
    ],
  },
  men: {
    label: 'MEN',
    subs: [
      { key: 'all', label: 'ALL' },
      { key: 'fw26', label: 'Fall Winter 26' },
      { key: 'trending', label: 'New & Trending' },
      { key: 'down', label: 'Heavy / Light Down' },
    ],
  },
  women: {
    label: 'WOMEN',
    subs: [
      { key: 'all', label: 'ALL' },
      { key: 'fw26', label: 'Fall Winter 26' },
      { key: 'trending', label: 'New & Trending' },
      { key: 'windstopper', label: 'Windstopper' },
    ],
  },
  gear: {
    label: 'Gear',
    subs: [
      { key: 'all', label: 'ALL' },
      { key: 'camp', label: 'Camping Gear' },
      { key: 'acc', label: 'Accessories' },
    ],
  },
};

const CATEGORY_PRODUCTS = [
  {
    title: '2L Titanic Hooded Heavy Down Jacket',
    price: 329000,
    badges: ['BEST', 'NEW'],
    categories: ['men'],
    subs: ['fw26', 'down'],
    sizes: 'S M L XL',
    defaultColor: 'Light Grey',
    hoverImg: './assets/images/item1_2.jpg',
    variants: [
      { color: 'Light Grey', hex: '#d6d7d9', img: './assets/images/item1_1.jpg' },
      { color: 'Black', hex: '#151515', img: './assets/images/item1_2.jpg' },
    ],
  },
  {
    title: 'Toray 15D Airtastic Lightweight Down Jacket',
    price: 379000,
    badges: ['BEST', 'NEW'],
    categories: ['men'],
    subs: ['fw26', 'down'],
    sizes: 'S M L',
    defaultColor: 'Charcoal',
    hoverImg: './assets/images/item2_2.jpg',
    variants: [
      { color: 'Charcoal', hex: '#232426', img: './assets/images/item2_1.jpg' },
      { color: 'Fog', hex: '#cfd2d4', img: './assets/images/item2_2.jpg' },
    ],
  },
  {
    title: 'Windstopper Women’s Heavy Goose Down Jacket',
    price: 790000,
    badges: ['BEST', 'NEW'],
    categories: ['women'],
    subs: ['fw26', 'down', 'windstopper'],
    sizes: 'M L XL',
    defaultColor: 'Black',
    hoverImg: './assets/images/item3_2.jpg',
    variants: [
      { color: 'Black', hex: '#151515', img: './assets/images/item3_1.jpg' },
      { color: 'Light Grey', hex: '#d6d7d9', img: './assets/images/item3_2.jpg' },
    ],
  },
  {
    title: 'CityCamp Women’s Bouclé-Neck Heavy Down Jacket',
    price: 329000,
    badges: ['BEST', 'NEW'],
    categories: ['women'],
    subs: ['fw26', 'down'],
    sizes: 'S M L XL',
    defaultColor: 'Fog',
    hoverImg: './assets/images/item4_2.jpg',
    variants: [
      { color: 'Fog', hex: '#cfd2d4', img: './assets/images/item4_1.jpg' },
      { color: 'Charcoal', hex: '#232426', img: './assets/images/item4_2.jpg' },
    ],
  },
  {
    title: 'Air Flex 1000 Titanium Lightweight Goose Down Jacket',
    price: 650000,
    badges: ['BEST', 'NEW'],
    categories: ['men'],
    subs: ['trending', 'down'],
    sizes: 'S M L XL',
    defaultColor: 'Khaki Gray',
    hoverImg: './assets/images/trending-2.jpg',
    variants: [
      { color: 'Khaki Gray', hex: '#d6d7d9', img: './assets/images/trending-1.jpg' },
      { color: 'Black', hex: '#151515', img: './assets/images/trending-2.jpg' },
    ],
  },
  {
    title: 'Air Flex 1000 Titanium Lightweight Goose Down Jacket',
    price: 650000,
    badges: ['BEST', 'NEW'],
    categories: ['men'],
    subs: ['trending', 'down'],
    sizes: 'S M L XL',
    defaultColor: 'Black',
    hoverImg: './assets/images/trending-1.jpg',
    variants: [
      { color: 'Black', hex: '#151515', img: './assets/images/trending-2.jpg' },
      { color: 'Khaki Gray', hex: '#d6d7d9', img: './assets/images/trending-1.jpg' },
    ],
  },
  {
    title: 'Windstopper Women’s Heavy Goose Down Jacket',
    price: 790000,
    badges: ['BEST', 'NEW'],
    categories: ['women'],
    subs: ['trending', 'down', 'windstopper'],
    sizes: 'S M L',
    defaultColor: 'Chocolate Khaki',
    hoverImg: './assets/images/trending-4.jpg',
    variants: [
      { color: 'Chocolate Khaki', hex: '#232426', img: './assets/images/trending-3.jpg' },
      { color: 'Black', hex: '#cfd2d4', img: './assets/images/trending-4.jpg' },
    ],
  },
  {
    title: 'Windstopper Women’s Heavy Goose Down Jacket',
    price: 790000,
    badges: ['BEST', 'NEW'],
    categories: ['women'],
    subs: ['trending', 'down', 'windstopper'],
    sizes: 'S M L XL',
    defaultColor: 'Black',
    hoverImg: './assets/images/trending-3.jpg',
    variants: [
      { color: 'Black', hex: '#cfd2d4', img: './assets/images/trending-4.jpg' },
      { color: 'Chocolate Khaki', hex: '#232426', img: './assets/images/trending-3.jpg' },
    ],
  },
];

const params = new URLSearchParams(window.location.search);
let activeCat = CATEGORY_TREE[params.get('cat')] ? params.get('cat') : 'all';
let activeSub = params.get('sub') || 'all';
let activeSort = 'featured';

const tabsEl = document.getElementById('categoryTabs');
const subfiltersEl = document.getElementById('subfilterGroup');
const gridEl = document.getElementById('categoryGrid');
const emptyEl = document.getElementById('categoryEmpty');
const titleEl = document.getElementById('categoryTitle');
const breadcrumbEl = document.getElementById('breadcrumbCurrent');
const countEl = document.getElementById('categoryCount');
const sortEl = document.getElementById('sortSelect');

function formatKRW(amount) {
  return `${amount.toLocaleString('ko-KR')}원`;
}

function syncUrl() {
  const next = new URLSearchParams();
  if (activeCat !== 'all') next.set('cat', activeCat);
  if (activeSub !== 'all') next.set('sub', activeSub);
  const qs = next.toString();
  history.replaceState(null, '', qs ? `?${qs}` : window.location.pathname);
}

function renderTabs() {
  tabsEl.innerHTML = Object.entries(CATEGORY_TREE)
    .map(
      ([key, cfg]) => `
      <button type="button" class="category-tab ${key === activeCat ? 'is-active' : ''}" data-cat="${key}">
        ${cfg.label}
      </button>
    `
    )
    .join('');
}

function renderSubfilters() {
  const subs = CATEGORY_TREE[activeCat]?.subs || [];
  activeSub = subs.some((s) => s.key === activeSub) ? activeSub : 'all';

  subfiltersEl.innerHTML = subs
    .map(
      (s) => `
      <button type="button" class="subfilter-btn ${s.key === activeSub ? 'is-active' : ''}" data-sub="${s.key}">
        ${s.label}
      </button>
    `
    )
    .join('');
}

function bindCardEvents() {
  gridEl.querySelectorAll('.product-card').forEach((card) => {
    const mediaEl = card.querySelector('.product-media');
    const imgEl = card.querySelector('.product-media img');
    const labelEl = card.querySelector('.color-label');
    const swatches = card.querySelectorAll('.swatch');
    const defaultSrc = imgEl ? imgEl.getAttribute('src') : '';
    const defaultColor = card.dataset.defaultColor || '';
    const hoverSrc = card.dataset.hoverImg || '';

    if (mediaEl && imgEl && hoverSrc) {
      mediaEl.addEventListener('mouseenter', () => {
        imgEl.src = hoverSrc;
      });
    }

    swatches.forEach((btn) => {
      const apply = () => {
        swatches.forEach((s) => s.classList.remove('active', 'is-active'));
        btn.classList.add('active', 'is-active');
        if (btn.dataset.img && imgEl) imgEl.src = btn.dataset.img;
        if (btn.dataset.color && labelEl) labelEl.textContent = btn.dataset.color;
      };
      btn.addEventListener('mouseenter', apply);
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        apply();
      });
    });

    card.addEventListener('mouseleave', () => {
      if (imgEl && defaultSrc) imgEl.src = defaultSrc;
      if (labelEl && defaultColor) labelEl.textContent = defaultColor;
    });
  });
}

function renderProducts() {
  const filtered = CATEGORY_PRODUCTS.filter((item) => {
    const matchCat = activeCat === 'all' || item.categories.includes(activeCat);
    const matchSub = activeSub === 'all' || item.subs.includes(activeSub);
    return matchCat && matchSub;
  });

  if (activeSort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  if (activeSort === 'price-desc') filtered.sort((a, b) => b.price - a.price);

  const catLabel = CATEGORY_TREE[activeCat]?.label || 'All';
  const subLabel = CATEGORY_TREE[activeCat]?.subs.find((s) => s.key === activeSub)?.label;
  const heading = activeSub !== 'all' && subLabel ? `${catLabel} · ${subLabel}` : catLabel;

  titleEl.textContent = heading;
  breadcrumbEl.textContent = heading;
  countEl.textContent = `${filtered.length} items`;

  if (!filtered.length) {
    gridEl.innerHTML = '';
    emptyEl.hidden = false;
    return;
  }

  emptyEl.hidden = true;
  gridEl.innerHTML = filtered
    .map((item) => {
      const swatchesHtml = item.variants
        .map(
          (v, idx) => `
          <button
            type="button"
            class="swatch ${idx === 0 ? 'is-active' : ''}"
            data-color="${v.color}"
            data-img="${v.img}"
            style="background:${v.hex};"
            aria-label="${v.color}"
          ></button>
        `
        )
        .join('');

      const badgesHtml = item.badges
        .map((b) => `<span class="${b === 'NEW' ? 'badge-new' : 'badge-best'}">${b}</span>`)
        .join(' ');

      return `
        <article class="product-card" data-default-color="${item.defaultColor}" data-hover-img="${item.hoverImg}">
          <div class="product-media">
            <a href="./product.html" aria-label="${item.title} 상세보기">
              <img src="${item.variants[0].img}" alt="${item.title}" />
            </a>
            <div class="product-overlay">
              <div class="overlay-top">
                <div class="swatch-list" role="group" aria-label="색상 선택">
                  ${swatchesHtml}
                </div>
                <span class="color-label">${item.defaultColor}</span>
              </div>
              <div class="overlay-bottom">
                <span class="size-row">${item.sizes}</span>
              </div>
            </div>
          </div>
          <div class="product-meta">
            <p class="product-badges">${badgesHtml}</p>
            <h3 class="product-title"><a href="./product.html">${item.title}</a></h3>
            <p class="product-price">${formatKRW(item.price)}</p>
          </div>
        </article>
      `;
    })
    .join('');

  bindCardEvents();
}

tabsEl.addEventListener('click', (e) => {
  const tab = e.target.closest('.category-tab');
  if (!tab) return;
  activeCat = tab.dataset.cat;
  activeSub = 'all';
  syncUrl();
  renderTabs();
  renderSubfilters();
  renderProducts();
});

subfiltersEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.subfilter-btn');
  if (!btn) return;
  activeSub = btn.dataset.sub;
  syncUrl();
  renderSubfilters();
  renderProducts();
});

sortEl.addEventListener('change', (e) => {
  activeSort = e.target.value;
  renderProducts();
});

renderTabs();
renderSubfilters();
renderProducts();
