const JOURNAL_ITEMS = [
  {
    id: 'popup-crs',
    type: 'pop-up',
    category: 'Pop-Up',
    metaRight: 'CRS · 2026.11.14–11.15',
    year: '2026',
    title: 'Snow Peak CRS Pop-Up',
    img: './assets/images/journal-1.jpg',
    href: './category.html?cat=all&sub=fw26',
  },
  {
    id: 'popup-arumjigi',
    type: 'pop-up',
    category: 'Pop-Up',
    metaRight: 'Arumjigi · 2026.11.7',
    year: '2026',
    title: 'Snow Peak Arumjigi Pop-Up',
    img: './assets/images/journal-2.jpg',
    href: './category.html?cat=all&sub=windstopper',
  },
  {
    id: 'story-winter-tech',
    type: 'story',
    category: 'Story',
    metaRight: 'Seoul · 2026.10.28',
    year: '2026',
    title: '보온성과 기능으로 완성한 테크니컬 겨울 아웃도어',
    img: './assets/images/journal-3.jpg',
    href: './category.html?cat=all&sub=trending',
  },
  {
    id: 'lookbook-26fw',
    type: 'lookbook',
    category: 'Lookbook',
    metaRight: '26FW · 2026.10.12',
    year: '2026',
    title: 'Choi Tae-jun 26FW Collection',
    img: './assets/images/lookbook-main.jpg',
    href: './category.html?cat=all&sub=fw26',
  },
  {
    id: 'campaign-whisper',
    type: 'campaign',
    category: 'Campaign',
    metaRight: 'Coast · 2026.09.20',
    year: '2026',
    title: 'XT-WHISPER GTX Campaign',
    img: './assets/images/split-left.jpg',
    href: './category.html?cat=gear',
  },
  {
    id: 'lookbook-archive',
    type: 'lookbook',
    category: 'Lookbook',
    metaRight: 'Archive · 2025.11.03',
    year: '2025',
    title: '25FW Field Lookbook',
    img: './assets/images/lookbook-sub-1.jpg',
    href: './category.html?cat=men',
  },
];

let activeType = 'all';
let activeYear = 'all';
let query = '';

const tabsEl = document.getElementById('journalTabs');
const searchEl = document.getElementById('journalSearch');
const yearEl = document.getElementById('journalYear');
const gridEl = document.getElementById('journalGrid');
const emptyEl = document.getElementById('journalEmpty');

function renderJournal() {
  const q = query.trim().toLowerCase();

  const items = JOURNAL_ITEMS.filter((item) => {
    const matchType = activeType === 'all' || item.type === activeType;
    const matchYear = activeYear === 'all' || item.year === activeYear;
    const matchQuery =
      !q ||
      item.category.toLowerCase().includes(q) ||
      item.metaRight.toLowerCase().includes(q) ||
      item.title.toLowerCase().includes(q);
    return matchType && matchYear && matchQuery;
  });

  if (!items.length) {
    gridEl.innerHTML = '';
    emptyEl.hidden = false;
    return;
  }

  emptyEl.hidden = true;
  gridEl.innerHTML = items
    .map(
      (item) => `
      <a href="${item.href}" class="sheet-card">
        <div class="sheet-meta">
          <span class="sheet-category">${item.category}</span>
          <span class="sheet-date">${item.metaRight}</span>
        </div>
        <div class="sheet-frame">
          <img src="${item.img}" alt="${item.title}" />
        </div>
      </a>
    `
    )
    .join('');
}

tabsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.journal-tab');
  if (!btn) return;
  activeType = btn.dataset.type;
  tabsEl.querySelectorAll('.journal-tab').forEach((t) => t.classList.toggle('is-active', t === btn));
  renderJournal();
});

searchEl.addEventListener('input', (e) => {
  query = e.target.value;
  renderJournal();
});

yearEl.addEventListener('change', (e) => {
  activeYear = e.target.value;
  renderJournal();
});

document.getElementById('searchToggleBtn')?.addEventListener('click', () => {
  searchEl.focus();
});

renderJournal();
