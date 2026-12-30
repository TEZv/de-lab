const STORAGE_KEY = 'de-lab-interactive-v3';
const BUILD = 'relay1';
const RELAY = './relay/?track=de';
const RELAY_LEVELS = [1, 6, 16, 21, 26, 36, 46];
function relayLink(level) {
  return withLang(RELAY + (level ? '&level=' + level : ''));
}
const GYM_URL = 'https://de-lab-interview-gym.web.app';
const DEVOPS_GYM_URL = 'https://devops-lab-gym.web.app';
const DE_QUEST_MD = 'https://github.com/TEZv/de-lab/blob/main/CHALLENGES.md';
const DE_PROGRAM_MD = 'https://github.com/TEZv/de-lab/blob/main/PROGRAM.md';
const MENTORSHIP = 'https://k-mentorship-hub.vercel.app/';
const RND_LAB = 'https://k-rnd-lab.vercel.app/';
const VENTURE_STUDIO = 'https://k-venture-studio.vercel.app/';
const KOSATIKS_GROUP = 'https://kosatiks-group.pp.ua/';
const LINKEDIN_PROFILE = 'https://www.linkedin.com/in/oksana-kolisnyk-%F0%9F%A7%99-0b9632247';
const INSTAGRAM_PROFILE = 'https://www.instagram.com/is_zazera/';

/** Canonical skill journey - capability stages, not a weekly calendar. */
const COURSE_PROGRAM = [
  {
    code: 'FOUNDATION',
    title: { ua: 'Мислити таблицями', en: 'Think in tables' },
    summary: { ua: 'SQL, Python і зерно даних як одна базова мова.', en: 'SQL, Python, and data grain as one foundation.' },
    artifact: { ua: 'Перевірений набір запитів і малий Python-профайлер.', en: 'A tested query pack and a small Python profiler.' },
    gate: { ua: 'Пояснити grain, JOIN і window без підказки.', en: 'Explain grain, JOINs, and windows without prompts.' },
    blocks: ['03a-python-from-zero', '02-sql-interview-10', '01-window-functions'],
  },
  {
    code: 'TRANSFORM',
    title: { ua: 'Перетворювати й перевіряти', en: 'Transform and verify' },
    summary: { ua: 'Чистий Python, контракти даних, тести та відтворюваність.', en: 'Clean Python, data contracts, tests, and reproducibility.' },
    artifact: { ua: 'Ідемпотентний transform із тестами та error report.', en: 'An idempotent transform with tests and an error report.' },
    gate: { ua: 'Повторний запуск не дублює дані й не приховує помилки.', en: 'A rerun creates no duplicates and hides no failures.' },
    blocks: ['03-python-interview-10', '11-interview-skills-universal'],
  },
  {
    code: 'MODEL',
    title: { ua: 'Моделювати довіру', en: 'Model for trust' },
    summary: { ua: 'Facts, dimensions, SCD, метрики та data quality.', en: 'Facts, dimensions, SCD, metrics, and data quality.' },
    artifact: { ua: 'Star schema, metric contract і набір DQ-тестів.', en: 'A star schema, metric contract, and DQ test suite.' },
    gate: { ua: 'Один рядок має однозначний сенс; метрика відтворюється.', en: 'Every row has one meaning; every metric is reproducible.' },
    blocks: ['04-theory-data-ae', '05-alive-ae', '12-sku-minprice-mission'],
  },
  {
    code: 'PIPELINE',
    title: { ua: 'Будувати batch-пайплайни', en: 'Build batch pipelines' },
    summary: { ua: 'Lake zones, orchestration, watermark, retry та backfill.', en: 'Lake zones, orchestration, watermarks, retries, and backfills.' },
    artifact: { ua: 'Нічний pipeline з runbook, state і безпечним backfill.', en: 'A nightly pipeline with state, a runbook, and safe backfill.' },
    gate: { ua: 'Падіння посередині відновлюється без втрат і дублів.', en: 'A mid-run failure recovers without loss or duplicates.' },
    blocks: ['13-cloud-storage-de', '14-orchestration-de', '15-incremental-loads-de'],
  },
  {
    code: 'OPERATE',
    title: { ua: 'Експлуатувати платформу', en: 'Operate the platform' },
    summary: { ua: 'Streaming, governance, observability, cost і ownership.', en: 'Streaming, governance, observability, cost, and ownership.' },
    artifact: { ua: 'SLO, lineage-map, alert policy та incident review.', en: 'An SLO, lineage map, alert policy, and incident review.' },
    gate: { ua: 'Виявити silent failure раніше, ніж його побачить користувач.', en: 'Detect a silent failure before a user does.' },
    blocks: ['16-stream-nosql-de', '17-governance-ops-de'],
  },
  {
    code: 'SYSTEM',
    title: { ua: 'Зібрати систему цілком', en: 'Assemble the whole system' },
    summary: { ua: 'Ротація доменів: події, платежі, контент, IoT і marketplace.', en: 'Rotating domains: events, payments, content, IoT, and marketplaces.' },
    artifact: { ua: 'Архітектурне рішення, робочий slice і trade-off memo.', en: 'An architecture decision, working slice, and trade-off memo.' },
    gate: { ua: 'Захистити дизайн, відмови й еволюцію схеми.', en: 'Defend the design, failure modes, and schema evolution.' },
    blocks: ['20-sim-product-mobile', '21-sim-marketplace', '22-sim-media', '23-sim-iot-consulting', '24-sim-fintech', '30-unique-plays'],
  },
  {
    code: 'DEFEND',
    title: { ua: 'Захистити рішення', en: 'Defend the solution' },
    summary: { ua: 'Не запам’ятовування відповідей, а доказ інженерного мислення.', en: 'Not memorized answers: evidence of engineering judgment.' },
    artifact: { ua: 'Portfolio case, system walkthrough і review чужого дизайну.', en: 'A portfolio case, system walkthrough, and design review.' },
    gate: { ua: '30 хвилин: вимоги → дизайн → ризики → валідація.', en: '30 minutes: requirements → design → risks → validation.' },
    blocks: ['10-interview-company-types'],
    arena: true,
  },
];

const PROGRAM_COPY = {
  eyebrow: { ua: 'Навчальний маршрут', en: 'Learning journey' },
  title: { ua: 'Від сирих даних до надійної системи', en: 'From raw data to a reliable system' },
  lede: {
    ua: 'Йди зверху вниз. Кожен етап завершується артефактом і перевіркою готовності, а не просто відміткою «прочитано».',
    en: 'Move top to bottom. Every stage ends with an artifact and a readiness gate, not a “read” checkbox.',
  },
  artifact: { ua: 'Що створиш', en: 'What you build' },
  gate: { ua: 'Gate переходу', en: 'Exit gate' },
  archive: { ua: 'Довідник, старі маршрути та зовнішня практика', en: 'Reference, legacy routes, and external practice' },
};

