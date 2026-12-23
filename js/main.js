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
const cartBackdrop = document.getElementById('cartBackdrop') || document.getElementById('drawerBackdrop');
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

// 5. 히어로 메인 배너 (한 방향 무한 루프 + 자동 재생 + 마우스/터치 스와이프 + 점 클릭)
function initHeroSlider() {
  const heroSlider = document.getElementById('heroSlider');
  if (!heroSlider || heroSlider.dataset.sliderInit === 'true') return;

  const track = heroSlider.querySelector('.hero-track');
  if (!track) return;

  const originalSlides = Array.from(track.querySelectorAll('.hero-slide'));
  const dots = Array.from(heroSlider.querySelectorAll('.hero-dot'));
  const total = originalSlides.length;

  if (total <= 1) return;

  heroSlider.dataset.sliderInit = 'true';

  // 앞뒤에 복제 슬라이드 추가: [마지막 복제, 1, 2, 3, 첫번째 복제]
  const firstClone = originalSlides[0].cloneNode(true);
  const lastClone = originalSlides[total - 1].cloneNode(true);

  [firstClone, lastClone].forEach((clone) => {
    clone.classList.remove('is-active');
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelectorAll('a, button').forEach((el) => el.setAttribute('tabindex', '-1'));
  });

  track.insertBefore(lastClone, originalSlides[0]);
  track.appendChild(firstClone);

  const slideTransition = 'transform 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)';
  let position = 1; // 1 = 실제 1번 배너
  const intervalTime = 4000;
  let timer = null;
  let snapTimer = null;

  let isDragging = false;
  let dragMoved = false;
  let startX = 0;
  let deltaX = 0;

  function setTransform(offsetPx, animate) {
    const value = offsetPx
      ? `translateX(calc(-${position * 100}% + ${offsetPx}px))`
      : `translateX(-${position * 100}%)`;

    if (!animate) {
      track.style.transition = 'none';
      track.style.transform = value;
      void track.offsetWidth;
    } else {
      void track.offsetWidth;
      track.style.transition = slideTransition;
      track.style.transform = value;
    }
  }

  function updateDots() {
    const realIndex = (position - 1 + total) % total;
    dots.forEach((dot, i) => {
      const active = i === realIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-current', active ? 'true' : 'false');
    });
  }

  function clearSnapTimer() {
    if (snapTimer) {
      clearTimeout(snapTimer);
      snapTimer = null;
    }
  }

  function normalizeIfClone() {
    clearSnapTimer();
    if (position === 0) {
      position = total;
      setTransform(0, false);
    } else if (position === total + 1) {
      position = 1;
      setTransform(0, false);
    }
  }

  function goToPosition(nextPos) {
    if (nextPos < 0) nextPos = 0;
    if (nextPos > total + 1) nextPos = total + 1;
    position = nextPos;
    updateDots();
    setTransform(0, true);

    clearSnapTimer();
    if (position === 0 || position === total + 1) {
      snapTimer = setTimeout(normalizeIfClone, 650);
    }
  }

  track.addEventListener('transitionend', (e) => {
    if (e.target !== track || e.propertyName !== 'transform') return;
    normalizeIfClone();
  });

  function startAuto() {
    stopAuto();
    timer = setInterval(() => {
      normalizeIfClone();
      goToPosition(position + 1);
    }, intervalTime);
  }

  function stopAuto() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  // 하단 점 클릭 시 해당 배너로 즉시 이동
  dots.forEach((dot, i) => {
    dot.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      normalizeIfClone();
      const currentReal = (position - 1 + total) % total;
      if (currentReal === i) {
        startAuto();
        return;
      }
      if (currentReal === total - 1 && i === 0) {
        goToPosition(total + 1);
      } else if (currentReal === 0 && i === total - 1) {
        goToPosition(0);
      } else {
        goToPosition(i + 1);
      }
      startAuto();
    });
  });

  // 마우스 드래그 & 모바일 터치 스와이프
  heroSlider.addEventListener('dragstart', (e) => {
    e.preventDefault();
  });

  heroSlider.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.hero-dots')) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    normalizeIfClone();
    isDragging = true;
    dragMoved = false;
    startX = e.clientX;
    deltaX = 0;
    stopAuto();
    heroSlider.classList.add('is-dragging');
    track.style.transition = 'none';
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const maxDrag = heroSlider.clientWidth || 1000;
    deltaX = Math.max(-maxDrag, Math.min(maxDrag, e.clientX - startX));
    if (Math.abs(deltaX) > 6) {
      dragMoved = true;
      track.style.transform = `translateX(calc(-${position * 100}% + ${deltaX}px))`;
    }
  });

  function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    heroSlider.classList.remove('is-dragging');

    const threshold = Math.min(80, heroSlider.clientWidth * 0.15);
    if (deltaX < -threshold) {
      goToPosition(position + 1);
    } else if (deltaX > threshold) {
      goToPosition(position - 1);
    } else if (dragMoved) {
      goToPosition(position);
    } else {
      track.style.transition = slideTransition;
    }

    deltaX = 0;
    startAuto();
    setTimeout(() => {
      dragMoved = false;
    }, 0);
  }

  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  // 드래그 직후 링크 오작동 방지 (하단 점 클릭은 제외)
  heroSlider.addEventListener(
    'click',
    (e) => {
      if (e.target.closest('.hero-dots')) return;
      if (dragMoved) {
        e.preventDefault();
        e.stopPropagation();
        dragMoved = false;
      }
    },
    true
  );

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAuto();
      normalizeIfClone();
    } else {
      startAuto();
    }
  });

  // 초기 위치(실제 1번 배너) 고정 후 자동 재생 시작
  setTransform(0, false);
  updateDots();
  startAuto();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initHeroSlider);
} else {
  initHeroSlider();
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
