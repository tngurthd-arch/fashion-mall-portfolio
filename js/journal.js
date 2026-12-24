const JOURNAL_ITEMS = [
  {
    id: 'winter-tech',
    type: 'story',
    season: '2026 A/W',
    featured: true,
    title: '보온성과 기능으로 완성한 테크니컬 겨울 아웃도어',
    summary: '2L 쉘과 고밀도 다운 레이어링으로 기록한 필드 테스트 노트',
    img: './assets/images/journal-1.jpg',
    href: './category.html?cat=all&sub=fw26',
  },
  {
    id: 'gtx-windstopper',
    type: 'campaign',
    season: '2026 A/W',
    featured: true,
    title: '극한의 날씨에도 흔들림 없이, 고어텍스 & 윈드스토퍼',
    summary: '해안 바람과 저온 환경에서 검증한 방풍·투습 아우터 캠페인',
    img: './assets/images/journal-2.jpg',
    href: './category.html?cat=all&sub=windstopper',
  },
  {
    id: 'polartec-layer',
    type: 'story',
    season: '2026 A/W',
    featured: false,
    title: '스마트한 레이어로 채우는 보온, 폴라텍 시리즈',
    summary: '백패킹과 일상 이동을 잇는 미드레이어 시스템',
    img: './assets/images/journal-3.jpg',
    href: './category.html?cat=all&sub=trending',
  },
  {
    id: 'lookbook-2027-ss',
    type: 'lookbook',
    season: '2027 S/S',
    featured: false,
    title: '2027 S/S Lookbook',
    summary: '초기 경량 패브릭과 뉴트럴 팔레트 프리뷰',
    img: './assets/images/lookbook-main.jpg',
    href: './category.html?cat=all&sub=trending',
  },
  {
    id: 'lookbook-2026-aw',
    type: 'lookbook',
    season: '2026 A/W',
    featured: false,
    title: '2026 A/W Lookbook — Choi Tae-jun',
    summary: '겨울 실루엣과 헤비 다운 아카이브',
    img: './assets/images/lookbook-sub-1.jpg',
    href: './category.html?cat=all&sub=fw26',
  },
  {
    id: 'campaign-2026-aw',
    type: 'campaign',
    season: '2026 A/W',
    featured: false,
    title: '2026 A/W Campaign — Outside Stories',
    summary: 'XT-WHISPER GTX 및 윈터 컬렉션 비주얼 기록',
    img: './assets/images/split-left.jpg',
    href: './category.html?cat=gear',
  },
  {
    id: 'lookbook-2026-ss',
    type: 'lookbook',
    season: '2026 S/S',
    featured: false,
    title: '2026 S/S Lookbook',
    summary: '캠핑과 트레일 경계에서 구성한 시즌 스타일링',
    img: './assets/images/lookbook-sub-2.jpg',
    href: './category.html?cat=men',
  },
  {
    id: 'project-field-archive',
    type: 'projects',
    season: '2025 A/W',
    featured: false,
    title: 'Projects — Field Archive',
    summary: '장비 수선·리사이클링 및 협업 프로젝트 기록',
    img: './assets/images/lookbook-sub-3.jpg',
    href: './category.html?cat=gear',
  },
];

const params = new URLSearchParams(window.location.search);
let activeType = params.get('type') || 'all';
let activeSeason = params.get('season') || 'all';
let searchQuery = '';

const tabsEl = document.getElementById('journalTabs');
const searchEl = document.getElementById('journalSearch');
const seasonEl = document.getElementById('journalSeason');
const leadGridEl = document.getElementById('journalLeadGrid');
const archiveGridEl = document.getElementById('journalArchiveGrid');
const emptyEl = document.getElementById('journalEmpty');
const countEl = document.getElementById('journalCount');
const breadcrumbEl = document.getElementById('journalBreadcrumb');

function renderCard(item) {
  const badgeHtml = item.featured
    ? '<span class="is-featured">FEATURED</span>'
    : `<span>${item.type.toUpperCase()}</span>`;

  return `
    <article class="editorial-card">
      <a href="${item.href}" class="editorial-media">
        <img src="${item.img}" alt="${item.title}" />
      </a>
      <div class="editorial-meta">
        <p class="editorial-tag-row">
          ${badgeHtml}
          <span>${item.season}</span>
        </p>
        <h2 class="editorial-title"><a href="${item.href}">${item.title}</a></h2>
        <p class="editorial-summary">${item.summary}</p>
      </div>
    </article>
  `;
}

function renderJournal() {
  const q = searchQuery.trim().toLowerCase();

  const filtered = JOURNAL_ITEMS.filter((item) => {
    const matchType = activeType === 'all' || item.type === activeType;
    const matchSeason = activeSeason === 'all' || item.season === activeSeason;
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.season.toLowerCase().includes(q);
    return matchType && matchSeason && matchQuery;
  });

  countEl.textContent = `${filtered.length} stories`;
  breadcrumbEl.textContent = activeType === 'all' ? 'Journal' : `Journal / ${activeType.toUpperCase()}`;

  if (!filtered.length) {
    leadGridEl.innerHTML = '';
    archiveGridEl.innerHTML = '';
    emptyEl.hidden = false;
    return;
  }

  emptyEl.hidden = true;

  const leads = activeType === 'all' && !q && activeSeason === 'all'
    ? filtered.filter((item) => item.featured).slice(0, 2)
    : [];
  const leadIds = new Set(leads.map((item) => item.id));
  const rest = filtered.filter((item) => !leadIds.has(item.id));

  leadGridEl.innerHTML = leads.map(renderCard).join('');
  leadGridEl.style.display = leads.length ? 'grid' : 'none';
  archiveGridEl.innerHTML = rest.map(renderCard).join('');
}

tabsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.journal-tab');
  if (!btn) return;
  activeType = btn.dataset.type;
  tabsEl.querySelectorAll('.journal-tab').forEach((t) => {
    t.classList.toggle('is-active', t === btn);
  });
  renderJournal();
});

searchEl.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderJournal();
});

seasonEl.addEventListener('change', (e) => {
  activeSeason = e.target.value;
  renderJournal();
});

document.getElementById('searchToggleBtn')?.addEventListener('click', () => {
  searchEl.focus();
  searchEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

renderJournal();
