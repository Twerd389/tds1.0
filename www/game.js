const COLS = 14;
const ROWS = 22;
const INTERMISSION = 6;
const META_KEY = 'td_meta_v2';
const SAVE_KEY = 'td_run_v2';
const CHEST_COST = 3;

const MAPS = {
  snake: [
    { c: 1, r: 0 }, { c: 1, r: 3 }, { c: 12, r: 3 }, { c: 12, r: 7 },
    { c: 1, r: 7 }, { c: 1, r: 11 }, { c: 12, r: 11 }, { c: 12, r: 15 },
    { c: 1, r: 15 }, { c: 1, r: 19 }, { c: 11, r: 19 }, { c: 11, r: 21 },
  ],
  loop: [
    { c: 6, r: 0 }, { c: 6, r: 2 }, { c: 1, r: 2 }, { c: 1, r: 19 },
    { c: 12, r: 19 }, { c: 12, r: 4 }, { c: 4, r: 4 }, { c: 4, r: 16 },
    { c: 9, r: 16 }, { c: 9, r: 7 }, { c: 6, r: 7 }, { c: 6, r: 13 },
    { c: 7, r: 13 }, { c: 7, r: 21 },
  ],
  zigzag: [
    { c: 0, r: 1 }, { c: 11, r: 1 }, { c: 11, r: 5 }, { c: 2, r: 5 },
    { c: 2, r: 9 }, { c: 12, r: 9 }, { c: 12, r: 13 }, { c: 1, r: 13 },
    { c: 1, r: 17 }, { c: 11, r: 17 }, { c: 11, r: 20 }, { c: 4, r: 20 },
    { c: 4, r: 21 },
  ],
};

const MAP_THEMES = {
  snake: {
    grassA: '#0d221c',
    grassB: '#112a22',
    speck: 'rgba(74, 222, 128, 0.09)',
    roadA: '#2c384e',
    roadB: '#324058',
  },
  loop: {
    grassA: '#161b2e',
    grassB: '#1b2238',
    speck: 'rgba(129, 140, 248, 0.10)',
    roadA: '#334155',
    roadB: '#3b4b61',
  },
  zigzag: {
    grassA: '#291d14',
    grassB: '#332418',
    speck: 'rgba(251, 191, 36, 0.09)',
    roadA: '#4a3d33',
    roadB: '#54463b',
  },
};

const ICONS = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2"><path d="M4 20 20 4M14 4h6v6"/></svg>',
  frost: '<svg viewBox="0 0 24 24" fill="none" stroke="#a78bfa" stroke-width="2"><path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19"/></svg>',
  cannon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fb923c" stroke-width="2"><circle cx="9" cy="14" r="5"/><path d="M13 10 21 6"/></svg>',
  tesla: '<svg viewBox="0 0 24 24" fill="none" stroke="#2dd4bf" stroke-width="2"><path d="M13 2 4 14h7l-1 8 10-12h-7z"/></svg>',
  drummer: '<svg viewBox="0 0 24 24" fill="none" stroke="#fde047" stroke-width="2"><ellipse cx="12" cy="9" rx="7" ry="4"/><path d="M5 9v6c0 2.2 3.1 4 7 4s7-1.8 7-4V9"/></svg>',
  sniper: '<svg viewBox="0 0 24 24" fill="none" stroke="#f472b6" stroke-width="2"><circle cx="12" cy="12" r="7"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>',
  mortar: '<svg viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2"><path d="M5 19h14M7 19l8-11 4 3-8 8"/></svg>',
  dragon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fef08a" stroke-width="2"><path d="M12 3 4 11l4 2-2 8 6-4 6 4-2-8 4-2z"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2"><path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z"/></svg>',
};

