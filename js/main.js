// 1. 스크롤 시 헤더 배경 전환
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

// 2. 상품 카드 데이터 (시안 기준)
const products = [
  {
    name: 'Crystallite Down Parka',
    price: '₩900,000',
    img: './assets/images/item-1.jpg',
    showMeta: true,
  },
  {
    name: 'Crystallite Down Parka',
    price: '₩900,000',
    img: './assets/images/item-2.jpg',
    showMeta: false,
  },
  {
    name: 'Crystallite Down Parka',
    price: '₩900,000',
    img: './assets/images/item-3.jpg',
    showMeta: false,
  },
  {
    name: 'Crystallite Down Parka',
    price: '₩900,000',
    img: './assets/images/item-4.jpg',
    showMeta: false,
  },
];

function renderProducts(targetId) {
  const container = document.getElementById(targetId);
  if (!container) return;

  container.innerHTML = products
    .map(
      (item) => `
      <article class="product-card">
        <div class="product-thumb">
          <img src="${item.img}" alt="${item.name}" />
          ${
            item.showMeta
              ? `
            <div class="color-swatches">
              <span class="swatch active" style="background:#d9d9d9" data-color="Light Gray"></span>
              <span class="swatch" style="background:#111111" data-color="Black"></span>
            </div>
            <span class="color-label">Light Gray</span>
            <div class="size-row">
              <span>S</span><span>M</span><span>L</span><span>XL</span>
            </div>
          `
              : ''
          }
        </div>
        <div class="product-badges">
          <span class="badge-best">BEST</span>
          <span class="badge-new">NEW</span>
        </div>
        <h3 class="product-name">${item.name}</h3>
        <p class="product-price">${item.price}</p>
      </article>
    `
    )
    .join('');

  // 컬러칩 클릭 시 활성 상태 + 라벨 변경
  container.querySelectorAll('.product-card').forEach((card) => {
    const swatches = card.querySelectorAll('.swatch');
    const label = card.querySelector('.color-label');
    swatches.forEach((sw) => {
      sw.addEventListener('click', () => {
        swatches.forEach((s) => s.classList.remove('active'));
        sw.classList.add('active');
        if (label) label.textContent = sw.dataset.color;
      });
    });
  });
}

renderProducts('fw26Grid');
renderProducts('trendingGrid');

// 3. 장바구니 드로어 열기/닫기
const cartOpenBtn = document.getElementById('cartOpenBtn');
const cartCloseBtn = document.getElementById('cartCloseBtn');
const cartDrawer = document.getElementById('cartDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');

function toggleCart(open) {
  cartDrawer.classList.toggle('open', open);
  drawerBackdrop.classList.toggle('open', open);
  cartDrawer.setAttribute('aria-hidden', String(!open));
}

cartOpenBtn.addEventListener('click', () => toggleCart(true));
cartCloseBtn.addEventListener('click', () => toggleCart(false));
drawerBackdrop.addEventListener('click', () => toggleCart(false));
