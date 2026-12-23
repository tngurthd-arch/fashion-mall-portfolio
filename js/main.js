// 1. Scroll Header (투명 -> 스크롤 시 솔리드)
const header = document.getElementById('siteHeader');

function handleHeaderScroll() {
  if (!header) return;
  if (window.scrollY > 40) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleHeaderScroll, { passive: true });
handleHeaderScroll();

// 2. 헤더 카테고리 호버 -> 메가메뉴 오픈
const megaMenus = {
  men: [
    {
      title: 'FEATURED',
      links: [
        { label: 'New Arrivals', href: '#newTrending' },
        { label: 'Shop All', href: '#fw26' },
      ],
    },
    {
      title: 'CATEGORY',
      links: [
        { label: 'Outerwear', href: '#fw26' },
        { label: 'Tops', href: '#fw26' },
        { label: 'Bottoms', href: '#fw26' },
        { label: 'Accessories', href: '#fw26' },
      ],
    },
    {
      title: 'STYLE',
      links: [
        { label: 'Performance', href: '#journal' },
        { label: 'Lifestyle', href: '#lookbook' },
      ],
    },
  ],
  women: [
    {
      title: 'FEATURED',
      links: [
        { label: 'New Arrivals', href: '#newTrending' },
        { label: 'Shop All', href: '#fw26' },
      ],
    },
    {
      title: 'CATEGORY',
      links: [
        { label: 'Outerwear', href: '#fw26' },
        { label: 'Tops', href: '#fw26' },
        { label: 'Bottoms', href: '#fw26' },
        { label: 'Accessories', href: '#fw26' },
      ],
    },
    {
      title: 'STYLE',
      links: [
        { label: 'Performance', href: '#journal' },
        { label: 'Lifestyle', href: '#lookbook' },
      ],
    },
  ],
  journal: [
    {
      title: 'EDITORIAL',
      links: [
        { label: '테크놀로지로서의 옷', href: '#journal' },
        { label: 'Outside Stories', href: '#lookbook' },
      ],
    },
  ],
  about: [
    {
      title: 'BRAND',
      links: [
        { label: 'Philosophy', href: '#lookbook' },
        { label: 'Stores', href: '#lookbook' },
      ],
    },
  ],
  goldwin0: [
    {
      title: 'COLLECTION',
      links: [
        { label: 'Goldwin 0 Archive', href: '#split-banner' },
        { label: 'Lookbook', href: '#lookbook' },
      ],
    },
  ],
};

const navItems = document.querySelectorAll('.gnb .nav-item');
const megaMenuEl = document.getElementById('megaMenu');
const megaMenuInner = document.getElementById('megaMenuInner');
let closeTimer = null;

function openMegaMenu(key) {
  const cols = megaMenus[key];
  if (!header || !megaMenuEl || !megaMenuInner || !cols) return;

  clearTimeout(closeTimer);
  megaMenuInner.innerHTML = cols
    .map(
      (col) => `
      <div class="mega-col">
        <h4>${col.title}</h4>
        <ul>
          ${col.links.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join('')}
        </ul>
      </div>
    `
    )
    .join('');

  navItems.forEach((el) => el.classList.toggle('is-active', el.dataset.menu === key));
  header.classList.add('menu-open');
  megaMenuEl.setAttribute('aria-hidden', 'false');
}

function closeMegaMenuNow() {
  if (!header || !megaMenuEl) return;
  header.classList.remove('menu-open');
  megaMenuEl.setAttribute('aria-hidden', 'true');
  navItems.forEach((el) => el.classList.remove('is-active'));
}

function scheduleCloseMegaMenu() {
  clearTimeout(closeTimer);
  closeTimer = setTimeout(closeMegaMenuNow, 120);
}

navItems.forEach((item) => {
  item.addEventListener('mouseenter', () => openMegaMenu(item.dataset.menu));
  item.addEventListener('mouseleave', scheduleCloseMegaMenu);
});

if (megaMenuEl) {
  megaMenuEl.addEventListener('mouseenter', () => clearTimeout(closeTimer));
  megaMenuEl.addEventListener('mouseleave', scheduleCloseMegaMenu);
  megaMenuEl.addEventListener('click', (e) => {
    if (e.target.closest('a')) closeMegaMenuNow();
  });
}

if (header) {
  header.addEventListener('mouseleave', scheduleCloseMegaMenu);
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMegaMenuNow();
});

// 3. 컬러칩 / 스와치 전환 + 섬네일 마우스 오버 시 다른 이미지로 전환
document.querySelectorAll('.color-dots').forEach((group) => {
  group.addEventListener('click', (e) => {
    const dot = e.target.closest('.dot');
    if (!dot) return;
    group.querySelectorAll('.dot').forEach((d) => d.classList.remove('is-active'));
    dot.classList.add('is-active');
  });
});

