// ============================================================
// 設定
// ============================================================

// Googleスプレッドシートを使う場合は SHEET_ID に入力し、USE_SHEET を true にする
// シートは「ファイル > 共有 > ウェブに公開」でCSV公開すること
const USE_SHEET = false;
const SHEET_ID = 'YOUR_SHEET_ID_HERE'; // 例: '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms'
const SHEET_NAME = 'シート1'; // シート名

// ============================================================
// サンプルデータ（スプレッドシート未連携時に使用）
// ============================================================
const SAMPLE_PRODUCTS = [
  {
    id: '1',
    name: 'モイスチャーローション HA',
    brand: 'HAKU',
    category: '化粧水',
    concerns: ['乾燥', 'エイジングケア'],
    description: '高濃度ヒアルロン酸配合の保湿化粧水。肌の奥まで水分を届け、もっちりとしたハリを実感。毎朝晩のケアにおすすめ。',
    image: '',
    amazonUrl: 'https://www.amazon.co.jp/',
    rakutenUrl: 'https://www.rakuten.co.jp/',
    instagramUrl: 'https://www.instagram.com/',
    isPick: true,
  },
  {
    id: '2',
    name: 'アクアリペア エマルジョン',
    brand: 'COSME DECORTE',
    category: '乳液',
    concerns: ['乾燥', '毛穴'],
    description: 'セラミド・スクワランを配合したリッチな乳液。べたつかず、なめらかな使用感で乾燥小じわをケア。',
    image: '',
    amazonUrl: 'https://www.amazon.co.jp/',
    rakutenUrl: '',
    instagramUrl: 'https://www.instagram.com/',
    isPick: true,
  },
  {
    id: '3',
    name: 'UVプロテクトフルイド SPF50+',
    brand: 'LA ROCHE-POSAY',
    category: '日焼け止め',
    concerns: ['エイジングケア', 'くすみ'],
    description: '軽いテクスチャーでSPF50+の高い紫外線防御力。ミネラルフィルターのみ使用で敏感肌にも。毎日使いやすい。',
    image: '',
    amazonUrl: 'https://www.amazon.co.jp/',
    rakutenUrl: 'https://www.rakuten.co.jp/',
    instagramUrl: '',
    isPick: true,
  },
  {
    id: '4',
    name: 'リンクルクリーム R',
    brand: 'SK-II',
    category: 'クリーム',
    concerns: ['エイジングケア', '乾燥'],
    description: 'レチノール誘導体配合のエイジングケアクリーム。小じわ・ハリ不足にアプローチし、ふっくらとした肌に導く。',
    image: '',
    amazonUrl: 'https://www.amazon.co.jp/',
    rakutenUrl: 'https://www.rakuten.co.jp/',
    instagramUrl: 'https://www.instagram.com/',
    isPick: true,
  },
  {
    id: '5',
    name: 'ビタミンC美容液 20%',
    brand: 'THE ORDINARY',
    category: '美容液',
    concerns: ['くすみ', '毛穴', 'エイジングケア'],
    description: '純粋ビタミンC（L-アスコルビン酸）を20%配合。くすみ・色ムラを改善し、透明感のある肌へ。夜のケアに。',
    image: '',
    amazonUrl: 'https://www.amazon.co.jp/',
    rakutenUrl: '',
    instagramUrl: 'https://www.instagram.com/',
    isPick: true,
  },
  {
    id: '6',
    name: 'センシティブ化粧水 しっとり',
    brand: 'KIEHL\'S',
    category: '化粧水',
    concerns: ['乾燥', 'ニキビ'],
    description: 'アロエベラ・ユーカリ配合の敏感肌向け化粧水。炎症を鎮めながら潤いを与える、春夏のベースケアに最適。',
    image: '',
    amazonUrl: 'https://www.amazon.co.jp/',
    rakutenUrl: 'https://www.rakuten.co.jp/',
    instagramUrl: 'https://www.instagram.com/',
    isPick: false,
  },
  {
    id: '7',
    name: 'ポアミニマイザー セラム',
    brand: 'BENEFIT',
    category: '美容液',
    concerns: ['毛穴'],
    description: 'ナイアシンアミド10%配合の毛穴ケア美容液。皮脂コントロールと毛穴の目立たなさを両立。夏の毛穴悩みに。',
    image: '',
    amazonUrl: 'https://www.amazon.co.jp/',
    rakutenUrl: 'https://www.rakuten.co.jp/',
    instagramUrl: 'https://www.instagram.com/',
    isPick: false,
  },
  {
    id: '8',
    name: 'ニキビ予防ジェルクリーム',
    brand: 'CETAPHIL',
    category: 'クリーム',
    concerns: ['ニキビ', '毛穴'],
    description: 'ノンコメドジェニックテスト済み。ニキビを予防しながら肌荒れを防ぐ、オイルフリーの軽いテクスチャー。',
    image: '',
    amazonUrl: 'https://www.amazon.co.jp/',
    rakutenUrl: 'https://www.rakuten.co.jp/',
    instagramUrl: '',
    isPick: false,
  },
];