const LEARNING_PROTOCOL = [
  { n: '01', title: { ua: 'Розібрати', en: 'Understand' }, text: { ua: 'Коротка модель і межі задачі.', en: 'A short model and clear task boundaries.' } },
  { n: '02', title: { ua: 'Зібрати', en: 'Build' }, text: { ua: 'Робочий артефакт у коді або SQL.', en: 'A working artifact in code or SQL.' } },
  { n: '03', title: { ua: 'Зламати', en: 'Break' }, text: { ua: 'Сценарій збою, повторний запуск, брудні дані або зростання навантаження.', en: 'Failure case, rerun, dirty data, or scale.' } },
  { n: '04', title: { ua: 'Захистити', en: 'Defend' }, text: { ua: 'Рішення, компроміси та критерії готовності.', en: 'Decision, trade-offs, and acceptance criteria.' } },
];

/** Theory = maps & concepts. Practice = missions, CSV/SQL, gestures. */
const ROADS = [
  {
    id: 'theory',
    titleKey: 'roadTheory',
    blurbKey: 'roadTheoryBlurb',
    skill: 'modeling',
    blocks: [
      { id: '04-theory-data-ae', ready: true, skill: 'modeling' },
      { id: '05-alive-ae', ready: true, skill: 'modeling' },
      { id: '11-interview-skills-universal', ready: true, skill: 'sql' },
      { id: '10-interview-company-types', ready: true, skill: 'modeling' },
      { id: '13-cloud-storage-de', ready: true, skill: 'cloud' },
      { id: '14-orchestration-de', ready: true, skill: 'pipeline' },
      { id: '15-incremental-loads-de', ready: true, skill: 'pipeline' },
      { id: '16-stream-nosql-de', ready: true, skill: 'pipeline' },
      { id: '17-governance-ops-de', ready: true, skill: 'dq' },
    ],
  },
  {
    id: 'practice',
    titleKey: 'roadPractice',
    blurbKey: 'roadPracticeBlurb',
    skill: 'sql',
    blocks: [
      { id: '03a-python-from-zero', ready: true, skill: 'python' },
      { id: '02-sql-interview-10', ready: true, skill: 'sql' },
      { id: '01-window-functions', ready: true, skill: 'sql' },
      { id: '03-python-interview-10', ready: true, skill: 'python' },
      { id: '12-sku-minprice-mission', ready: true, skill: 'sql' },
      { id: '20-sim-product-mobile', ready: true, skill: 'product' },
      { id: '21-sim-marketplace', ready: true, skill: 'sql' },
      { id: '22-sim-media', ready: true, skill: 'dq' },
      { id: '23-sim-iot-consulting', ready: true, skill: 'pipeline' },
      { id: '24-sim-fintech', ready: true, skill: 'dq' },
      { id: '30-unique-plays', ready: true, skill: 'pipeline' },
    ],
  },
];

const BEGINNER_PATH = [
  { id: '03a-python-from-zero', metaKey: 'pathMetaPy0' },
  { id: '02-sql-interview-10', metaKey: 'pathMetaSql' },
  { id: '03-python-interview-10', metaKey: 'pathMetaPy' },
  { id: '04-theory-data-ae', metaKey: 'pathMetaTheory' },
  { id: '05-alive-ae', metaKey: 'pathMetaLiving' },
  { id: '12-sku-minprice-mission', metaKey: 'pathMetaSku' },
];

/** After ~1 month Gym — public practice only (no leaked employer tests). */
const CONTINUE_OUTSIDE = [
  {
    kindKey: 'continueKindPractice',
    title: { ua: 'DataLemur · SQL', en: 'DataLemur · SQL' },
    blurb: {
      ua: 'Безкоштовні SQL-задачі (патерни interview), після SQL drills / windows.',
      en: 'Free SQL interview-style problems after SQL drills / windows.',
    },
    href: 'https://datalemur.com/',
  },
  {
    kindKey: 'continueKindPractice',
    title: { ua: 'LeetCode · SQL / Database', en: 'LeetCode · SQL / Database' },
    blurb: {
      ua: 'Додаткові віконні / join drills — не копія наших fills.',
      en: 'Extra window/join drills — not a copy of our fills.',
    },
    href: 'https://leetcode.com/problemset/database/',
  },
  {
    kindKey: 'continueKindDocs',
    title: { ua: 'pandas Getting started', en: 'pandas Getting started' },
    blurb: {
      ua: 'Офіційні 10 хвилин pandas — після Python з нуля / P0pd.',
      en: 'Official 10 minutes to pandas — after Python from zero / P0pd.',
    },
    href: 'https://pandas.pydata.org/docs/user_guide/10min.html',
  },
  {
    kindKey: 'continueKindDocs',
    title: { ua: 'dbt Learn', en: 'dbt Learn' },
    blurb: {
      ua: 'Моделі / тести — міст від Theory AE до реального transform.',
      en: 'Models / tests — bridge from Theory AE to real transform work.',
    },
    href: 'https://docs.getdbt.com/guides',
  },
  {
    kindKey: 'continueKindDocs',
    title: { ua: 'BigQuery best practices', en: 'BigQuery best practices' },
    blurb: {
      ua: 'Cost / partitioning — після T4 Living Lab cost-сценаріїв.',
      en: 'Cost / partitioning — after Living Lab cost scenarios.',
    },
    href: 'https://cloud.google.com/bigquery/docs/best-practices-performance-overview',
  },
  {
    kindKey: 'continueKindCross',
    title: { ua: 'DevOps Archer Gym', en: 'DevOps Archer Gym' },
    blurb: {
      ua: 'Shell / Docker / K8s — якщо співбесіда ближче до platform.',
      en: 'Shell / Docker / K8s — if the interview leans platform.',
    },
    href: 'https://devops-lab-gym.web.app',
  },
];
function t(key, ...args) {
  return (window.DeLabI18n && DeLabI18n.t(key, ...args)) || key;
}
function labelCap(value) {
  const s = String(value ?? '').trim();
  if (!s || /^[A-ZА-ЯІЇЄҐ0-9"«]/.test(s)) return s;
  return s.charAt(0).toUpperCase() + s.slice(1);
}
function withLang(url) {
  return (window.DeLabI18n && DeLabI18n.withLang(url)) || url;
}
function blockTitle(id) {
  return (window.DeLabI18n && DeLabI18n.blockTitle(id)) || id;
}

const SKILLS = [
  { id: 'sql', label: 'SQL', color: '#3d9a6a' },
  { id: 'python', label: 'Python', color: '#5b8def' },
  { id: 'modeling', label: 'Modeling', color: '#e8a84b' },
  { id: 'product', label: 'Product', color: '#c77dff' },
  { id: 'pipeline', label: 'Pipeline', color: '#4ecdc4' },
  { id: 'dq', label: 'DQ', color: '#ff6b6b' },
  { id: 'cloud', label: 'Cloud', color: '#6eb5ff' },
];

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    let p = raw ? JSON.parse(raw) : {};
    const legacy = localStorage.getItem('de-lab-interactive-v2');
    if (!raw && legacy) {
      p = JSON.parse(legacy);
      localStorage.setItem(STORAGE_KEY, legacy);
    }
    if (p['01-window'] && !p['01-window-functions']) {
      p['01-window-functions'] = p['01-window'];
      delete p['01-window'];
      saveProgress(p);
    }
    return p;
  } catch { return {}; }
}
function saveProgress(p) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); } catch { /* */ }
}