const TOWERS = {
  arrow: {
    name: 'Стрела', dmgType: 'physical', cost: 50, damage: 22, range: 3.1, fireRate: 1.6,
    splash: 0, slow: 0, chain: 0, aura: false, unlock: 'free', color: '#38bdf8',
    desc: 'Физ. урон. Быстрая одиночная стрельба по линии.',
    evos: [
      { id: 'rapid', label: 'Шквал (+45% скор.)', apply: (t) => { t.fireRate *= 1.45; } },
      { id: 'heavy', label: 'Болты (+55% урон)', apply: (t) => { t.damage *= 1.55; } },
      { id: 'watch', label: 'Дозор (+35% дальн.)', apply: (t) => { t.range *= 1.35; } },
    ],
  },
  frost: {
    name: 'Лёд', dmgType: 'magical', cost: 75, damage: 15, range: 2.8, fireRate: 1.05,
    splash: 1.45, slow: 0.42, chain: 0, aura: false, unlock: 'free', color: '#a78bfa',
    desc: 'Маг. урон со сплэшем и замедлением задетых крипов.',
    evos: [
      { id: 'deep', label: 'Мерзлота (62% замедл.)', apply: (t) => { t.slow = 0.62; } },
      { id: 'nova', label: 'Вьюга (+45% радиус)', apply: (t) => { t.splash *= 1.45; } },
      { id: 'shard', label: 'Осколки (+50% урон)', apply: (t) => { t.damage *= 1.5; } },
    ],
  },
  cannon: {
    name: 'Пушка', dmgType: 'physical', cost: 100, damage: 46, range: 2.9, fireRate: 0.68,
    splash: 1.55, slow: 0, chain: 0, aura: false, unlock: 'free', color: '#fb923c',
    desc: 'Физ. урон по области. Хороша против пачек и големов.',
    evos: [
      { id: 'core', label: 'Чугун (+60% урон)', apply: (t) => { t.damage *= 1.6; } },
      { id: 'shrap', label: 'Шрапнель (+40% сплэш)', apply: (t) => { t.splash *= 1.4; } },
      { id: 'breech', label: 'Затвор (+38% скор.)', apply: (t) => { t.fireRate *= 1.38; } },
    ],
  },
  tesla: {
    name: 'Молния', dmgType: 'magical', cost: 120, damage: 28, range: 3.0, fireRate: 0.92,
    splash: 0, slow: 0, chain: 3, aura: false, unlock: 'free', color: '#2dd4bf',
    desc: 'Маг. урон цепной дугой сразу по нескольким целям.',
    evos: [
      { id: 'arc', label: 'Цепь (+3 цели)', apply: (t) => { t.chain += 3; } },
      { id: 'volt', label: 'Разряд (+55% урон)', apply: (t) => { t.damage *= 1.55; } },
      { id: 'coil', label: 'Катушка (+32% дальн.)', apply: (t) => { t.range *= 1.32; } },
    ],
  },
  drummer: {
    name: 'Барабанщик', dmgType: 'support', cost: 135, damage: 0, range: 3.2, fireRate: 0,
    splash: 0, slow: 0, chain: 0, aura: true, unlock: 'free', color: '#fde047',
    desc: 'Аура: ускоряет атаку и даёт пробивание брони соседям.',
    evos: [
      { id: 'tempo', label: 'Марш (+22% темп ауры)', apply: (t) => { t.auraSpeedBonus += 0.22; } },
      { id: 'pierce', label: 'Пролом (+10 пробив.)', apply: (t) => { t.auraArmorPen += 10; } },
      { id: 'echo', label: 'Эхо (+35% радиус)', apply: (t) => { t.range *= 1.35; } },
    ],
  },
  sniper: {
    name: 'Снайпер', dmgType: 'physical', cost: 150, damage: 105, range: 5.4, fireRate: 0.54,
    splash: 0, slow: 0, chain: 0, aura: false, unlock: 'sp', color: '#f472b6',
    desc: 'Физ. урон (5 очков). Огромная дальность против Рошана.',
    evos: [
      { id: 'semi', label: 'Полуавто (+48% скор.)', apply: (t) => { t.fireRate *= 1.48; } },
      { id: 'cal', label: 'Калибр (+65% урон)', apply: (t) => { t.damage *= 1.65; } },
      { id: 'opt', label: 'Оптика (+30% дальн.)', apply: (t) => { t.range *= 1.3; } },
    ],
  },
  mortar: {
    name: 'Мортира', dmgType: 'physical', cost: 180, damage: 84, range: 4.6, fireRate: 0.44,
    splash: 2.25, slow: 0, chain: 0, aura: false, unlock: 'sp', color: '#f59e0b',
    desc: 'Физ. урон (5 очков). Широкий осадный взрыв.',
    evos: [
      { id: 'carpet', label: 'Ковёр (+38% радиус)', apply: (t) => { t.splash *= 1.38; } },
      { id: 'siege', label: 'Осада (+62% урон)', apply: (t) => { t.damage *= 1.62; } },
      { id: 'battery', label: 'Батарея (+36% скор.)', apply: (t) => { t.fireRate *= 1.36; } },
    ],
  },
  dragon: {
    name: 'Дракон', dmgType: 'pure', cost: 220, damage: 63, range: 5.1, fireRate: 0.95,
    splash: 0, slow: 0, chain: 0, aura: false, unlock: 'chest', color: '#fef08a',
    desc: 'Чистый урон (игнорирует броню и маг-резист). 0.5% из сундука.',
    evos: [
      { id: 'breath', label: 'Жар (+55% урон)', apply: (t) => { t.damage *= 1.55; } },
      { id: 'wings', label: 'Небо (+30% дальн.)', apply: (t) => { t.range *= 1.3; } },
      { id: 'fury', label: 'Ярость (+40% скор.)', apply: (t) => { t.fireRate *= 1.4; } },
    ],
  },
};