const CATEGORIES = ['すべて', '化粧水', '乳液', 'クリーム', '日焼け止め', '美容液', 'その他'];
const CONCERNS  = ['すべて', '乾燥', '毛穴', 'エイジングケア', 'ニキビ', 'くすみ'];

// ============================================================
// 状態
// ============================================================
let allProducts = [];
let activeCategory = 'すべて';
let activeConcern  = 'すべて';
let searchQuery    = '';

// ============================================================
// データ取得
// ============================================================
async function loadProducts() {
  if (!USE_SHEET) {
    allProducts = SAMPLE_PRODUCTS;
    return;
  }

  try {
    const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(SHEET_NAME)}`;
    const res  = await fetch(url);
    const csv  = await res.text();
    allProducts = parseCSV(csv);
  } catch (e) {
    console.error('スプレッドシートの読み込みに失敗しました。サンプルデータを使用します。', e);
    allProducts = SAMPLE_PRODUCTS;
  }
}

function parseCSV(csv) {
  const lines  = csv.trim().split('\n').slice(1); // 1行目はヘッダー
  return lines.map((line, i) => {
    const cols = parseCSVLine(line);
    return {
      id:           cols[0] || String(i),
      name:         cols[1] || '',
      brand:        cols[2] || '',
      category:     cols[3] || '',
      concerns:     (cols[4] || '').split(',').map(s => s.trim()).filter(Boolean),
      description:  cols[5] || '',
      image:        cols[6] || '',
      amazonUrl:    cols[7] || '',
      rakutenUrl:   cols[8] || '',
      instagramUrl: cols[9] || '',
      isPick:       cols[10]?.trim().toUpperCase() === 'TRUE',
      isPublic:     cols[11]?.trim().toUpperCase() !== 'FALSE',
    };
  }).filter(p => p.isPublic !== false && p.name);
}

function parseCSVLine(line) {
  const result = [];
  let cur = '', inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') { inQ = !inQ; continue; }
    if (ch === ',' && !inQ) { result.push(cur); cur = ''; continue; }
    cur += ch;
  }
  result.push(cur);
  return result;
}

// ============================================================
// 絞り込みロジック
// ============================================================
function filteredProducts() {
  return allProducts.filter(p => {
    const q = searchQuery.toLowerCase();
    const matchSearch = !q ||
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q);
    const matchCat  = activeCategory === 'すべて' || p.category === activeCategory;
    const matchCon  = activeConcern  === 'すべて' || p.concerns.includes(activeConcern);
    return matchSearch && matchCat && matchCon;
  });
}

// ============================================================
// レンダリング
// ============================================================
function imgEl(src, cls) {
  if (src) {
    return `<img src="${src}" alt="商品画像" class="${cls}" loading="lazy">`;
  }
  return `<div class="${cls.replace('card-img','card-img-placeholder').replace('modal-img','modal-img-placeholder')}">🧴</div>`;
}

function tagHtml(text, type = 'category') {
  return `<span class="tag ${type === 'concern' ? 'concern' : ''}">${text}</span>`;
}

function linkButtons(p, size = 'small') {
  const cls = size === 'large' ? 'btn' : 'btn';
  let html = '';
  if (p.amazonUrl) html += `<a href="${p.amazonUrl}" target="_blank" rel="noopener sponsored" class="${cls} btn-amazon" onclick="event.stopPropagation()">Amazon</a>`;
  if (p.rakutenUrl) html += `<a href="${p.rakutenUrl}" target="_blank" rel="noopener sponsored" class="${cls} btn-rakuten" onclick="event.stopPropagation()">楽天</a>`;
  if (p.instagramUrl) html += `<a href="${p.instagramUrl}" target="_blank" rel="noopener" class="${cls} btn-ig" onclick="event.stopPropagation()">📷 Instagram</a>`;
  return html;
}

function renderPickCard(p) {
  return `
    <div class="pick-card" onclick="openModal('${p.id}')">
      <span class="pick-badge">⭐ Pick</span>
      ${imgEl(p.image, 'card-img')}
      <div class="card-body">
        <div class="card-brand">${p.brand}</div>
        <div class="card-name">${p.name}</div>
      </div>
    </div>`;
}

function renderCard(p) {
  const tags = [tagHtml(p.category)] + p.concerns.map(c => tagHtml(c, 'concern')).join('');
  return `
    <div class="card" onclick="openModal('${p.id}')">
      ${imgEl(p.image, 'card-img')}
      <div class="card-body">
        <div class="card-brand">${p.brand}</div>
        <div class="card-name">${p.name}</div>
        <div class="card-tags">${tagHtml(p.category)}${p.concerns.map(c => tagHtml(c, 'concern')).join('')}</div>
        <div class="card-desc">${p.description}</div>
        <div class="card-links">${linkButtons(p)}</div>
      </div>
    </div>`;
}

function renderPicks() {
  const picks = allProducts.filter(p => p.isPick).slice(0, 5);
  const el = document.getElementById('picks-grid');
  el.innerHTML = picks.length
    ? picks.map(renderPickCard).join('')
    : '<p style="color:var(--text-sub)">おすすめ商品はまだありません。</p>';
}

function renderProducts() {
  const products = filteredProducts();
  const el = document.getElementById('products-grid');
  const countEl = document.getElementById('result-count');
  countEl.textContent = `${products.length} 件`;
  el.innerHTML = products.length
    ? products.map(renderCard).join('')
    : `<div class="empty-state">🔍<p>条件に一致する商品が見つかりませんでした。</p></div>`;
}

function renderFilters() {
  renderFilterGroup('category-filters', CATEGORIES, 'category');
  renderFilterGroup('concern-filters', CONCERNS, 'concern');
}

function renderFilterGroup(containerId, items, type) {
  const el = document.getElementById(containerId);
  el.innerHTML = items.map(item => {
    const isActive = type === 'category' ? item === activeCategory : item === activeConcern;
    return `<button class="filter-btn ${isActive ? 'active' : ''}" onclick="setFilter('${type}','${item}')">${item}</button>`;
  }).join('');
}

// ============================================================
// モーダル
// ============================================================
function openModal(id) {
  const p = allProducts.find(p => p.id === id);
  if (!p) return;

  const content = document.getElementById('modal-content');
  content.innerHTML = `
    ${imgEl(p.image, 'modal-img')}
    <div class="modal-brand">${p.brand}</div>
    <div class="modal-name">${p.name}</div>
    <div class="modal-tags">
      ${tagHtml(p.category)}
      ${p.concerns.map(c => tagHtml(c, 'concern')).join('')}
    </div>
    <div class="modal-desc">${p.description}</div>
    <div class="modal-links">${linkButtons(p, 'large')}</div>
    ${p.instagramUrl ? `
      <div class="modal-ig-embed">
        <p style="font-size:0.85rem;color:var(--text-sub);margin-bottom:10px;">📷 紹介したInstagram投稿</p>
        <a href="${p.instagramUrl}" target="_blank" rel="noopener">Instagram で見る</a>
      </div>` : ''}
  `;

  const overlay = document.getElementById('modal-overlay');
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// ============================================================
// イベント
// ============================================================
function setFilter(type, value) {
  if (type === 'category') activeCategory = value;
  else activeConcern = value;
  renderFilters();
  renderProducts();
}

// グローバルに公開（HTML onclick から呼び出すため）
window.openModal  = openModal;
window.setFilter  = setFilter;

// ============================================================
// 初期化
// ============================================================
async function init() {
  await loadProducts();
  renderPicks();
  renderFilters();
  renderProducts();

  document.getElementById('search-input').addEventListener('input', e => {
    searchQuery = e.target.value;
    renderProducts();
  });

  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
}

init();
