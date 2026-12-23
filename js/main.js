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

// 3. 컬러칩 / 스와치 전환 (이미지 & 컬러명 동기화)
document.querySelectorAll('.color-dots').forEach((group) => {
  group.addEventListener('click', (e) => {
    const dot = e.target.closest('.dot');
    if (!dot) return;
    group.querySelectorAll('.dot').forEach((d) => d.classList.remove('is-active'));
    dot.classList.add('is-active');
  });
});

document.querySelectorAll('.product-card').forEach((card) => {
  const imgEl = card.querySelector('.product-media img, .product-thumb img');
  const labelEl = card.querySelector('.color-label');
  const swatches = card.querySelectorAll('.swatch');
  const defaultSrc = imgEl ? imgEl.getAttribute('
