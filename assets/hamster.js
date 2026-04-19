/* ハムハム王国 共通JS
   - ハムスターSVG生成
   - クリック反応
   - ランダム配置
   - ナビゲーションハイライト
*/

// ============ ハムスターSVG ============
// 色のバリエーション（種類とリンク）
const HAMSTER_COLORS = {
  golden:    { body: '#E8B87A', belly: '#FDEBD3', ear: '#D89B5C', cheek: '#FFC8D8' }, // ゴールデン
  jangaria:  { body: '#C9C2B4', belly: '#F4F0E8', ear: '#A8A294', cheek: '#FFC8D8' }, // ジャンガリアン（ノーマル）
  pudding:   { body: '#F4D9A0', belly: '#FFF1D4', ear: '#E0BF7A', cheek: '#FFC8D8' }, // プディング
  skinny:    { body: '#FFD4C2', belly: '#FFE6DB', ear: '#E9A892', cheek: '#FF9FB8' }, // スキニー（ピンク肌）
  robo:      { body: '#D8C4A0', belly: '#F5EAD2', ear: '#BBA67D', cheek: '#FFC8D8' }, // ロボロフスキー
  kurohara:  { body: '#7E6A52', belly: '#F0E6D5', ear: '#5C4B36', cheek: '#FFC8D8' }, // クロハラ
  white:     { body: '#FAF4E8', belly: '#FFFBF2', ear: '#E8DCC2', cheek: '#FFC8D8' },
  sapphire:  { body: '#B5BFD1', belly: '#E4E8F0', ear: '#8F9AAD', cheek: '#FFC8D8' },
  angel:     { body: '#FFFBF2', belly: '#FFFFFF', ear: '#F0E6D5', cheek: '#FFD4E0' }, // ハムハムランド用
};

/**
 * ハムスターSVG文字列を返す
 * @param {string} variant - HAMSTER_COLORSのキー
 * @param {object} opts
 *   - size: px
 *   - pose: 'sit' | 'peek' | 'run' | 'sleep' | 'wave' | 'back'
 *   - eyes: 'open' | 'closed' | 'wink'
 *   - hasWings: boolean (ハムハムランド用)
 */