const TALENTS = [
  { id: 'xp', label: 'Опыт +1%' },
  { id: 'gold', label: 'Золото +1%' },
  { id: 'income', label: 'Доход +0.4/с' },
  { id: 'armorPen', label: 'Проб. брони +1' },
  { id: 'magicPen', label: 'Проб. магии +1%' },
  { id: 'critChance', label: 'Шанс крита +1%' },
  { id: 'critDmg', label: 'Урон крита +5%' },
  { id: 'shardSave', label: 'Эконом. осколков +2%' },
  { id: 'frostFragile', label: 'Мороз. хрупкость +3%' },
  { id: 'throneRegen', label: 'Стойкость Трона' },
];

const ABILITIES = [
  { id: 'frostZone', label: 'Заморозка (обл.)', cost: 1, targeted: true },
  { id: 'fireball', label: 'Огненный шар', cost: 2, targeted: true },
  { id: 'wind', label: 'Порыв ветра (0 урон)', cost: 2, targeted: false },
];

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const stage = document.querySelector('.stage');

let tile = 22;
const bgCanvas = document.createElement('canvas');
let audioCtx = null;
let muted = localStorage.getItem('td_muted') === '1';
let chestBusy = false;

function loadMeta() {
  const def = {
    heroLevel: 1,
    xp: 0,
    nextXp: 80,
    skillPoints: 0,
    twerdCoins: 5,
    unlocked: ['arrow', 'frost', 'cannon', 'tesla', 'drummer'],
    talents: Object.fromEntries(TALENTS.map((t) => [t.id, 0])),
  };
  try {
    const parsed = JSON.parse(localStorage.getItem(META_KEY) || 'null');
    if (!parsed) return def;
    return {
      ...def,
      ...parsed,
      unlocked: Array.from(new Set([...def.unlocked, ...(parsed.unlocked || new Array())])),
      talents: { ...def.talents, ...(parsed.talents || {}) },
    };
  } catch {
    return def;
  }
}

const meta = loadMeta();
function saveMeta() {
  localStorage.setItem(META_KEY, JSON.stringify(meta));
}

function makeFreshRun(mapId = 'snake') {
  return {
    mapId: MAPS[mapId] ? mapId : 'snake',
    gold: 240,
    shards: 2,
    throneHp: 30,
    throneMaxHp: 30,
    throneLevel: 1,
    throneXp: 0,
    throneNextXp: 100,
    wave: 0,
    waveActive: false,
    betweenTimer: 0,
    betweenXpTick: 0,
    incomeTick: 0,
    regenTick: 0,
    speed: 1,
    buildType: 'arrow',
    pendingTile: null,
    selectedTowerId: null,
    targetingAbility: null,
    nextTowerId: 1,
    towers: new Array(),
    enemies: new Array(),
    projectiles: new Array(),
    bolts: new Array(),
    effects: new Array(),
    popups: new Array(),
    runes: new Array(),
    spawnQueue: new Array(),
    spawnTimer: 0,
    gameOver: false,
  };
}

let state = makeFreshRun('snake');
let path = MAPS.snake;
let pathSet = new Set();

document.querySelectorAll('#mapButtons button').forEach((btn) => {
  btn.onclick = () => switchMap(btn.dataset.map);
});

function switchMap(mapId) {
  if (!MAPS[mapId]) return;
  state = makeFreshRun(mapId);
  rebuildPath();
  draw();
  saveRun();
  renderAllUI();
}

function playTone(freq, dur, type = 'triangle', vol = 0.03) {