function parseRoute() {
  const h = (location.hash || '#/').replace(/^#\/?/, '');
  const [pathPart, queryPart] = h.split('?');
  const parts = pathPart.split('/').filter(Boolean);
  const q = queryPart ? new URLSearchParams(queryPart).get('q') : null;
  if (!parts.length) return { view: 'home' };
  if (parts[0] === 'block') return { view: 'block', blockId: parts[1], levelId: parts[2] || null };
  if (parts[0] === 'share') return { view: 'share' };
  if (parts[0] === 'interview') {
    if (parts[1] === 'task') return { view: 'interview', taskId: parts[2] || null, q };
    const arch = parts[1];
  const archetypes = ['universal', 'product', 'market', 'media', 'consult', 'fintech'];
    return {
      view: 'interview',
      archetype: archetypes.includes(arch) ? arch : 'all',
      q,
    };
  }
  return { view: 'home' };
}

async function loadBlock(id) {
  const fileId = resolveBlockFile(id);
  const lang = (window.DeLabI18n && DeLabI18n.getLang()) || 'ua';
  const bust = `?v=${BUILD}`;
  if (lang === 'en') {
    try {
      const enRes = await fetch(`blocks/${fileId}.en.json${bust}`);
      if (enRes.ok) return enRes.json();
    } catch { /* fallback to UA */ }
  }
  const res = await fetch(`blocks/${fileId}.json${bust}`);
  if (!res.ok) throw new Error(`block not found: ${fileId}`);
  return res.json();
}

function resolveBlockFile(id) {
  const aliases = { '01-window': '01-window-functions' };
  return aliases[id] || id;
}

function isLevelDone(entry) {
  return entry === true || !!(entry && entry.done);
}

function countDone(prog) {
  return Object.keys(prog || {}).filter((k) => isLevelDone(prog[k])).length;
}

function allBlocks() {
  return ROADS.flatMap((r) => r.blocks);
}

function skillScores() {
  const all = loadProgress();
  const scores = {};
  SKILLS.forEach((s) => { scores[s.id] = { done: 0, total: 0 }; });
  allBlocks().forEach((b) => {
    const skill = b.skill || 'sql';
    if (!scores[skill]) scores[skill] = { done: 0, total: 0 };
    scores[skill].total += 1;
    const n = countDone(all[b.id] || {});
    if (n > 0) scores[skill].done += 1;
  });
  return scores;
}

function mageRank() {
  const scores = skillScores();
  const lit = SKILLS.filter((s) => scores[s.id].done > 0).length;
  let tier = 0;
  if (lit >= 6) tier = 3;
  else if (lit >= 4) tier = 2;
  else if (lit >= 2) tier = 1;
  const ranks = t('ranks');
  const title = Array.isArray(ranks) ? ranks[tier] : ranks;
  return { title, tier };
}

function mageGlow(tier) {
  return ['#4a5568', '#3d9a6a', '#e8a84b', '#c77dff'][tier] || '#4a5568';
}

function mageSvg(tier) {
  const glow = mageGlow(tier);
  const uid = `m${tier}-${Math.random().toString(36).slice(2, 7)}`;
  return `
  <svg class="hero-svg" viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="aura-${uid}" cx="50%" cy="40%" r="50%">
        <stop offset="0%" stop-color="${glow}" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="${glow}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="robe-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#1a2332"/>
        <stop offset="100%" stop-color="#0d1520"/>
      </linearGradient>
    </defs>
    <circle cx="100" cy="95" r="88" fill="url(#aura-${uid})"/>
    <ellipse cx="100" cy="175" rx="46" ry="14" fill="#0a1018" opacity=".55"/>
    <path d="M55 110 Q100 200 145 110 L145 190 Q100 210 55 190 Z" fill="url(#robe-${uid})" stroke="${glow}" stroke-width="2"/>
    <circle cx="100" cy="78" r="28" fill="#d4b896"/>
    <path d="M72 70 Q100 40 128 70 L120 78 Q100 58 80 78 Z" fill="#1a1525" stroke="${glow}" stroke-width="1.5"/>
    <path d="M88 82 Q100 90 112 82" fill="none" stroke="#2a2030" stroke-width="2"/>
    <circle cx="90" cy="76" r="3" fill="#1a1525"/>
    <circle cx="110" cy="76" r="3" fill="#1a1525"/>
    <line x1="148" y1="50" x2="148" y2="170" stroke="${glow}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="148" cy="42" r="10" fill="${glow}" opacity=".85"/>
    <text x="100" y="214" text-anchor="middle" fill="#8b9cb3" font-size="11" font-family="Segoe UI,sans-serif">DE Mage</text>
  </svg>`;
}

/** Draw the same mage onto share canvas (right side). Coordinates in mage local space 0..200. */
function drawMageOnCanvas(ctx, ox, oy, scale, tier) {
  const glow = mageGlow(tier);
  ctx.save();
  ctx.translate(ox, oy);
  ctx.scale(scale, scale);

  const aura = ctx.createRadialGradient(100, 95, 10, 100, 95, 88);
  aura.addColorStop(0, glow + '8c');
  aura.addColorStop(1, glow + '00');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(100, 95, 88, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(10,16,24,.55)';
  ctx.beginPath();
  ctx.ellipse(100, 175, 46, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  const robe = ctx.createLinearGradient(55, 110, 145, 200);
  robe.addColorStop(0, '#1a2332');
  robe.addColorStop(1, '#0d1520');
  ctx.fillStyle = robe;
  ctx.strokeStyle = glow;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(55, 110);
  ctx.quadraticCurveTo(100, 200, 145, 110);
  ctx.lineTo(145, 190);
  ctx.quadraticCurveTo(100, 210, 55, 190);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#d4b896';
  ctx.beginPath();
  ctx.arc(100, 78, 28, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#1a1525';
  ctx.strokeStyle = glow;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(72, 70);
  ctx.quadraticCurveTo(100, 40, 128, 70);
  ctx.lineTo(120, 78);
  ctx.quadraticCurveTo(100, 58, 80, 78);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#2a2030';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(88, 82);
  ctx.quadraticCurveTo(100, 90, 112, 82);
  ctx.stroke();

  ctx.fillStyle = '#1a1525';
  ctx.beginPath();
  ctx.arc(90, 76, 3, 0, Math.PI * 2);
  ctx.arc(110, 76, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = glow;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(148, 50);
  ctx.lineTo(148, 170);
  ctx.stroke();
  ctx.fillStyle = glow;
  ctx.globalAlpha = 0.85;
  ctx.beginPath();
  ctx.arc(148, 42, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.fillStyle = '#8b9cb3';
  ctx.font = '11px Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('DE Mage', 100, 214);
  ctx.restore();
}

function shareCaption(rank, scores) {
  const skills = SKILLS.map((s) => `${s.label} ${scores[s.id].done}/${scores[s.id].total}`).join(' · ');
  return t('shareCap', rank.title, skills, GYM_URL, DE_QUEST_MD);
}

function paintChrome() {
  document.title = t('pageTitle');
  document.getElementById('nav-relay').href = relayLink();
  document.getElementById('nav-modes').textContent = Lpair({ua:'Розминка', en:'Warm-ups'});
  const h1 = document.getElementById('hdr-title');
  const lede = document.getElementById('hdr-lede');
  if (h1) h1.textContent = t('headerTitle');
  if (lede) lede.textContent = t('headerLede').replace('SPHERE', 'K Mentorship');
  let build = document.getElementById('build-tag');
  if (!build) {
    build = document.createElement('span');
    build.id = 'build-tag';
    build.className = 'build-tag';
    document.querySelector('header')?.appendChild(build);
  }
  build.textContent = `build ${BUILD}`;
  const map = [
    ['nav-de-md', 'navDeMd'],
    ['nav-devops-gym', 'navDevOpsGym'],
    ['nav-mentorship', 'navMentorship'],
    ['nav-repo', 'navRepo'],
  ];
  map.forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = t(key);
  });
  const m = document.getElementById('nav-mentorship');
  if (m) {
    m.href = withLang(MENTORSHIP);
    m.textContent = 'K Mentorship';
  }
  const d = document.getElementById('nav-devops-gym');
  if (d) d.href = withLang(DEVOPS_GYM_URL);
  if (window.DeLabI18n) DeLabI18n.mountToggle(document.getElementById('lang-slot'));
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      prompt('Скопіюй вручну:', text);
      return true;
    } catch {
      return false;
    }
  }
}

function downloadCanvasPng(canvas, filename) {
  const a = document.createElement('a');
  a.download = filename;
  a.href = canvas.toDataURL('image/png');
  a.click();
}

function careerTier() {
  return (window.LabLadder && LabLadder.getCareerTier('de')) || [];
}
function currentCareer() {
  return (window.LabLadder && LabLadder.loadCareerTier()) || { id: 'intern', deLabel: 'Intern', recommendLayers: [1, 2] };
}
function langIsEn() {
  return window.DeLabI18n && DeLabI18n.getLang() === 'en';
}
function careerBlurb(tier) {
  if (!tier) return '';
  return langIsEn() ? (tier.blurbEn || '') : (tier.blurbUa || '');
}
function layerTitle(layer) {
  if (!layer) return '';
  return langIsEn() ? (layer.titleEn || layer.title) : (layer.titleUa || layer.title);
}
function layerProgress(layer) {
  const all = loadProgress();
  let doneLevels = 0;
  let totalLevels = 0;
  let blocksTouched = 0;
  (layer.blocks || []).forEach((id) => {
    const p = all[id] || {};
    const n = countDone(p);
    if (n > 0) blocksTouched += 1;
    doneLevels += n;
    totalLevels += Math.max(n, 1);
  });
  const pct = layer.blocks.length
    ? Math.round((blocksTouched / layer.blocks.length) * 100)
    : 0;
  return { pct, blocksTouched, total: layer.blocks.length, doneLevels };
}

function renderHeroCabin() {
  const rank = mageRank();
  const scores = skillScores();
  const totalDone = Object.values(scores).reduce((sum, score) => sum + score.done, 0);
  const totalLevels = Object.values(scores).reduce((sum, score) => sum + score.total, 0);
  const totalPct = totalLevels ? Math.round((totalDone / totalLevels) * 100) : 0;
  const orbs = SKILLS.map((s) => {
    const sc = scores[s.id];
    const pct = sc.total ? Math.round((sc.done / sc.total) * 100) : 0;
    const on = sc.done > 0;
    return `
      <button type="button" class="skill-orb ${on ? 'on' : ''}" data-skill="${s.id}" title="${s.label}: ${sc.done}/${sc.total}" style="--orb:${s.color}">
        <span class="orb-glow"></span>
        <span class="orb-label">${s.label}</span>
        <span class="orb-pct">${pct}%</span>
      </button>`;
  }).join('');

  return `
    <aside class="hero-cabin track-hero" id="hero-cabin">
      <div class="track-hero-copy">
        <p class="hero-eyebrow">RELAY / DATA ENGINEERING · EN / UA / FR</p>
        <h2>${Lpair({ua:'Від сирих подій до точного звіту', en:'From raw events to trusted reports'})}</h2>
        <p class="track-hero-lede">${Lpair({ua:'Збери конвеєр блоками або SQL. Переглянь кожну зміну в таблиці й знайди дублікати до того, як вони потраплять у звіт.', en:'Build a pipeline with blocks or SQL. Inspect each step and catch duplicates before they reach the report.'})}</p>
        <div class="hero-actions">
          <a class="nav-pill hub-cta" href="${relayLink()}">${Lpair({ua:'Грати в Relay · 50 місій', en:'Play Relay · 50 missions'})} →</a>
          <button type="button" class="nav-pill" data-scroll-program>${Lpair({ua:'Програма', en:'Curriculum'})}</button>
          <a class="nav-pill" href="#/interview">${t('btnInterviewHub')}</a>
          <button type="button" class="ghost" id="btn-share">${t('btnShare')}</button>
        </div>
      </div>
      <div class="hero-status">
        <div class="hero-visual">${mageSvg(rank.tier)}</div>
        <div class="hero-meta">
          <p class="hero-eyebrow">${t('heroEyebrow')}</p>
          <h3 class="hero-rank">${rank.title}</h3>
          <div class="hero-total"><strong>${totalPct}%</strong><span>${Lpair({ ua: 'маршруту досліджено', en: 'of route explored' })}</span></div>
          <div class="skill-orb-row">${orbs}</div>
        </div>
      </div>
    </aside>`;
}

function renderCareerPicker() {
  const tiers = careerTier();
  const cur = currentCareer();
  return `
    <section class="pl-card career-card">
      <h2>${t('careerTitle')}</h2>
      <p style="color:var(--muted)">${t('careerLede')}</p>
      <div class="career-tier-row" role="listbox" aria-label="${t('careerTitle')}">
        ${tiers.map((c) => `
          <button type="button" class="career-tier-btn ${c.id === cur.id ? 'active' : ''}" data-career="${c.id}" title="${careerBlurb(c)}">
            <span class="career-tier-label">${c.label || c.deLabel}</span>
          </button>`).join('')}
      </div>
      <p class="career-blurb" id="career-blurb">${careerBlurb(cur)}</p>
    </section>`;
}

function renderStaircase() {
  const layers = (window.LabLadder && LabLadder.DE_SKILL_LAYERS) || [];
  const career = currentCareer();
  const steps = layers.slice().reverse().map((layer) => {
    const prog = layerProgress(layer);
    const rec = LabLadder.isLayerRecommended(layer.n, career);
    const accent = LabLadder.isLayerAccent(layer.n, career);
    const cls = [
      'stair-step',
      rec ? 'recommended' : '',
      accent ? 'accent' : '',
      prog.pct >= 100 ? 'complete' : prog.pct > 0 ? 'started' : '',
    ].filter(Boolean).join(' ');
    return `
      <div class="${cls}" data-layer="${layer.id}" style="--step:${layer.n}">
        <button type="button" class="stair-platform" data-expand="${layer.id}" aria-expanded="false">
          <span class="stair-icon">${layer.icon}</span>
          <span class="stair-meta">
            <strong>${layer.n}. ${layerTitle(layer)}</strong>
            <span class="stair-pct">${prog.pct}% · ${prog.blocksTouched}/${prog.total}</span>
          </span>
          ${rec ? `<span class="stair-badge">${t('recommended')}</span>` : ''}
        </button>
        <div class="stair-missions" id="missions-${layer.id}" hidden>
          <p class="stair-mode">${t('layerMode', layer.mode)}</p>
          <div class="stair-mission-grid">
            ${(layer.blocks || []).map((id) => {
              const done = countDone(loadProgress()[id] || {});
              return `
                <button type="button" class="pl-block-btn" data-block="${id}">
                  <span class="pl-track-label">${layer.skill || ''}</span>
                  <strong>${blockTitle(id)}</strong><br>
                  <span style="color:var(--muted);font-size:13px">${t('progress', done)}</span>
                </button>`;
            }).join('')}
          </div>
        </div>
      </div>`;
  }).join('');

  return `
    <section class="pl-card stair-card">
      <div class="stair-header">
        <div>
          <h2>${t('stairTitle')}</h2>
          <p style="color:var(--muted)">${t('stairLede')}</p>
        </div>
        <div class="stair-trophy" aria-hidden="true">🏆</div>
      </div>
      <div class="stair-layout">
        <div class="stair-mage-dock">${mageSvg(mageRank().tier)}</div>
        <div class="stair-column">
          ${steps}
          <div class="stair-base">${t('stairBase')}</div>
        </div>
      </div>
    </section>`;
}

function wireHero(root) {
  root.querySelector('#btn-share')?.addEventListener('click', () => {
    location.hash = '#/share';
  });
}

function renderAiMapStub() {
  const layers = (window.LabLadder && LabLadder.AI_SKILL_LAYERS) || [];
  if (!layers.length) return '';
  const steps = layers.map((layer) => {
    const live = !!layer.href;
    const cls = live ? 'ai-map-step live' : 'ai-map-step soon';
    const inner = live
      ? `<a href="${PrepLevelsEngine.escapeHtml(layer.href)}" target="_blank" rel="noopener"><strong>${layer.n}. ${PrepLevelsEngine.escapeHtml(layer.title)}</strong></a>`
      : `<strong>${layer.n}. ${PrepLevelsEngine.escapeHtml(layer.title)}</strong>`;
    const note = layer.note
      ? `<span class="ai-map-note">${PrepLevelsEngine.escapeHtml(layer.note === 'soon' ? t('soon') : layer.note)}</span>`
      : '';
    return `<li class="${cls}">${inner}${note}</li>`;
  }).join('');
  return `
    <section class="pl-card ai-map-card">
      <div class="ai-map-header">
        <div>
          <p class="hub-eyebrow">${t('aiMapEyebrow')}</p>
          <h2>${t('aiMapTitle')}</h2>
          <p style="color:var(--muted)">${t('aiMapLede')}</p>
        </div>
        <span class="ai-map-badge" aria-hidden="true">T1</span>
      </div>
      <ol class="ai-map-steps">${steps}</ol>
    </section>`;
}

function Lpair(obj) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  const lang = (window.DeLabI18n && DeLabI18n.getLang && DeLabI18n.getLang()) || 'ua';
  return obj[lang] || obj.ua || obj.en || '';
}

function stageProgress(blockIds) {
  let doneLevels = 0;
  let totalLevels = 0;
  const allProg = loadProgress();
  blockIds.forEach((id) => {
    const p = allProg[id] || {};
    const n = countDone(p);
    doneLevels += n;
    // Approximate: if never opened, still count 0; total unknown without load — use done as signal
    totalLevels += Math.max(n, Object.keys(p).length || 0);
  });
  const finishedBlocks = blockIds.filter((id) => countDone(allProg[id] || {}) > 0).length;
  return { doneLevels, finishedBlocks, totalBlocks: blockIds.length };
}

function renderCourseProgram() {
  const progress = COURSE_PROGRAM.map((stage) => stageProgress(stage.blocks));
  const firstOpen = progress.findIndex(({ finishedBlocks, totalBlocks }) => finishedBlocks < totalBlocks);
  const activeIndex = firstOpen === -1 ? COURSE_PROGRAM.length - 1 : firstOpen;
  const rail = COURSE_PROGRAM.map((stage, i) => `
    <button type="button" class="pl-journey-stop ${i === activeIndex ? 'active' : ''}" data-stage-tab="${i}" aria-selected="${i === activeIndex}">
      <span>${String(i + 1).padStart(2, '0')}</span>
      <strong>${PrepLevelsEngine.escapeHtml(Lpair(stage.title))}</strong>
    </button>`).join('');
  const stages = COURSE_PROGRAM.map((stage, i) => {
    const { finishedBlocks, totalBlocks, doneLevels } = stageProgress(stage.blocks);
    const pct = totalBlocks ? Math.round((finishedBlocks / totalBlocks) * 100) : 0;
    const mods = stage.blocks.map((id) => {
      const done = countDone(loadProgress()[id] || {});
      return `
        <button type="button" class="pl-prog-mod" data-block="${id}">
          <strong>${blockTitle(id)}</strong>
          <span>${t('progress', done)}</span>
        </button>`;
    }).join('');
    const arena = stage.arena
      ? `<a class="pl-prog-arena" href="#/interview">${t('btnInterviewHub')}</a>`
      : '';
    return `
      <li class="pl-prog-stage ${i === activeIndex ? 'active' : ''}" id="stage-${i + 1}" data-stage-panel="${i}" ${i === activeIndex ? '' : 'hidden'}>
        <div class="pl-prog-stage-head">
          <span class="pl-prog-num">${String(i + 1).padStart(2, '0')}</span>
          <div>
            <p class="pl-prog-code">${stage.code}</p>
            <h3>${PrepLevelsEngine.escapeHtml(Lpair(stage.title))}</h3>
            <p class="pl-prog-summary">${PrepLevelsEngine.escapeHtml(Lpair(stage.summary))}</p>
          </div>
        </div>
        <div class="pl-prog-progress" aria-label="${pct}%">
          <span style="width:${pct}%"></span>
        </div>
        <p class="pl-prog-meta">${t('progStageMeta', finishedBlocks, totalBlocks, doneLevels)}</p>
        <div class="pl-prog-contract">
          <div><span>${Lpair(PROGRAM_COPY.artifact)}</span><strong>${PrepLevelsEngine.escapeHtml(Lpair(stage.artifact))}</strong></div>
          <div><span>${Lpair(PROGRAM_COPY.gate)}</span><strong>${PrepLevelsEngine.escapeHtml(Lpair(stage.gate))}</strong></div>
        </div>
        <div class="pl-prog-mods">
          <a class="pl-prog-mod relay-mod" href="${relayLink(RELAY_LEVELS[i])}">
            <strong>Relay · ${Lpair({ua:'Місія', en:'Mission'})} ${RELAY_LEVELS[i]} →</strong>
            <span>EN / UA / FR</span>
          </a>
          ${mods}${arena}
        </div>
      </li>`;
  }).join('');
  return `
    <section class="pl-card pl-program-card">
      <div class="pl-program-intro">
        <div>
          <p class="hub-eyebrow">${Lpair(PROGRAM_COPY.eyebrow)}</p>
          <h2>${Lpair(PROGRAM_COPY.title)}</h2>
          <p>${Lpair(PROGRAM_COPY.lede)}</p>
        </div>
        <a class="pl-program-doc" href="${DE_PROGRAM_MD}" target="_blank" rel="noopener">PROGRAM.md ↗</a>
      </div>
      <nav class="pl-journey-rail" aria-label="${Lpair(PROGRAM_COPY.eyebrow)}">${rail}</nav>
      <ol class="pl-program-list">${stages}</ol>
    </section>`;
}

function stageForBlock(blockId) {
  return COURSE_PROGRAM.find((stage) => stage.blocks.includes(blockId));
}

function renderBlockContract(blockId) {
  const stage = stageForBlock(blockId);
  if (!stage) return '';
  return `
    <aside class="pl-block-contract">
      <div>
        <span>${stage.code} · ${PrepLevelsEngine.escapeHtml(Lpair(stage.title))}</span>
        <strong>${PrepLevelsEngine.escapeHtml(Lpair(stage.summary))}</strong>
      </div>
      <div>
        <span>${Lpair(PROGRAM_COPY.artifact)}</span>
        <strong>${PrepLevelsEngine.escapeHtml(Lpair(stage.artifact))}</strong>
      </div>
      <div>
        <span>${Lpair(PROGRAM_COPY.gate)}</span>
        <strong>${PrepLevelsEngine.escapeHtml(Lpair(stage.gate))}</strong>
      </div>
      <a href="${DE_QUEST_MD}" target="_blank" rel="noopener">${Lpair({ ua: 'Повний lab sprint ↗', en: 'Full lab sprint ↗' })}</a>
      <a href="${relayLink(RELAY_LEVELS[COURSE_PROGRAM.indexOf(stage)])}">Relay →</a>
    </aside>`;
}

function renderLearningProtocol() {
  return `
    <section class="pl-card pl-protocol-card">
      <p class="hub-eyebrow">${Lpair({ ua: 'ПРОТОКОЛ ЛАБОРАТОРІЇ', en: 'LAB PROTOCOL' })}</p>
      <h2>${Lpair({ ua: 'Як проходити кожен етап', en: 'How to work through every stage' })}</h2>
      <div class="pl-protocol-grid">
        ${LEARNING_PROTOCOL.map((step) => `
          <article>
            <span>${step.n}</span>
            <h3>${PrepLevelsEngine.escapeHtml(Lpair(step.title))}</h3>
            <p>${PrepLevelsEngine.escapeHtml(Lpair(step.text))}</p>
          </article>`).join('')}
      </div>
    </section>`;
}

function renderProgramCta() {
  return `
    <section class="pl-card pl-program-cta">
      <a class="nav-pill hub-cta" href="#/interview">${t('btnInterviewHub')}</a>
      <a class="ghost" href="${DE_QUEST_MD}" target="_blank" rel="noopener">${t('navDeMd')}</a>
    </section>`;
}

function renderBeginnerPath() {
  const items = BEGINNER_PATH.map((step, i) => {
    const prog = loadProgress()[step.id] || {};
    const done = countDone(prog);
    return `
      <li>
        <button type="button" class="pl-path-link" data-block="${step.id}">
          <span class="pl-path-num">${i + 1}</span>
          <span>
            <span class="pl-path-label">${blockTitle(step.id)}</span>
            <span class="pl-path-meta">${t(step.metaKey)} · ${t('progress', done)}</span>
          </span>
        </button>
      </li>`;
  }).join('');
  return `
    <section class="pl-card pl-path-card">
      <h2>${t('pathTitle')}</h2>
      <p style="color:var(--muted)">${t('pathLede')}</p>
      <ol class="pl-path-list">${items}</ol>
    </section>`;
}

function renderContinueOutside() {
  const items = CONTINUE_OUTSIDE.map((r) => `
    <li>
      <a class="pl-continue-link" href="${r.href}" target="_blank" rel="noopener">
        <span class="pl-continue-kind">${t(r.kindKey)}</span>
        <span>
          <span class="pl-continue-title">${PrepLevelsEngine.escapeHtml(Lpair(r.title))}</span>
          <span class="pl-continue-blurb">${PrepLevelsEngine.escapeHtml(Lpair(r.blurb))}</span>
        </span>
      </a>
    </li>`).join('');
  return `
    <section class="pl-card pl-path-card">
      <h2>${t('continueTitle')}</h2>
      <p style="color:var(--muted)">${t('continueLede')}</p>
      <ul class="pl-continue-list">${items}</ul>
    </section>`;
}

function renderKosatiksNetwork() {
  const links = [
    ['K Mentorship Hub', MENTORSHIP],
    ['K RnD Lab', RND_LAB],
    ['K Venture Studio', VENTURE_STUDIO],
    ['KOSATIKS Group', KOSATIKS_GROUP],
    ['K Mentorship · GitHub', 'https://github.com/K-Mentorship-Hub'],
    ['K RnD · GitHub', 'https://github.com/K-RnD-Lab'],
    ['K Venture Studio · GitHub', 'https://github.com/K-Venture-Studio-Hub'],
    ['Oksana · LinkedIn', LINKEDIN_PROFILE],
    ['@is_zazera · Instagram', INSTAGRAM_PROFILE],
  ];
  return `
    <section class="pl-card pl-network-card">
      <p class="hub-eyebrow">KOSATIKS NETWORK</p>
      <h2>${Lpair({ ua: 'Інші простори екосистеми', en: 'More spaces in the ecosystem' })}</h2>
      <div class="pl-network-links">
        ${links.map(([label, href]) => `<a href="${href}" target="_blank" rel="noopener">${label} <span>↗</span></a>`).join('')}
      </div>
    </section>`;
}

function renderHome(root) {
  const homeBody = Lpair({
    ua: `DE Lab — практичний трек даних у мережі <a href="${MENTORSHIP}" target="_blank" rel="noopener">K Mentorship Hub</a>. Повний опис лабораторних спринтів: <a href="${DE_QUEST_MD}" target="_blank" rel="noopener">CHALLENGES.md</a>.`,
    en: `DE Lab is a hands-on data track in the <a href="${MENTORSHIP}" target="_blank" rel="noopener">K Mentorship Hub</a> network. The full lab-sprint specification is in <a href="${DE_QUEST_MD}" target="_blank" rel="noopener">CHALLENGES.md</a>.`,
  });
  root.innerHTML = `
    ${renderHeroCabin()}
    ${renderCourseProgram()}
    ${renderLearningProtocol()}
    ${renderProgramCta()}
    <details class="pl-more-paths">
      <summary>${Lpair(PROGRAM_COPY.archive)}</summary>
      ${renderContinueOutside()}
      ${renderKosatiksNetwork()}
      <section class="pl-card">
        <h2>${t('homeTitle')}</h2>
        <p style="color:var(--muted)">${homeBody}</p>
      </section>
    </details>`;

  wireHero(root);
  root.querySelectorAll('[data-career]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (window.LabLadder) LabLadder.saveCareerTier(btn.dataset.career);
      render();
    });
  });
  root.querySelectorAll('[data-stage-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const index = tab.dataset.stageTab;
      root.querySelectorAll('[data-stage-tab]').forEach((item) => {
        const active = item.dataset.stageTab === index;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', String(active));
      });
      root.querySelectorAll('[data-stage-panel]').forEach((panel) => {
        const active = panel.dataset.stagePanel === index;
        panel.toggleAttribute('hidden', !active);
        panel.classList.toggle('active', active);
      });
    });
  });
  root.querySelector('[data-scroll-program]')?.addEventListener('click', () => {
    root.querySelector('.pl-program-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  root.querySelectorAll('[data-expand]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.expand;
      const panel = root.querySelector(`#missions-${id}`);
      if (!panel) return;
      const open = panel.hasAttribute('hidden');
      panel.toggleAttribute('hidden', !open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  // Auto-open first recommended unfinished layer
  const career = currentCareer();
  const layers = (window.LabLadder && LabLadder.DE_SKILL_LAYERS) || [];
  const firstRec = layers.find((l) => LabLadder.isLayerRecommended(l.n, career) && layerProgress(l).pct < 100)
    || layers.find((l) => LabLadder.isLayerRecommended(l.n, career))
    || layers[0];
  if (firstRec) {
    const panel = root.querySelector(`#missions-${firstRec.id}`);
    const btn = root.querySelector(`[data-expand="${firstRec.id}"]`);
    if (panel && btn) {
      panel.removeAttribute('hidden');
      btn.setAttribute('aria-expanded', 'true');
    }
  }
  root.querySelectorAll('[data-block]').forEach((btn) => {
    btn.addEventListener('click', () => { location.hash = `#/block/${btn.dataset.block}`; });
  });
}

async function renderBlock(root, blockId, levelId) {
  let block;
  try {
    block = await loadBlock(blockId);
  } catch {
    root.innerHTML = `<p class="pl-card">${t('blockBroken')}</p>`;
    return;
  }
  const prog = loadProgress()[blockId] || {};
  const currentId = levelId || block.levels[0]?.id;
  const meta = allBlocks().find((b) => b.id === blockId);
  const displayTitle = blockTitle(blockId) !== blockId ? blockTitle(blockId) : block.title;

  root.innerHTML = `
    <div class="hero-mini" id="hero-mini">
      ${mageSvg(mageRank().tier)}
      <div class="skill-orb-row compact">${SKILLS.map((s) => {
        const sc = skillScores()[s.id];
        const on = sc.done > 0;
        return `<span class="skill-orb ${on ? 'on' : ''}" style="--orb:${s.color}" title="${s.label}"></span>`;
      }).join('')}</div>
    </div>
    <section class="pl-card">
      <button type="button" class="ghost" id="pl-back">${t('backCabin')}</button>
      <h2>${PrepLevelsEngine.escapeHtml(displayTitle)}</h2>
      <p style="color:var(--muted)">${PrepLevelsEngine.escapeHtml(block.subtitle || '')}
        ${meta?.skill ? ` · ${t('orb')}: <strong>${meta.skill}</strong>` : ''}</p>
      ${renderBlockContract(blockId)}
      <p class="pl-progress-line" id="pl-prog">${t('saved', countDone(prog), block.levels.length)}</p>
      <div class="pl-level-tabs" id="pl-tabs"></div>
      <div id="pl-level-body"></div>
    </section>`;

  root.querySelector('#pl-back').addEventListener('click', () => { location.hash = '#/'; });
  root.querySelector('#hero-mini')?.addEventListener('click', () => { location.hash = '#/'; });

  const tabs = root.querySelector('#pl-tabs');
  const body = root.querySelector('#pl-level-body');
  const progLine = root.querySelector('#pl-prog');

  function paintTabs(allProg) {
    const p = allProg[blockId] || {};
    tabs.querySelectorAll('.pl-level-tab').forEach((tab) => {
      tab.classList.toggle('done', !!p[tab.dataset.lid]);
    });
    progLine.textContent = t('saved', countDone(p), block.levels.length);
    const mini = root.querySelector('#hero-mini .skill-orb-row');
    if (mini) {
      mini.innerHTML = SKILLS.map((s) => {
        const sc = skillScores()[s.id];
        const on = sc.done > 0;
        return `<span class="skill-orb ${on ? 'on' : ''}" style="--orb:${s.color}" title="${s.label}"></span>`;
      }).join('');
    }
  }

  block.levels.forEach((level) => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.dataset.lid = level.id;
    tab.className = `pl-level-tab ${level.id === currentId ? 'active' : ''} ${prog[level.id] ? 'done' : ''}`;
    tab.textContent = labelCap(level.tag || level.id);
    tab.title = level.title;
    tab.addEventListener('click', () => { location.hash = `#/block/${blockId}/${level.id}`; });
    tabs.appendChild(tab);
  });

  const level = block.levels.find((l) => l.id === currentId) || block.levels[0];
  body.innerHTML = '';
  PrepLevelsEngine.renderLevel(body, level, (lid, snapshot) => {
    const all = loadProgress();
    all[blockId] = {
      ...(all[blockId] || {}),
      [lid]: { done: true, at: Date.now(), snapshot: snapshot || null },
    };
    saveProgress(all);
    paintTabs(all);
  }, prog[level.id]);
}

function paintShareCard(canvas, rank, scores) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const grd = ctx.createLinearGradient(0, 0, W, H);
  grd.addColorStop(0, '#0f1419');
  grd.addColorStop(0.55, '#1a2332');
  grd.addColorStop(1, '#152018');
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, W, H);

  // soft divider
  ctx.fillStyle = 'rgba(45,58,79,.45)';
  ctx.fillRect(W * 0.58, 24, 1, H - 48);

  ctx.fillStyle = '#e8a84b';
  ctx.font = 'bold 26px Segoe UI, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(t('claimTitle'), 40, 52);
  ctx.fillStyle = '#e8eef5';
  ctx.font = 'bold 34px Segoe UI, sans-serif';
  ctx.fillText(rank.title, 40, 100);
  ctx.fillStyle = '#8b9cb3';
  ctx.font = '15px Segoe UI, sans-serif';
  ctx.fillText(t('skillsLit'), 40, 138);

  let y = 172;
  SKILLS.forEach((s) => {
    const sc = scores[s.id];
    ctx.fillStyle = sc.done > 0 ? s.color : '#2d3a4f';
    ctx.beginPath();
    ctx.arc(54, y - 5, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8eef5';
    ctx.font = '17px Segoe UI, sans-serif';
    ctx.fillText(`${s.label}  ${sc.done}/${sc.total}`, 76, y);
    y += 34;
  });

  ctx.fillStyle = '#8b9cb3';
  ctx.font = '13px Segoe UI, sans-serif';
  ctx.fillText('de-lab-interview-gym.web.app', 40, H - 28);

  // Hero on the right
  drawMageOnCanvas(ctx, W - 250, 48, 1.05, rank.tier);
}

function renderShare(root) {
  const rank = mageRank();
  const scores = skillScores();
  const caption = shareCaption(rank, scores);
  root.innerHTML = `
    ${renderHeroCabin()}
    <section class="pl-card">
      <button type="button" class="ghost" id="pl-back">${t('backCabin')}</button>
      <h2>${t('shareTitle')}</h2>
      <p style="color:var(--muted)">${t('shareLede')}</p>
      <canvas id="share-canvas" width="720" height="420"></canvas>
      <label class="share-caption-label" for="share-caption">${t('shareCaptionLabel')}</label>
      <textarea id="share-caption" class="share-caption" rows="5"></textarea>
      <div class="hero-actions share-bar" style="margin-top:12px">
        <button type="button" id="btn-dl">${t('btnDl')}</button>
        <button type="button" class="share-li" id="btn-li">${t('btnLi')}</button>
        <button type="button" class="share-ig" id="btn-ig">${t('btnIg')}</button>
        <button type="button" class="ghost" id="btn-copy">${t('btnCopy')}</button>
        <button type="button" class="ghost" id="btn-native" hidden>${t('btnNative')}</button>
      </div>
      <p class="share-hint" id="share-hint" style="color:var(--muted);font-size:13px;margin:10px 0 0"></p>
    </section>`;
  wireHero(root);
  root.querySelector('#pl-back').addEventListener('click', () => { location.hash = '#/'; });

  const canvas = root.querySelector('#share-canvas');
  paintShareCard(canvas, rank, scores);
  const ta = root.querySelector('#share-caption');
  ta.value = caption;
  const hint = root.querySelector('#share-hint');
  const getCaption = () => ta.value.trim();
  const setHint = (msg) => { hint.textContent = msg; };

  root.querySelector('#btn-dl').addEventListener('click', () => {
    downloadCanvasPng(canvas, `de-mage-${rank.tier}.png`);
    setHint(t('hintDl'));
  });

  root.querySelector('#btn-copy').addEventListener('click', async () => {
    const ok = await copyText(getCaption());
    setHint(ok ? t('hintCopyOk') : t('hintCopyFail'));
  });

  root.querySelector('#btn-li').addEventListener('click', async () => {
    await copyText(getCaption());
    window.open(LINKEDIN_PROFILE, '_blank', 'noopener,noreferrer');
    setHint(t('hintLi'));
  });

  root.querySelector('#btn-ig').addEventListener('click', async () => {
    await copyText(getCaption());
    downloadCanvasPng(canvas, `de-mage-${rank.tier}.png`);
    window.open(INSTAGRAM_PROFILE, '_blank', 'noopener,noreferrer');
    setHint(t('hintIg'));
  });

  const nativeBtn = root.querySelector('#btn-native');
  if (navigator.share) {
    nativeBtn.hidden = false;
    nativeBtn.addEventListener('click', async () => {
      try {
        const blob = await (await fetch(canvas.toDataURL('image/png'))).blob();
        const file = new File([blob], `de-mage-${rank.tier}.png`, { type: 'image/png' });
        const data = { title: `DE Lab · ${rank.title}`, text: getCaption(), url: GYM_URL };
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ ...data, files: [file] });
        } else {
          await navigator.share(data);
        }
        setHint(t('hintShareOk'));
      } catch (e) {
        if (e && e.name === 'AbortError') setHint(t('hintShareAbort'));
        else setHint(t('hintShareFail'));
      }
    });
  }
}

async function render() {
  paintChrome();
  const root = document.getElementById('app');
  const route = parseRoute();
  if (route.view === 'home') renderHome(root);
  else if (route.view === 'share') renderShare(root);
  else if (route.view === 'interview' && window.InterviewHub) {
    await InterviewHub.render(root, route);
  } else await renderBlock(root, route.blockId, route.levelId);
}

window.loadProgress = loadProgress;

window.addEventListener('hashchange', render);
window.addEventListener('site:langchange', () => {
  if (window.InterviewHub) InterviewHub.clearCache();
  render();
});
render();