function hamsterSVG(variant = 'golden', opts = {}) {
  const c = HAMSTER_COLORS[variant] || HAMSTER_COLORS.golden;
  const size = opts.size || 80;
  const pose = opts.pose || 'sit';
  const eyes = opts.eyes || 'open';
  const wings = opts.hasWings ? `
    <ellipse cx="22" cy="55" rx="14" ry="9" fill="#FFFBF2" opacity="0.9" stroke="#E8DCC2" stroke-width="1.5"/>
    <ellipse cx="78" cy="55" rx="14" ry="9" fill="#FFFBF2" opacity="0.9" stroke="#E8DCC2" stroke-width="1.5"/>
  ` : '';
  const halo = opts.hasWings ? `
    <ellipse cx="50" cy="12" rx="18" ry="4" fill="none" stroke="#FFE08A" stroke-width="2.5"/>
  ` : '';

  // 目
  const eyeShape = (cx) => {
    if (eyes === 'closed' || pose === 'sleep') {
      return `<path d="M${cx-4} 52 Q${cx} 55 ${cx+4} 52" stroke="#2a1a0a" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    }
    if (eyes === 'wink' && cx > 50) {
      return `<path d="M${cx-4} 52 Q${cx} 55 ${cx+4} 52" stroke="#2a1a0a" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    }
    return `<ellipse cx="${cx}" cy="52" rx="3.2" ry="3.8" fill="#2a1a0a"/><circle cx="${cx+1}" cy="51" r="1.1" fill="#fff"/>`;
  };

  // ポーズ別ボディ
  let body = '';
  if (pose === 'peek') {
    // 下から顔だけ
    body = `
      <ellipse cx="50" cy="75" rx="38" ry="30" fill="${c.body}"/>
      <ellipse cx="32" cy="58" rx="10" ry="12" fill="${c.body}"/>
      <ellipse cx="68" cy="58" rx="10" ry="12" fill="${c.body}"/>
      <ellipse cx="32" cy="60" rx="5" ry="6" fill="${c.ear}"/>
      <ellipse cx="68" cy="60" rx="5" ry="6" fill="${c.ear}"/>
      <ellipse cx="50" cy="70" rx="30" ry="22" fill="${c.belly}"/>
      ${eyeShape(40)}
      ${eyeShape(60)}
      <ellipse cx="50" cy="66" rx="3" ry="2" fill="#C97A8A"/>
      <path d="M50 68 Q47 72 44 71 M50 68 Q53 72 56 71" stroke="#6B4A2B" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <circle cx="30" cy="65" r="4" fill="${c.cheek}" opacity="0.7"/>
      <circle cx="70" cy="65" r="4" fill="${c.cheek}" opacity="0.7"/>
    `;
  } else if (pose === 'run') {
    // 横向き
    body = `
      <ellipse cx="50" cy="58" rx="38" ry="28" fill="${c.body}"/>
      <ellipse cx="50" cy="60" rx="30" ry="20" fill="${c.belly}"/>
      <ellipse cx="82" cy="52" rx="12" ry="10" fill="${c.body}"/>
      <ellipse cx="80" cy="46" rx="5" ry="6" fill="${c.ear}"/>
      ${eyeShape(85)}
      <ellipse cx="90" cy="55" rx="2.5" ry="2" fill="#C97A8A"/>
      <circle cx="82" cy="58" r="3.5" fill="${c.cheek}" opacity="0.7"/>
      <ellipse cx="20" cy="82" rx="8" ry="5" fill="${c.body}"/>
      <ellipse cx="38" cy="82" rx="8" ry="5" fill="${c.body}"/>
      <ellipse cx="58" cy="82" rx="8" ry="5" fill="${c.body}"/>
      <ellipse cx="76" cy="82" rx="8" ry="5" fill="${c.body}"/>
      <path d="M12 58 Q4 55 6 50" stroke="${c.body}" stroke-width="3" fill="none" stroke-linecap="round"/>
    `;
  } else if (pose === 'back') {
    // うしろ姿
    body = `
      <ellipse cx="50" cy="55" rx="38" ry="38" fill="${c.body}"/>
      <ellipse cx="30" cy="25" rx="10" ry="12" fill="${c.body}"/>
      <ellipse cx="70" cy="25" rx="10" ry="12" fill="${c.body}"/>
      <ellipse cx="30" cy="27" rx="5" ry="6" fill="${c.ear}"/>
      <ellipse cx="70" cy="27" rx="5" ry="6" fill="${c.ear}"/>
      <path d="M50 90 Q54 95 50 98 Q46 95 50 90" fill="${c.body}"/>
    `;
  } else if (pose === 'wave') {
    body = `
      <ellipse cx="50" cy="62" rx="38" ry="32" fill="${c.body}"/>
      <ellipse cx="28" cy="32" rx="11" ry="13" fill="${c.body}"/>
      <ellipse cx="72" cy="32" rx="11" ry="13" fill="${c.body}"/>
      <ellipse cx="28" cy="34" rx="5.5" ry="7" fill="${c.ear}"/>
      <ellipse cx="72" cy="34" rx="5.5" ry="7" fill="${c.ear}"/>
      <ellipse cx="50" cy="66" rx="30" ry="22" fill="${c.belly}"/>
      ${eyeShape(40)}
      ${eyeShape(60)}
      <ellipse cx="50" cy="60" rx="3" ry="2" fill="#C97A8A"/>
      <path d="M50 62 Q47 66 44 65 M50 62 Q53 66 56 65" stroke="#6B4A2B" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <circle cx="28" cy="58" r="4" fill="${c.cheek}" opacity="0.7"/>
      <circle cx="72" cy="58" r="4" fill="${c.cheek}" opacity="0.7"/>
      <ellipse cx="14" cy="35" rx="8" ry="10" fill="${c.body}" transform="rotate(-30 14 35)"/>
      <ellipse cx="84" cy="82" rx="7" ry="5" fill="${c.body}"/>
      <ellipse cx="20" cy="88" rx="7" ry="5" fill="${c.body}"/>
    `;
  } else {
    // sit (デフォルト)
    body = `
      <ellipse cx="50" cy="62" rx="38" ry="32" fill="${c.body}"/>
      <ellipse cx="28" cy="32" rx="11" ry="13" fill="${c.body}"/>
      <ellipse cx="72" cy="32" rx="11" ry="13" fill="${c.body}"/>
      <ellipse cx="28" cy="34" rx="5.5" ry="7" fill="${c.ear}"/>
      <ellipse cx="72" cy="34" rx="5.5" ry="7" fill="${c.ear}"/>
      <ellipse cx="50" cy="66" rx="30" ry="22" fill="${c.belly}"/>
      ${eyeShape(40)}
      ${eyeShape(60)}
      <ellipse cx="50" cy="60" rx="3" ry="2" fill="#C97A8A"/>
      <path d="M50 62 Q47 66 44 65 M50 62 Q53 66 56 65" stroke="#6B4A2B" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <circle cx="28" cy="58" r="4" fill="${c.cheek}" opacity="0.7"/>
      <circle cx="72" cy="58" r="4" fill="${c.cheek}" opacity="0.7"/>
      <ellipse cx="20" cy="88" rx="7" ry="5" fill="${c.body}"/>
      <ellipse cx="80" cy="88" rx="7" ry="5" fill="${c.body}"/>
    `;
  }

  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
    ${halo}
    ${wings}
    ${body}
  </svg>`;
}

// 肉球アイコン
function pawSVG(color = '#FF9FB8') {
  return `<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" class="paw">
    <ellipse cx="10" cy="14" rx="6" ry="4.5" fill="${color}"/>
    <circle cx="4" cy="8" r="2.2" fill="${color}"/>
    <circle cx="10" cy="5" r="2.2" fill="${color}"/>
    <circle cx="16" cy="8" r="2.2" fill="${color}"/>
  </svg>`;
}

// ============ ナビゲーション ============
function renderNav(currentPage = '') {
  const logo = hamsterSVG('golden', { size: 40, pose: 'sit' });
  const links = [
    { href: 'index.html',    label: 'トップ',      key: 'index' },
    { href: 'about.html',    label: 'ハムスターとは', key: 'about' },
    { href: 'hamsters.html', label: '店のハムスター', key: 'hamsters' },
    { href: 'care.html',     label: '飼い方',      key: 'care' },
    { href: 'food.html',     label: 'フード',      key: 'food' },
    { href: 'hamland.html',  label: 'ハムハムランド', key: 'hamland' },
    { href: 'access.html',   label: 'アクセス',    key: 'access' },
  ];
  return `<nav class="nav">
    <a class="nav-logo" href="index.html">
      ${logo}
      <span>ハムハム王国</span>
    </a>
    <div class="nav-links">
      ${links.map(l => `<a href="${l.href}" class="${l.key === currentPage ? 'active' : ''}">${l.label}</a>`).join('')}
    </div>
  </nav>`;
}

// ============ フッター ============
function renderFooter() {
  return `<footer class="footer">
    <div style="font-family: 'Yusei Magic', sans-serif; font-size: 1.2rem; margin-bottom: 8px;">
      ハムハム王国
    </div>
    <div>〒123-4567 東京都ほっぺ区ひまわり町 3-2-1</div>
    <div>TEL: 03-HAMU-HAMU　営業: 11:00〜19:00（水曜定休）</div>
    <div style="margin-top: 16px;">
      <span class="heart">♡</span> made with love for little hamsters <span class="heart">♡</span>
    </div>
  </footer>`;
}

// ============ クリック反応 ============
function attachHamsterInteractions() {
  // クリックで跳ねる
  document.querySelectorAll('.hamster-corner, .hamster-click').forEach(el => {
    el.addEventListener('click', () => {
      el.classList.remove('boing');
      void el.offsetWidth; // reflow
      el.classList.add('boing');
      showSpeech(el);
    });
  });

  // ランダム散布ハムスターもクリック反応
  document.querySelectorAll('.hamster-scatter').forEach(el => {
    el.style.pointerEvents = 'auto';
    el.style.cursor = 'pointer';
    el.addEventListener('click', () => {
      el.classList.remove('boing');
      void el.offsetWidth;
      el.classList.add('boing');
      showSpeech(el);
    });
  });
}

const SPEECHES = ['ちゅー！', 'こんにちは♡', 'ひまわりの種…', 'もぐもぐ', 'ぷくぷく', 'ねむい…', 'なでて！', 'ハムっ'];
function showSpeech(el) {
  const s = document.createElement('div');
  s.textContent = SPEECHES[Math.floor(Math.random() * SPEECHES.length)];
  s.style.cssText = `
    position: absolute;
    top: -30px;
    left: 50%;
    transform: translateX(-50%);
    background: #fff;
    border: 2px solid #6B4A2B;
    border-radius: 14px;
    padding: 4px 10px;
    font-size: 0.85rem;
    font-family: 'Yusei Magic', sans-serif;
    color: #6B4A2B;
    white-space: nowrap;
    pointer-events: none;
    box-shadow: 0 4px 8px rgba(107,74,43,0.2);
    animation: popup 1.5s ease forwards;
    z-index: 100;
  `;
  // parent must be relative
  const parent = el.closest('.speech-host') || el;
  const prevPos = getComputedStyle(parent).position;
  if (prevPos === 'static') parent.style.position = 'relative';
  parent.appendChild(s);
  setTimeout(() => s.remove(), 1500);
}

// ポップアップ用アニメ
const styleTag = document.createElement('style');
styleTag.textContent = `
  @keyframes popup {
    0% { opacity: 0; transform: translateX(-50%) translateY(10px) scale(0.6); }
    20% { opacity: 1; transform: translateX(-50%) translateY(0) scale(1.1); }
    40% { transform: translateX(-50%) translateY(-4px) scale(1); }
    80% { opacity: 1; }
    100% { opacity: 0; transform: translateX(-50%) translateY(-20px) scale(0.9); }
  }
`;
document.head.appendChild(styleTag);

// ============ ランダム散布ハムスター ============
function scatterHamsters(count = 4, container = document.body) {
  const variants = Object.keys(HAMSTER_COLORS).filter(v => v !== 'angel');
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'hamster-scatter';
    const size = 30 + Math.random() * 30;
    const v = variants[Math.floor(Math.random() * variants.length)];
    const poses = ['sit', 'peek', 'back', 'sit'];
    const pose = poses[Math.floor(Math.random() * poses.length)];
    el.innerHTML = hamsterSVG(v, { size, pose });
    const top = 20 + Math.random() * 70;  // vh
    const left = 2 + Math.random() * 92;  // %
    const rot = (Math.random() * 40 - 20);
    el.style.top = top + 'vh';
    el.style.left = left + '%';
    el.style.transform = `rotate(${rot}deg)`;
    el.style.setProperty('--rot', rot + 'deg');
    el.style.opacity = '0.65';
    container.appendChild(el);
  }
}

// ============ スクロールで横切るハムスター ============
function setupCrossHamsters() {
  document.querySelectorAll('[data-cross]').forEach(section => {
    const variant = section.dataset.cross || 'jangaria';
    const el = document.createElement('div');
    el.className = 'hamster-cross';
    el.innerHTML = hamsterSVG(variant, { size: 60, pose: 'run' });
    section.style.position = 'relative';
    section.appendChild(el);
  });
}

// ============ 初期化 ============
document.addEventListener('DOMContentLoaded', () => {
  attachHamsterInteractions();
  setupCrossHamsters();
});
