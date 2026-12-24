(() => {
  const galleryGrid = document.getElementById('roaGalleryGrid');
  const moreBtn = document.getElementById('roaMoreBtn');
  const sizeGrid = document.getElementById('roaSizeGrid');
  const selectedSizeEl = document.getElementById('roaSelectedSize');
  const colorGrid = document.getElementById('roaColorGrid');
  const selectedColorEl = document.getElementById('roaSelectedColor');
  const addBtn = document.getElementById('roaAddToCartBtn');
  const unitPriceEl = document.getElementById('roaUnitPrice');
  const cartBody = document.getElementById('cartItemsBody');
  const cartCountEl = document.getElementById('cartCount');
  const toastEl = document.getElementById('roaToast');

  const sizeChartModal = document.getElementById('sizeChartModal');
  const galleryModal = document.getElementById('galleryModal');
  const lbImage = document.getElementById('lbImage');

  const productName = 'Gelo Xpore Litetech 20k Shell Jacket';
  const unitPrice = Number(unitPriceEl?.dataset.price || 1230000);
  let selectedSize = 'M';
  let selectedColor = 'Taupe';
  let currentImg = galleryGrid?.querySelector('img')?.src || '';
  const cart = [];

  const galleryImgs = Array.from(galleryGrid?.querySelectorAll('img') || []).map((img) => img.src);
  let lbIndex = 0;

  const formatKRW = (n) => `₩${Number(n).toLocaleString('ko-KR')}`;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-open');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove('is-open'), 1800);
  }

  // 탭 전환
  document.querySelectorAll('.roa-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.tab;
      document.querySelectorAll('.roa-tab').forEach((t) => t.classList.toggle('is-active', t === tab));
      document.querySelectorAll('.roa-tab-panel').forEach((p) => {
        p.classList.toggle('is-active', p.dataset.panel === key);
      });
    });
  });

  // 갤러리 더보기
  moreBtn?.addEventListener('click', () => {
    const expanded = galleryGrid?.classList.toggle('is-expanded');
    moreBtn.setAttribute('aria-expanded', String(Boolean(expanded)));
    moreBtn.textContent = expanded ? 'Show Less' : 'Show More';
  });

  // 사이즈 선택
  sizeGrid?.addEventListener('click', (e) => {
    const btn = e.target.closest('.roa-size-chip:not(.is-unavailable)');
    if (!btn) return;
    sizeGrid.querySelectorAll('.roa-size-chip').forEach((c) => c.classList.remove('is-active'));
    btn.classList.add('is-active');
    selectedSize = btn.dataset.size || 'M';
    if (selectedSizeEl) selectedSizeEl.textContent = selectedSize;
  });

  // 컬러 선택
colorGrid?.addEventListener('click', (e) => {
  const btn = e.target.closest('.roa-color-chip');
  if (!btn) return;

  colorGrid.querySelectorAll('.roa-color-chip').forEach((c) => c.classList.remove('is-active'));
  btn.classList.add('is-active');

  selectedColor = btn.dataset.color || selectedColor;
  if (selectedColorEl) selectedColorEl.textContent = selectedColor;

  const targetHref = btn.dataset.href;
  if (targetHref) {
    const targetUrl = new URL(targetHref, window.location.href);
    const currentUrl = new URL(window.location.href);
    if (targetUrl.href !== currentUrl.href) {
      window.location.href = targetUrl.href;
    }
  }
});

  // 장바구니 렌더 & 담기
  function renderCart() {
    if (!cartBody) return;
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    if (cartCountEl) cartCountEl.textContent = String(totalQty);

    if (!cart.length) {
      cartBody.innerHTML = '<p class="drawer-empty">장바구니에 담긴 상품이 없습니다.</p>';
      return;
    }

    cartBody.innerHTML = cart
      .map(
        (item) => `
        <div style="padding:12px 0;border-bottom:1px solid #e5e5e5;font-size:13px;">
          <strong>${item.name}</strong>
          <p style="color:#666;">${item.color} / ${item.size} · ${item.qty}개</p>
          <p>${formatKRW(item.qty * unitPrice)}</p>
        </div>
      `
      )
      .join('');
  }

  addBtn?.addEventListener('click', () => {
    const existing = cart.find((i) => i.color === selectedColor && i.size === selectedSize);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ name: productName, color: selectedColor, size: selectedSize, qty: 1 });
    }
    renderCart();
    showToast('Added to cart');

    const drawer = document.getElementById('cartDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    drawer?.classList.add('open', 'is-open');
    drawer?.setAttribute('aria-hidden', 'false');
    backdrop?.classList.add('open', 'is-open');
  });

  // Size chart 모달 & cm/inch 변환
  const openModal = (el) => {
    el?.classList.add('is-open');
    el?.setAttribute('aria-hidden', 'false');
  };
  const closeModals = () => {
    [sizeChartModal, galleryModal].forEach((el) => {
      el?.classList.remove('is-open');
      el?.setAttribute('aria-hidden', 'true');
    });
  };

  document.getElementById('openSizeChartBtn')?.addEventListener('click', () => openModal(sizeChartModal));
  document.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', closeModals));

  document.querySelectorAll('.roa-unit-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const unit = btn.dataset.unit;
      document.querySelectorAll('.roa-unit-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      document.querySelectorAll('#roaSizeTable tbody tr').forEach((tr) => {
        const vals = (unit === 'in' ? tr.dataset.in : tr.dataset.cm || '').split(',');
        const tds = tr.querySelectorAll('td');
        vals.forEach((v, idx) => {
          if (tds[idx + 1]) tds[idx + 1].textContent = v;
        });
      });
    });
  });

  // 갤러리 라이트박스
  galleryGrid?.addEventListener('click', (e) => {
    const btn = e.target.closest('.roa-photo');
    if (!btn || !lbImage) return;
    lbIndex = Number(btn.dataset.index || 0);
    lbImage.src = galleryImgs[lbIndex] || currentImg;
    openModal(galleryModal);
  });

  document.getElementById('lbPrev')?.addEventListener('click', () => {
    if (!galleryImgs.length || !lbImage) return;
    lbIndex = (lbIndex - 1 + galleryImgs.length) % galleryImgs.length;
    lbImage.src = galleryImgs[lbIndex];
  });

  document.getElementById('lbNext')?.addEventListener('click', () => {
    if (!galleryImgs.length || !lbImage) return;
    lbIndex = (lbIndex + 1) % galleryImgs.length;
    lbImage.src = galleryImgs[lbIndex];
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModals();
  });
})();
