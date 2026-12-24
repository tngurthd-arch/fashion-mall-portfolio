(() => {
  const unitPriceEl = document.getElementById('unitPrice');
  const totalPriceEl = document.getElementById('totalPrice');
  const qtyInput = document.getElementById('qtyInput');
  const qtyMinus = document.getElementById('qtyMinus');
  const qtyPlus = document.getElementById('qtyPlus');
  const colorList = document.getElementById('colorList');
  const colorLabel = document.getElementById('selectedColorLabel');
  const sizeList = document.getElementById('sizeList');
  const gallery = document.getElementById('pdpGallery');
  const galleryMoreBtn = document.getElementById('galleryMoreBtn');
  const toastEl = document.getElementById('pdpToast');
  const cartBody = document.getElementById('cartItemsBody');
  const cartCountEl = document.getElementById('cartCount');

  const unitPrice = Number(unitPriceEl?.dataset.price || 430000);
  const maxQty = Number(qtyInput?.max || 3);
  let selectedColor = '블랙';
  let selectedSize = '';
  const cartItems = [];

  const formatKRW = (n) => `₩${Number(n).toLocaleString('ko-KR')}`;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-open');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove('is-open'), 1800);
  }

  function updateTotal() {
    const qty = Math.max(1, Math.min(maxQty, Number(qtyInput?.value) || 1));
    if (qtyInput) qtyInput.value = qty;
    if (totalPriceEl) totalPriceEl.textContent = formatKRW(unitPrice * qty);
  }

  qtyMinus?.addEventListener('click', () => {
    qtyInput.value = Math.max(1, (Number(qtyInput.value) || 1) - 1);
    updateTotal();
  });

  qtyPlus?.addEventListener('click', () => {
    qtyInput.value = Math.min(maxQty, (Number(qtyInput.value) || 1) + 1);
    updateTotal();
  });

  qtyInput?.addEventListener('change', updateTotal);

  colorList?.addEventListener('click', (e) => {
    const btn = e.target.closest('.pdp-color-item');
    if (!btn) return;
    colorList.querySelectorAll('.pdp-color-item').forEach((el) => el.classList.remove('is-active'));
    btn.classList.add('is-active');
    selectedColor = btn.dataset.color || '블랙';
    if (colorLabel) colorLabel.textContent = selectedColor;
    const firstImg = gallery?.querySelector('img');
    if (firstImg && btn.dataset.img) firstImg.src = btn.dataset.img;
  });

  sizeList?.addEventListener('click', (e) => {
    const btn = e.target.closest('.pdp-size-btn');
    if (!btn) return;
    sizeList.querySelectorAll('.pdp-size-btn').forEach((el) => el.classList.remove('is-active'));
    btn.classList.add('is-active');
    selectedSize = btn.dataset.size || '';
  });

  galleryMoreBtn?.addEventListener('click', () => {
    const expanded = gallery?.classList.toggle('is-expanded');
    galleryMoreBtn.setAttribute('aria-expanded', String(Boolean(expanded)));
    galleryMoreBtn.textContent = expanded ? '접기' : '더보기';
  });

  // 앵커 탭 이동
  document.querySelectorAll('.pdp-tab, [data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.target || btn.dataset.jump;
      const target = document.getElementById(targetId);
      if (!target) return;
      const y = target.getBoundingClientRect().top + window.scrollY - 130;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      document.querySelectorAll('.pdp-tab').forEach((t) => {
        t.classList.toggle('is-active', t.dataset.target === targetId);
      });
    });
  });

  // 정보 드로어 제어
  const backdrop = document.getElementById('pdpSheetBackdrop');
  function closeSheets() {
    document.querySelectorAll('.pdp-sheet').forEach((s) => {
      s.classList.remove('is-open');
      s.setAttribute('aria-hidden', 'true');
    });
    backdrop?.classList.remove('is-open');
  }

  document.querySelectorAll('[data-drawer]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeSheets();
      const sheet = document.getElementById(btn.dataset.drawer);
      if (!sheet) return;
      sheet.classList.add('is-open');
      sheet.setAttribute('aria-hidden', 'false');
      backdrop?.classList.add('is-open');
    });
  });

  backdrop?.addEventListener('click', closeSheets);
  document.querySelectorAll('.pdp-sheet-close').forEach((b) => b.addEventListener('click', closeSheets));

  function renderCart() {
    if (!cartBody) return;
    const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
    if (cartCountEl) cartCountEl.textContent = String(totalCount);

    if (!cartItems.length) {
      cartBody.innerHTML = '<p class="drawer-empty">장바구니에 담긴 상품이 없습니다.</p>';
      return;
    }

    cartBody.innerHTML = cartItems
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

  function validateAndAdd(openDrawer) {
    if (!selectedSize) {
      showToast('사이즈를 선택해 주세요.');
      return;
    }
    const qty = Math.max(1, Math.min(maxQty, Number(qtyInput?.value) || 1));
    cartItems.push({ name: '컨투어 크롭 다운 자켓', color: selectedColor, size: selectedSize, qty });
    renderCart();
    showToast('장바구니에 담았습니다.');

    if (openDrawer) {
      const cartDrawer = document.getElementById('cartDrawer');
      const drawerBackdrop = document.getElementById('drawerBackdrop');
      cartDrawer?.classList.add('open', 'is-open');
      cartDrawer?.setAttribute('aria-hidden', 'false');
      drawerBackdrop?.classList.add('open', 'is-open');
    }
  }

  document.getElementById('addToCartBtn')?.addEventListener('click', () => validateAndAdd(true));
  document.getElementById('buyNowBtn')?.addEventListener('click', () => validateAndAdd(false));

  document.getElementById('wishBtn')?.addEventListener('click', () => showToast('관심상품에 등록되었습니다.'));
  document.getElementById('copyUrlBtn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch (_) {
      // 로컬 파일 환경 폴백
    }
    showToast('링크가 복사되었습니다.');
  });

  updateTotal();
})();
