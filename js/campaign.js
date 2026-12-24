const FEATURE_THEMES = {
  fw26: {
    label: '26FW Edit',
    kicker: 'SPECIAL EXHIBITION · 2026 FW',
    title: 'Fall Winter 26 Technical Edit',
    subtitle: '2L 쉘·윈드스토퍼·초경량 구스다운을 한데 모은 시즌 큐레이션',
    noteTitle: '레이어링 밀도로 나누는 겨울 아우터',
    noteDesc: '도심 출퇴근부터 저온 캠핑까지 커버할 수 있도록 방풍 멤브레인과 경량 충진재 라인업을 묶었습니다.',
    period: '2026.11 – 2027.02',
    heroImg: './assets/images/banner2.jpg',
  },
  windstopper: {
    label: 'GTX & Windstopper',
    kicker: 'WEATHERPROOF CAPSULE',
    title: 'Extreme Weather Shell & Down',
    subtitle: '강풍과 습기를 차단하는 고기능 멤브레인 셀렉션',
    noteTitle: '거친 능선과 해안 바람을 위한 방풍 설계',
    noteDesc: '심실링과 윈드스토퍼 안감을 적용해 체온 손실을 줄인 아우터 위주로 구성했습니다.',
    period: '2026.11 – 2027.01',
    heroImg: './assets/images/split-left.jpg',
  },
  lightweight: {
    label: 'Lightweight Down',
    kicker: 'PACKABLE INSULATION',
    title: '15D & Titanium Down Lineup',
    subtitle: '패커블 부피와 보온 효율의 균형을 맞춘 미드·아우터 다운',
    noteTitle: '가벼운 백패킹과 이너·아우터 겸용',
    noteDesc: '고밀도 나일론 원단과 경량 구스다운 조합으로 장시간 착용 피로를 줄였습니다.',
    period: '2026.10 – 2027.03',
    heroImg: './assets/images/banner3.jpg',
  },
};

const FEATURE_PRODUCTS = [
  {
    title: '2L Titanic Hooded Heavy Down Jacket',
    price: 329000,
    badges: ['BEST', 'NEW'],
    themes: ['fw26'],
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
    themes: ['fw26', 'lightweight'],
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
    themes: ['fw26', 'windstopper'],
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
    themes: ['fw26', 'lightweight'],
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
    themes: ['lightweight', 'windstopper'],
    sizes: 'S M L XL',
    defaultColor: 'Khaki Gray',
    hoverImg: './assets/images/trending-2.jpg',
    variants: [
      { color: 'Khaki Gray', hex: '#d6d7d9', img: './assets/images/trending-1.jpg' },
      { color: 'Black', hex: '#151515', img: './assets/images/trending-2.jpg' },
    ],
  },
];

const params = new URLSearchParams(window.location.search);
let activeTheme = FEATURE_THEMES[params.get('theme')] ? params.get('theme') : 'fw26';
let activeSort = 'featured';

const tabsEl = document.getElementById('featureTabs');
const gridEl = document.getElementById('featureGrid');
const countEl = document.getElementById('featureCount');
const sortEl = document.getElementById('featureSort');

function formatKRW(n) {
  return `${n.toLocaleString('ko-KR')}원`;
}

function renderHeroAndNote() {
  const cfg = FEATURE_THEMES[activeTheme];
  document.getElementById('featureHeroImg').src = cfg.heroImg;
  document.getElementById('featureHeroImg').alt = cfg.title;
  document.getElementById('featureKicker').textContent = cfg.kicker;
  document.getElementById('featureTitle').textContent = cfg.title;
  document.getElementById('featureSubtitle').textContent = cfg.subtitle;
  document.getElementById('featureNoteTitle').textContent = cfg.noteTitle;
  document.getElementById('featureNoteDesc').textContent = cfg.noteDesc;
  document.getElementById('featurePeriod').textContent = cfg.period;
  document.title = `${cfg.title} — Snow Peak Apparel`;
}

function renderTabs() {
  tabsEl.innerHTML = Object.entries(FEATURE_THEMES)
    .map(
      ([key, cfg]) => `
      <button type="button" class="feature-tab ${key === activeTheme ? 'is-active' : ''}" data-theme="${key}">
        ${cfg.label}
      </button>
    `
    )
    .join('');
}

function bindCardEvents() {
  gridEl.querySelectorAll('.product-card').forEach((card) => {
    const imgEl = card.querySelector('.product-media img');
    const labelEl = card.querySelector('.color-label');
    const swatches = card.querySelectorAll('.swatch');
    const defaultSrc = imgEl ? imgEl.getAttribute('src') : '';
    const defaultColor = card.dataset.defaultColor || '';
    const hoverSrc = card.dataset.hoverImg || '';

    card.querySelector('.product-media')?.addEventListener('mouseenter', () => {
      if (imgEl && hoverSrc) imgEl.src = hoverSrc;
    });

    swatches.forEach((btn) => {
      const apply = () => {
        swatches.forEach((s) => s.classList.remove('active', 'is-active'));
        btn.classList.add('active', 'is-active');
        if (imgEl && btn.dataset.img) imgEl.src = btn.dataset.img;
        if (labelEl && btn.dataset.color) labelEl.textContent = btn.dataset.color;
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
  const list = FEATURE_PRODUCTS.filter((p) => p.themes.includes(activeTheme));
  if (activeSort === 'price-asc') list.sort((a, b) => a.price - b.price);
  if (activeSort === 'price-desc') list.sort((a, b) => b.price - a.price);

  countEl.textContent = `${list.length} items`;

  gridEl.innerHTML = list
    .map((item) => {
      const swatchesHtml = item.variants
        .map(
          (v, i) => `
          <button
            type="button"
            class="swatch ${i === 0 ? 'is-active' : ''}"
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
  const btn = e.target.closest('.feature-tab');
  if (!btn) return;
  activeTheme = btn.dataset.theme;
  const next = new URLSearchParams();
  if (activeTheme !== 'fw26') next.set('theme', activeTheme);
  history.replaceState(null, '', next.toString() ? `?${next}` : window.location.pathname);
  renderHeroAndNote();
  renderTabs();
  renderProducts();
});

sortEl.addEventListener('change', (e) => {
  activeSort = e.target.value;
  renderProducts();
});

renderHeroAndNote();
renderTabs();
renderProducts();