document.querySelectorAll('.product-card').forEach((card) => {
  const mediaEl = card.querySelector('.product-media, .product-thumb');
  const imgEl = card.querySelector('.product-media img, .product-thumb img');
  const labelEl = card.querySelector('.color-label');
  const swatches = card.querySelectorAll('.swatch');
  const defaultSrc = imgEl ? imgEl.getAttribute('src') : '';
  const defaultColor = card.dataset.defaultColor || (labelEl ? labelEl.textContent.trim() : '');

  const fallbackHoverImg = swatches.length > 1 ? swatches[1].dataset.img : '';
  const hoverSrc = card.dataset.hoverImg || fallbackHoverImg;

  if (mediaEl && imgEl && hoverSrc) {
    mediaEl.addEventListener('mouseenter', () => {
      imgEl.src = hoverSrc;
    });
  }

  swatches.forEach((btn) => {
    const applySwatch = () => {
      swatches.forEach((s) => s.classList.remove('active', 'is-active'));
      btn.classList.add('active', 'is-active');
      if (btn.dataset.img && imgEl) imgEl.src = btn.dataset.img;
      if (btn.dataset.color && labelEl) labelEl.textContent = btn.dataset.color;
    };

    btn.addEventListener('mouseenter', applySwatch);
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      applySwatch();
    });
  });

  card.addEventListener('mouseleave', () => {
    if (imgEl && defaultSrc) imgEl.src = defaultSrc;
    if (labelEl && defaultColor) labelEl.textContent = defaultColor;
  });
});

// 4. 장바구니 드로어
const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');
const cartOpenBtn = document.getElementById('cartOpenBtn');
const cartCloseBtn = document.getElementById('cartCloseBtn');

function toggleCart(open) {
  if (!cartDrawer || !cartBackdrop) return;
  cartDrawer.classList.toggle('open', open);
  cartDrawer.classList.toggle('is-open', open);
  cartBackdrop.classList.toggle('open', open);
  cartBackdrop.classList.toggle('is-open', open);
  cartDrawer.setAttribute('aria-hidden', String(!open));
}

if (cartOpenBtn) cartOpenBtn.addEventListener('click', () => toggleCart(true));
if (cartCloseBtn) cartCloseBtn.addEventListener('click', () => toggleCart(false));
if (cartBackdrop) cartBackdrop.addEventListener('click', () => toggleCart(false));

// 5. 히어로 메인 배너 자동 스와이프 + 하단 점 인디케이터
const heroSlider = document.getElementById('heroSlider');
if (heroSlider) {
  const track = heroSlider.querySelector('.hero-track');
  const slides = heroSlider.querySelectorAll('.hero-slide');
  const dots = heroSlider.querySelectorAll('.hero-dot');

  let current = 0;
  const total = slides.length;
  const intervalTime = 4000;
  let timer = null;

  function goToSlide(index) {
    if (!track || total === 0) return;
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === current);
    });
  }

  function startAuto() {
    stopAuto();
    if (total > 1) {
      timer = setInterval(() => goToSlide(current + 1), intervalTime);
    }
  }

  function stopAuto() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goToSlide(i);
      startAuto();
    });
  });

  heroSlider.addEventListener('mouseenter', stopAuto);
  heroSlider.addEventListener('mouseleave', startAuto);

  let startX = 0;
  heroSlider.addEventListener(
    'touchstart',
    (e) => {
      startX = e.touches[0].clientX;
      stopAuto();
    },
    { passive: true }
  );

  heroSlider.addEventListener('touchend', (e) => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      goToSlide(diff > 0 ? current + 1 : current - 1);
    }
    startAuto();
  });

  goToSlide(0);
  startAuto();
}

// 6. Swiper 초기화 (로드된 경우에만 동작)
if (typeof Swiper !== 'undefined') {
  if (document.querySelector('.hero-swiper')) {
    new Swiper('.hero-swiper', {
      loop: true,
      speed: 700,
      autoplay: { delay: 5000, disableOnInteraction: false },
      pagination: { el: '.hero-pagination', clickable: true },
      navigation: { nextEl: '.hero-next', prevEl: '.hero-prev' },
    });
  }

  if (document.querySelector('.product-swiper')) {
    new Swiper('.product-swiper', {
      slidesPerView: 4,
      spaceBetween: 20,
      navigation: { nextEl: '.prod-next', prevEl: '.prod-prev' },
      breakpoints: {
        0: { slidesPerView: 1.4, spaceBetween: 12 },
        640: { slidesPerView: 2.2, spaceBetween: 16 },
        1024: { slidesPerView: 4, spaceBetween: 20 },
      },
    });
  }
}
