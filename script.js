/* =========================================================
   MENUPRO — SMART RESTAURANT MANAGEMENT & EDUCATION
   LocalStorage boshqaruvi, Taomlar katalogi, Savatcha,
   Buyurtmalar tarixi, QR Menu, Learning Center (8 fan x 100 test)
   ========================================================= */

const MP_STORAGE_KEY = 'menupro_platform_state_v1';

const MP_AVATARS = [
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Javohir&backgroundColor=b6e3f4',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Madinaxon&backgroundColor=c0aede',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Ulugbek&backgroundColor=d1d4f9',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Soliha&backgroundColor=ffd5dc',
  'https://api.dicebear.com/9.x/bottts/svg?seed=MenuProAI&backgroundColor=b6e3f4',
  'https://api.dicebear.com/9.x/notionists/svg?seed=ChefPro&backgroundColor=c0aede'
];

const MP_CATEGORIES = [
  'Barchasi',
  'Fast food',
  'Pizza',
  'Burger',
  'Lavash',
  'Ichimliklar',
  'Shirinliklar'
];

const MP_DISHES = [
  {
    id: 'd-1',
    name: 'Double Cheeseburger Combo',
    category: 'Burger',
    price: 46000,
    desc: 'Ikki qavat mol go‘shti kotleti, cheddar pishloq, karamelizatsiyalangan piyoz va maxsus sous.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'd-2',
    name: 'Pepperoni Artisan Pizza',
    category: 'Pizza',
    price: 78000,
    desc: 'Yupqa italyan xamirida mozzarella pishloq, achchiq pepperoni va tomat sousi.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'd-3',
    name: 'Tandir Mol Go‘shtli Lavash',
    category: 'Lavash',
    price: 38000,
    desc: 'Yumshoq lavash nonida sersuv mol go‘shti, pomidor, chips va qaymoqli sarimsoq sousi.',
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'd-4',
    name: 'Crispy Chicken & Fries Box',
    category: 'Fast food',
    price: 42000,
    desc: 'Qarsildoq tovuq bo‘laklari, oltinrang kartoshka fri va ikki xil sous to‘plami.',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'd-5',
    name: 'Citrus Mojito & Iced Matcha',
    category: 'Ichimliklar',
    price: 24000,
    desc: 'Yangi yalpiz, laym va muz bilan tayyorlangan tetiklantiruvchi salqin ichimlik.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'd-6',
    name: 'Belgian Chocolate Cake',
    category: 'Shirinliklar',
    price: 34000,
    desc: 'Mayin shokolad biskviti, ganash kremi va rezavor mevalar bezagi bilan.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80'
  }
];

const MP_SUBJECTS = [
  { id: 'math', name: 'Matematika', icon: '📐', desc: 'Algebra, arifmetika, tenglamalar va mantiqiy hisoblar' },
  { id: 'english', name: 'Ingliz tili', icon: '🇬🇧', desc: 'Grammar, Vocabulary, zamonlar va iboralar' },
  { id: 'korean', name: 'Koreys tili', icon: '🇰🇷', desc: 'Hangul, asosiy so‘zlar va TOPIK mashqlari' },
  { id: 'physics', name: 'Fizika', icon: '⚛️', desc: 'Mexanika, elektr, tezlik va energiya' },
  { id: 'chemistry', name: 'Kimyo', icon: '🧪', desc: 'Elementlar, formulalar va kimyoviy reaksiyalar' },
  { id: 'history', name: 'Tarix', icon: '🏛️', desc: 'O‘zbekiston va jahon tarixi voqealari' },
  { id: 'informatics', name: 'Informatika', icon: '💻', desc: 'Algoritmlar, dasturlash, tarmoq va axborot' },
  { id: 'native', name: 'Ona tili', icon: '📖', desc: 'Fonetika, morfologiya, sintaksis va imlo' }
];

// =========================================================
// 8 FAN UCHUN 100 TADAN = 800 TA TEST
// =========================================================
const MP_QUESTION_BANKS = {};

function make100Tests(subId) {
  const list = [];
  for (let i = 1; i <= 100; i++) {
    if (subId === 'math') {
      const a = i * 3 + 5;
      const b = i * 2 + 4;
      const ans = a + b;
      list.push({
        id: i,
        q: `${i}-test: ${a} + ${b} yig‘indisini toping.`,
        options: [`${ans}`, `${ans + 6}`, `${ans - 2}`, `${ans + 10}`],
        ans: 0,
        exp: `${a} + ${b} = ${ans}.`
      });
    } else if (subId === 'english') {
      const bank = [
        { q: `Choose the right option: We ___ dinner at MENUPRO tonight. (#${i})`, options: ['are having', 'is having', 'has', 'having'], ans: 0, exp: 'Plural subject "We" with present continuous takes "are having".' },
        { q: `Synonym of "Delicious" (#${i}):`, options: ['Tasty', 'Bitter', 'Cold', 'Empty'], ans: 0, exp: '"Delicious" means very tasty or pleasant to taste.' },
        { q: `Select the correct tense: She ___ coffee every morning. (#${i})`, options: ['drinks', 'drink', 'drinking', 'drank'], ans: 0, exp: '3rd person singular "She" in present simple takes "drinks".' }
      ];
      list.push({ id: i, ...bank[(i - 1) % bank.length] });
    } else if (subId === 'korean') {
      const bank = [
        { q: `"음식" (eumsik) so‘zining ma’nosi nima? (#${i})`, options: ['Taom / Ovqat', 'Kitob', 'Uy', 'Mashina'], ans: 0, exp: '"음식" — taom yoki ovqat.' },
        { q: `Koreys tilida "Mazali" qaysi so‘z bilan ifodalanadi? (#${i})`, options: ['맛있어요', '감사합니다', '안녕하세요', '미안해요'], ans: 0, exp: '"맛있어요" (masisseoyo) — mazali.' },
        { q: `"커피" (keopi) nimani anglatadi? (#${i})`, options: ['Kofe', 'Choy', 'Sharbat', 'Sut'], ans: 0, exp: '"커피" — kofe.' }
      ];
      list.push({ id: i, ...bank[(i - 1) % bank.length] });
    } else if (subId === 'physics') {
      const v = (i % 15) + 4;
      const t = (i % 6) + 2;
      const s = v * t;
      list.push({
        id: i,
        q: `${i}-test: Jism ${v} m/s tezlik bilan ${t} sekundda qancha yo‘l bosadi?`,
        options: [`${s} m`, `${s + v} m`, `${v + t} m`, `${Math.max(1, s - 4)} m`],
        ans: 0,
        exp: `Yo‘l s = v · t = ${v} · ${t} = ${s} m.`
      });
    } else if (subId === 'chemistry') {
      const bank = [
        { q: `Oltinning kimyoviy belgisi qaysi? (#${i})`, options: ['Au', 'Ag', 'Fe', 'Cu'], ans: 0, exp: 'Oltin — Au (Aurum).' },
        { q: `Azotning davriy jadvaldagi tartib raqami nechaga teng? (#${i})`, options: ['7', '8', '6', '10'], ans: 0, exp: 'Azot (N) 7-tartib raqamli element.' },
        { q: `Karbonat angidrid formulasi qaysi? (#${i})`, options: ['CO₂', 'H₂O', 'O₂', 'N₂'], ans: 0, exp: 'Karbonat angidrid — CO₂.' }
      ];
      list.push({ id: i, ...bank[(i - 1) % bank.length] });
    } else if (subId === 'history') {
      const bank = [
        { q: `Buxoro shahri qaysi davlatda joylashgan? (#${i})`, options: ['O‘zbekiston', 'Turkiya', 'Misr', 'Ispaniya'], ans: 0, exp: 'Buxoro — O‘zbekistonning qadimiy tarixiy shahri.' },
        { q: `Ibn Sino qaysi sohada jahonga mashhur bo‘lgan? (#${i})`, options: ['Tibbiyot va falsafa', 'Dengizchilik', 'Aviatsiya', 'Fotografiya'], ans: 0, exp: 'Abu Ali ibn Sino tibbiyot va ilmlar rivojiga katta hissa qo‘shgan.' },
        { q: `Xorazm Ma’mun akademiyasi qayerda faoliyat yuritgan? (#${i})`, options: ['Xorazmda', 'Tokioda', 'Rimdagi', 'Londonda'], ans: 0, exp: 'Xorazm Ma’mun akademiyasi qadimgi Xorazmda tashkil topgan.' }
      ];
      list.push({ id: i, ...bank[(i - 1) % bank.length] });
    } else if (subId === 'informatics') {
      const bank = [
        { q: `CSS’da matn rangini o‘zgartiruvchi xossa qaysi? (#${i})`, options: ['color', 'font-size', 'display', 'margin'], ans: 0, exp: 'color xossasi matn rangini belgilaydi.' },
        { q: `JSON.stringify() nima vazifani bajaradi? (#${i})`, options: ['Obyektni JSON satrga aylantiradi', 'Sahifani yopadi', 'Rasmni kesadi', 'Faylni o‘chiradi'], ans: 0, exp: 'JSON.stringify() JS obyekt/massivni matn ko‘rinishiga o‘tkazadi.' },
        { q: `1 Gigabayt (GB) necha Megabaytga teng? (#${i})`, options: ['1024 MB', '100 MB', '500 MB', '64 MB'], ans: 0, exp: '1 GB = 1024 MB.' }
      ];
      list.push({ id: i, ...bank[(i - 1) % bank.length] });
    } else {
      const bank = [
        { q: `O‘zbek tilida nechta unli harf mavjud? (#${i})`, options: ['6 ta', '5 ta', '7 ta', '8 ta'], ans: 0, exp: 'O‘zbek alifbosida 6 ta unli harf bor: a, e, i, o, u, o‘.' },
        { q: `"Oshpaz" so‘zida qanday ma’no ifodalangan? (#${i})`, options: ['Kasb / mutaxassislik', 'Fasllar nomi', 'Rang nomi', 'Raqam'], ans: 0, exp: 'Oshpaz — taom tayyorlovchi mutaxassis.' },
        { q: `Gapning bosh bo‘laklari qaysilar? (#${i})`, options: ['Ega va kesim', 'Aniqlovchi va hol', 'To‘ldiruvchi va undalma', 'Kirish so‘z va bog‘lovchi'], ans: 0, exp: 'Gapning bosh bo‘laklari ega va kesimdir.' }
      ];
      list.push({ id: i, ...bank[(i - 1) % bank.length] });
    }
  }
  return list;
}

MP_SUBJECTS.forEach(s => {
  MP_QUESTION_BANKS[s.id] = make100Tests(s.id);
});

// =========================================================
// LOCALSTORAGE STATE
// =========================================================
function todayDateStr() {
  return new Date().toISOString().split('T')[0];
}

function formatSum(n) {
  return `${Number(n || 0).toLocaleString('uz-UZ')} so‘m`;
}

function defaultMPState() {
  return {
    registered: false,
    theme: 'light',
    user: {
      firstName: '',
      lastName: '',
      age: '',
      phone: '',
      avatar: MP_AVATARS[0]
    },
    xp: 0,
    cart: [{ dishId: 'd-1', qty: 1 }],
    orders: [],
    qrConfig: {
      restaurant: 'MENUPRO Grill & Burger House',
      table: 'TABLE-12',
      lang: 'O‘zbekcha (UZ)'
    },
    lcAnswers: {},
    dailyLog: {
      [todayDateStr()]: 0
    }
  };
}

let mpState = loadMPState();

function loadMPState() {
  try {
    const raw = localStorage.getItem(MP_STORAGE_KEY);
    if (!raw) return defaultMPState();
    return { ...defaultMPState(), ...JSON.parse(raw) };
  } catch {
    return defaultMPState();
  }
}

function saveMPState() {
  localStorage.setItem(MP_STORAGE_KEY, JSON.stringify(mpState));
}

function addDailyTask(n = 1) {
  const k = todayDateStr();
  mpState.dailyLog[k] = (mpState.dailyLog[k] || 0) + n;
}

function calcMPLevel(xp) {
  const level = Math.floor(xp / 200) + 1;
  const rem = xp % 200;
  const pct = Math.min(100, Math.round((rem / 200) * 100));
  let rank = 'Boshlang‘ich';
  let emoji = '🌱';
  if (level >= 8) {
    rank = 'MENUPRO Master';
    emoji = '👑';
  } else if (level >= 4) {
    rank = 'Faol Mehmon va Bilimdon';
    emoji = '🚀';
  } else if (level >= 2) {
    rank = 'Ziyrak Foydalanuvchi';
    emoji = '🎓';
  }
  return { level, rem, pct, rank, emoji };
}

function notifyToast(msg) {
  const box = document.getElementById('mp-toasts');
  const div = document.createElement('div');
  div.className = 'mp-toast';
  div.textContent = msg;
  box.appendChild(div);
  setTimeout(() => div.remove(), 2800);
}

// =========================================================
// THEME & ONBOARDING
// =========================================================
let selectedThemeMode = 'light';

function applyMPTheme(mode) {
  mpState.theme = mode;
  document.documentElement.setAttribute('data-theme', mode);
  const icon = document.getElementById('mp-theme-icon');
  const label = document.getElementById('mp-theme-label');
  if (icon && label) {
    if (mode === 'dark') {
      icon.textContent = '☀️';
      label.textContent = 'Kunduzgi rejim';
    } else {
      icon.textContent = '🌙';
      label.textContent = 'Tungi rejim';
    }
  }
  saveMPState();
}

function initMPAuth() {
  const overlay = document.getElementById('mp-auth-overlay');
  const shell = document.getElementById('mp-shell');

  if (mpState.registered) {
    overlay.classList.add('hidden');
    shell.classList.remove('hidden');
    applyMPTheme(mpState.theme);
    renderAllMP();
    return;
  }

  overlay.classList.remove('hidden');
  shell.classList.add('hidden');

  document.getElementById('mp-reg-form').addEventListener('submit', (e) => {
    e.preventDefault();
    mpState.user.firstName = document.getElementById('mp-first-name').value.trim();
    mpState.user.lastName = document.getElementById('mp-last-name').value.trim();
    mpState.user.age = document.getElementById('mp-age').value.trim();
    mpState.user.phone = document.getElementById('mp-phone').value.trim();

    document.getElementById('mp-step-reg').classList.add('hidden');
    document.getElementById('mp-step-theme').classList.remove('hidden');
  });

  document.querySelectorAll('.mp-theme-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.mp-theme-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      selectedThemeMode = card.getAttribute('data-theme-pick');
      applyMPTheme(selectedThemeMode);
    });
  });

  document.getElementById('mp-finish-auth').addEventListener('click', () => {
    mpState.registered = true;
    applyMPTheme(selectedThemeMode);
    saveMPState();
    overlay.classList.add('hidden');
    shell.classList.remove('hidden');
    renderAllMP();
    notifyToast(`Xush kelibsiz, ${mpState.user.firstName}! MENUPRO tayyor.`);
  });
}

// =========================================================
// NAVIGATION & RENDER ALL
// =========================================================
function switchPanel(panelId) {
  document.querySelectorAll('.mp-panel').forEach(p => p.classList.remove('active'));
  const el = document.getElementById(`panel-${panelId}`);
  if (el) el.classList.add('active');

  document.querySelectorAll('.mp-nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-panel') === panelId);
  });

  document.getElementById('mp-sidebar').classList.remove('open');

  if (panelId === 'dashboard') renderDashboardMP();
  if (panelId === 'qr-menu') renderQRMenuSection();
  if (panelId === 'learning') renderLCSubjects();
  if (panelId === 'stats') renderMPStats();
  if (panelId === 'profile') renderMPProfile();
}

function renderAllMP() {
  renderChromeMP();
  renderDashboardMP();
  renderQRMenuSection();
  renderLCSubjects();
  renderMPStats();
  renderMPProfile();
}

function renderChromeMP() {
  const lvl = calcMPLevel(mpState.xp);
  const name = mpState.user.firstName || 'Foydalanuvchi';
  const totalQty = mpState.cart.reduce((acc, item) => acc + item.qty, 0);

  document.getElementById('mp-greeting').textContent = `Salom, ${name}! 👋`;
  document.getElementById('mp-top-xp').textContent = `${mpState.xp} XP`;
  document.getElementById('mp-top-cart-count').textContent = `${totalQty} ta`;
  document.getElementById('mp-top-avatar').src = mpState.user.avatar;

  document.getElementById('mp-sb-level').textContent = `Level ${lvl.level}`;
  document.getElementById('mp-sb-xp').textContent = `${mpState.xp} XP`;
  document.getElementById('mp-sb-xp-fill').style.width = `${lvl.pct}%`;
}

// =========================================================
// RESTORAN DASHBOARD: KATEGORIYA, QIDIRUV, SAVATCHA, TARIX
// =========================================================
let activeDishCategory = 'Barchasi';

function renderDashboardMP() {
  renderCategoryButtons();
  renderDishesGrid();
  renderCartPanel();
  renderOrdersTable();
}

function renderCategoryButtons() {
  const wrap = document.getElementById('mp-category-tabs');
  wrap.innerHTML = '';
  MP_CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = `mp-cat-btn ${activeDishCategory === cat ? 'active' : ''}`;
    btn.textContent = cat;
    btn.addEventListener('click', () => {
      activeDishCategory = cat;
      renderDishesGrid();
      renderCategoryButtons();
    });
    wrap.appendChild(btn);
  });
}

function renderDishesGrid() {
  const q = (document.getElementById('mp-dish-search').value || '').trim().toLowerCase();
  const filtered = MP_DISHES.filter(d => {
    const catOk = activeDishCategory === 'Barchasi' || d.category === activeDishCategory;
    const textOk =
      !q ||
      d.name.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q) ||
      d.desc.toLowerCase().includes(q);
    return catOk && textOk;
  });

  document.getElementById('mp-dishes-count').textContent = `${filtered.length} ta taom`;
  const grid = document.getElementById('mp-dishes-grid');
  grid.innerHTML = '';

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="mp-card"><p class="mp-muted">Bunday taom topilmadi.</p></div>`;
    return;
  }

  filtered.forEach(dish => {
    const card = document.createElement('div');
    card.className = 'mp-dish-card';
    card.innerHTML = `
      <div class="mp-dish-img">
        <img src="${dish.image}" alt="${dish.name}" />
      </div>
      <div class="mp-dish-body">
        <div>
          <div class="mp-dish-top">
            <span class="mp-tag">${dish.category}</span>
            <span class="mp-dish-price">${formatSum(dish.price)}</span>
          </div>
          <h4 style="margin-top: 10px;">${dish.name}</h4>
          <p class="mp-muted" style="margin-top: 4px;">${dish.desc}</p>
        </div>
        <button class="mp-btn mp-btn-primary mp-btn-block" data-add-cart="${dish.id}">
          + Savatchaga qo‘shish
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function addToCart(dishId) {
  const existing = mpState.cart.find(c => c.dishId === dishId);
  if (existing) {
    existing.qty += 1;
  } else {
    mpState.cart.push({ dishId, qty: 1 });
  }
  saveMPState();
  renderChromeMP();
  renderCartPanel();
  notifyToast('🛒 Savatchaga qo‘shildi');
}

function changeCartQty(dishId, delta) {
  const idx = mpState.cart.findIndex(c => c.dishId === dishId);
  if (idx === -1) return;
  mpState.cart[idx].qty += delta;
  if (mpState.cart[idx].qty <= 0) {
    mpState.cart.splice(idx, 1);
  }
  saveMPState();
  renderChromeMP();
  renderCartPanel();
}

function renderCartPanel() {
  const listEl = document.getElementById('mp-cart-items');
  listEl.innerHTML = '';

  let totalQty = 0;
  let subtotal = 0;

  if (mpState.cart.length === 0) {
    listEl.innerHTML = `<p class="mp-muted">Savatcha bo‘sh. Taomlardan birini tanlang.</p>`;
  } else {
    mpState.cart.forEach(item => {
      const dish = MP_DISHES.find(d => d.id === item.dishId);
      if (!dish) return;
      totalQty += item.qty;
      subtotal += dish.price * item.qty;

      const row = document.createElement('div');
      row.className = 'mp-cart-row';
      row.innerHTML = `
        <div>
          <strong>${dish.name}</strong>
          <div class="mp-muted">${formatSum(dish.price * item.qty)}</div>
        </div>
        <div class="mp-qty-box">
          <button class="mp-qty-btn" data-qty-minus="${dish.id}">−</button>
          <strong>${item.qty}</strong>
          <button class="mp-qty-btn" data-qty-plus="${dish.id}">+</button>
        </div>
      `;
      listEl.appendChild(row);
    });
  }

  const serviceFee = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + serviceFee;

  document.getElementById('mp-cart-items-badge').textContent = `${totalQty} ta`;
  document.getElementById('mp-cart-qty-total').textContent = `${totalQty} dona`;
  document.getElementById('mp-cart-service-fee').textContent = formatSum(serviceFee);
  document.getElementById('mp-cart-grand-total').textContent = formatSum(grandTotal);
}

function renderOrdersTable() {
  const tbody = document.getElementById('mp-orders-tbody');
  document.getElementById('mp-orders-count').textContent = `${mpState.orders.length} ta buyurtma`;
  tbody.innerHTML = '';

  if (mpState.orders.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center; padding: 22px;" class="mp-muted">
          Hozircha buyurtmalar tarixi bo‘sh. Savatchadan demo buyurtma yuboring!
        </td>
      </tr>
    `;
    return;
  }

  mpState.orders.forEach(ord => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>#${ord.id}</strong></td>
      <td>${ord.table}</td>
      <td>${ord.summary}</td>
      <td>${ord.dateTime}</td>
      <td><strong>${formatSum(ord.total)}</strong></td>
      <td><span class="mp-order-badge">${ord.status}</span></td>
    `;
    tbody.appendChild(tr);
  });
}

// =========================================================
// QR MENU BO'LIMI
// =========================================================
function renderQRMenuSection() {
  document.getElementById('mp-qr-restaurant').value = mpState.qrConfig.restaurant;
  document.getElementById('mp-qr-table').value = mpState.qrConfig.table;
  document.getElementById('mp-qr-lang').value = mpState.qrConfig.lang;

  updateQRVisual();

  const mobileList = document.getElementById('mp-qr-mobile-menu');
  mobileList.innerHTML = '';
  MP_DISHES.forEach(d => {
    const row = document.createElement('div');
    row.className = 'mp-qr-dish-row';
    row.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;">
        <img src="${d.image}" alt="${d.name}" />
        <div>
          <strong>${d.name}</strong>
          <div class="mp-muted">${d.category} • ${formatSum(d.price)}</div>
        </div>
      </div>
      <button class="mp-btn mp-btn-outline" data-add-cart="${d.id}">+ Qo‘shish</button>
    `;
    mobileList.appendChild(row);
  });
}

function updateQRVisual() {
  const { restaurant, table, lang } = mpState.qrConfig;
  const cleanSlug = table.toLowerCase().replace(/[^a-z0-9-]/g, '-') || 'table-01';

  document.getElementById('mp-qr-res-title').textContent = restaurant;
  document.getElementById('mp-qr-meta-text').textContent = `Stol: ${table} • Til: ${lang}`;
  document.getElementById('mp-qr-url-text').textContent = `https://menupro.demo/qr/${cleanSlug}`;

  const matrix = document.getElementById('mp-qr-matrix');
  matrix.innerHTML = '';
  const seedStr = `${restaurant}-${table}-${lang}`;

  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 7; c++) {
      const isCorner = (r < 2 && c < 2) || (r < 2 && c > 4) || (r > 4 && c < 2);
      const codeVal = seedStr.charCodeAt((r * 7 + c) % seedStr.length) + r + c;
      const isDark = isCorner || (codeVal % 2 === 0);

      const cell = document.createElement('div');
      cell.className = `mp-qr-cell ${isDark ? 'dark-cell' : 'light-cell'}`;
      matrix.appendChild(cell);
    }
  }
}

// =========================================================
// TA'LIM BO'LIMI (8 FAN x 100 TEST)
// =========================================================
let mpLcSub = 'math';
let mpLcIdx = 0;
let mpLcChosen = null;
let mpLcFilter = 'all';

function renderLCSubjects() {
  const grid = document.getElementById('mp-lc-subjects-grid');
  grid.innerHTML = '';

  MP_SUBJECTS.forEach(sub => {
    const ansMap = mpState.lcAnswers[sub.id] || {};
    const done = Object.keys(ansMap).length;
    const okCnt = Object.values(ansMap).filter(x => x.ok).length;

    const card = document.createElement('div');
    card.className = 'mp-sub-card';
    card.innerHTML = `
      <div>
        <div class="mp-dish-top">
          <span class="mp-emoji-lg">${sub.icon}</span>
          <span class="mp-tag">100 ta test</span>
        </div>
        <h4 style="margin-top: 10px;">${sub.name}</h4>
        <p class="mp-muted">${sub.desc}</p>
      </div>
      <div>
        <div class="mp-xp-top">
          <span class="mp-muted">Bajarildi: <strong>${done}/100</strong></span>
          <span class="mp-muted">To‘g‘ri: <strong>${okCnt}</strong></span>
        </div>
        <div class="mp-bar">
          <div class="mp-bar-fill" style="width: ${done}%"></div>
        </div>
      </div>
    `;
    card.addEventListener('click', () => openLCSubject(sub.id));
    grid.appendChild(card);
  });
}

function openLCSubject(subId) {
  mpLcSub = subId;
  mpLcIdx = 0;
  mpLcChosen = null;
  mpLcFilter = 'all';

  document.querySelectorAll('[data-lc-filter]').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-lc-filter') === 'all');
  });

  document.getElementById('mp-lc-catalog').classList.add('hidden');
  document.getElementById('mp-lc-runner').classList.remove('hidden');
  renderLCQuestion();
}

function renderLCQuestion() {
  const sub = MP_SUBJECTS.find(s => s.id === mpLcSub);
  const questions = MP_QUESTION_BANKS[mpLcSub];
  const ansMap = mpState.lcAnswers[mpLcSub] || {};
  const doneCount = Object.keys(ansMap).length;

  document.getElementById('mp-lc-icon').textContent = sub.icon;
  document.getElementById('mp-lc-title').textContent = sub.name;
  document.getElementById('mp-lc-progress').textContent = `${doneCount} / 100 test bajarildi`;

  const numGrid = document.getElementById('mp-lc-num-grid');
  numGrid.innerHTML = '';

  questions.forEach((q, idx) => {
    const item = ansMap[q.id];
    if (mpLcFilter === 'solved' && !item) return;
    if (mpLcFilter === 'unsolved' && item) return;

    const btn = document.createElement('button');
    btn.className = 'mp-num-btn';
    btn.textContent = q.id;
    if (idx === mpLcIdx) btn.classList.add('now-q');
    if (item) btn.classList.add(item.ok ? 'ok-q' : 'err-q');

    btn.addEventListener('click', () => {
      mpLcIdx = idx;
      mpLcChosen = null;
      renderLCQuestion();
    });
    numGrid.appendChild(btn);
  });

  const q = questions[mpLcIdx];
  const existing = ansMap[q.id];
  const keys = ['A', 'B', 'C', 'D'];

  document.getElementById('mp-lc-q-num').textContent = `Test #${q.id} / 100`;
  document.getElementById('mp-lc-q-text').textContent = q.q;
  document.getElementById('mp-lc-q-badge').textContent = existing
    ? (existing.ok ? 'To‘g‘ri (+25 XP)' : 'Xato javob')
    : 'Yangi savol';

  const optsEl = document.getElementById('mp-lc-q-options');
  optsEl.innerHTML = '';

  q.options.forEach((optText, i) => {
    const btn = document.createElement('div');
    btn.className = 'mp-opt-btn';
    if (existing) {
      if (i === q.ans) btn.classList.add('right-opt');
      else if (i === existing.chosen && !existing.ok) btn.classList.add('wrong-opt');
    } else if (mpLcChosen === i) {
      btn.classList.add('selected-opt');
    }

    btn.innerHTML = `<span class="mp-opt-key">${keys[i]}</span><span>${optText}</span>`;
    btn.addEventListener('click', () => {
      if (existing) return;
      mpLcChosen = i;
      renderLCQuestion();
    });
    optsEl.appendChild(btn);
  });

  const fb = document.getElementById('mp-lc-q-feedback');
  if (existing) {
    fb.classList.remove('hidden', 'ok', 'err');
    if (existing.ok) {
      fb.classList.add('ok');
      fb.textContent = `✅ Barakalla! To‘g‘ri javob (+25 XP). Izoh: ${q.exp}`;
    } else {
      fb.classList.add('err');
      fb.textContent = `❌ Noto‘g‘ri. To‘g‘ri javob: ${keys[q.ans]}. Izoh: ${q.exp}`;
    }
  } else {
    fb.classList.add('hidden');
  }

  const chkBtn = document.getElementById('mp-lc-check');
  chkBtn.disabled = Boolean(existing);
  chkBtn.style.opacity = existing ? '0.55' : '1';
}

function checkLCChoice() {
  const q = MP_QUESTION_BANKS[mpLcSub][mpLcIdx];
  if (!mpState.lcAnswers[mpLcSub]) mpState.lcAnswers[mpLcSub] = {};
  if (mpState.lcAnswers[mpLcSub][q.id]) return;

  if (mpLcChosen === null) {
    notifyToast('4 ta variantdan birini tanlang!');
    return;
  }

  const ok = mpLcChosen === q.ans;
  mpState.lcAnswers[mpLcSub][q.id] = { chosen: mpLcChosen, ok };
  addDailyTask(1);

  if (ok) {
    mpState.xp += 25;
    notifyToast('🎉 To‘g‘ri javob! +25 XP qo‘shildi');
  } else {
    notifyToast('Javob tekshirildi');
  }

  saveMPState();
  renderChromeMP();
  renderLCSubjects();
  renderLCQuestion();
}

// =========================================================
// STATISTIKA VA PROFIL
// =========================================================
function getMPTestStats() {
  let total = 0;
  let right = 0;
  Object.values(mpState.lcAnswers).forEach(subMap => {
    Object.values(subMap).forEach(item => {
      total++;
      if (item.ok) right++;
    });
  });
  return { total, right, pct: total > 0 ? Math.round((right / total) * 100) : 0 };
}

function renderMPStats() {
  const daily = mpState.dailyLog[todayDateStr()] || 0;
  const { total, pct } = getMPTestStats();
  const weekly = Math.max(1, Math.floor(total / 5)) + mpState.orders.length;

  document.getElementById('mp-st-daily').textContent = daily;
  document.getElementById('mp-st-weekly').textContent = weekly;
  document.getElementById('mp-st-accuracy').textContent = `${pct}%`;
  document.getElementById('mp-st-xp').textContent = `${mpState.xp} XP`;

  const chart = document.getElementById('mp-activity-chart');
  chart.innerHTML = '';
  const labels = ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan'];
  const series = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split('T')[0];
    const val = mpState.dailyLog[key] || (i === 0 ? 0 : ((i * 2) % 6) + 1);
    series.push({ label: labels[d.getDay()], val });
  }

  const maxV = Math.max(...series.map(s => s.val), 8);
  series.forEach(item => {
    const h = Math.max(10, Math.round((item.val / maxV) * 150));
    const col = document.createElement('div');
    col.className = 'mp-chart-col';
    col.innerHTML = `
      <span class="mp-muted" style="font-size:0.78rem;font-weight:700;">${item.val}</span>
      <div class="mp-chart-bar" style="height:${h}px"></div>
      <span class="mp-muted" style="font-size:0.78rem;">${item.label}</span>
    `;
    chart.appendChild(col);
  });

  const lvl = calcMPLevel(mpState.xp);
  document.getElementById('mp-st-lvl-emoji').textContent = lvl.emoji;
  document.getElementById('mp-st-lvl-title').textContent = `Level ${lvl.level} — ${lvl.rank}`;
  document.getElementById('mp-st-lvl-sub').textContent = `Keyingi levelga ${200 - lvl.rem} XP qoldi`;
  document.getElementById('mp-st-lvl-fill').style.width = `${lvl.pct}%`;

  const subBars = document.getElementById('mp-st-sub-bars');
  subBars.innerHTML = '';
  MP_SUBJECTS.forEach(s => {
    const cnt = Object.keys(mpState.lcAnswers[s.id] || {}).length;
    const row = document.createElement('div');
    row.innerHTML = `
      <div class="mp-xp-top" style="margin-bottom:4px;">
        <span>${s.icon} ${s.name}</span>
        <strong>${cnt}/100</strong>
      </div>
      <div class="mp-bar"><div class="mp-bar-fill" style="width:${cnt}%"></div></div>
    `;
    subBars.appendChild(row);
  });
}

function renderMPProfile() {
  const full = `${mpState.user.firstName} ${mpState.user.lastName}`.trim() || 'Foydalanuvchi';
  document.getElementById('mp-prof-avatar').src = mpState.user.avatar;
  document.getElementById('mp-prof-name').textContent = full;
  document.getElementById('mp-prof-info').textContent = `${mpState.user.phone} • ${mpState.user.age} yosh`;

  const lvl = calcMPLevel(mpState.xp);
  document.getElementById('mp-prof-level').textContent = `Level ${lvl.level} — ${lvl.rank}`;
  document.getElementById('mp-prof-xp-text').textContent = `${lvl.rem} / 200 XP`;
  document.getElementById('mp-prof-xp-fill').style.width = `${lvl.pct}%`;

  document.getElementById('mp-edit-fname').value = mpState.user.firstName;
  document.getElementById('mp-edit-lname').value = mpState.user.lastName;
  document.getElementById('mp-edit-age').value = mpState.user.age;
  document.getElementById('mp-edit-phone').value = mpState.user.phone;

  const grid = document.getElementById('mp-avatar-presets');
  grid.innerHTML = '';
  MP_AVATARS.forEach(url => {
    const div = document.createElement('div');
    div.className = `mp-av-tile ${mpState.user.avatar === url ? 'selected' : ''}`;
    div.innerHTML = `<img src="${url}" alt="Avatar" />`;
    div.addEventListener('click', () => {
      mpState.user.avatar = url;
      saveMPState();
      renderChromeMP();
      renderMPProfile();
      notifyToast('Avatar tanlandi!');
    });
    grid.appendChild(div);
  });
}

// =========================================================
// EVENT LISTENERS
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
  initMPAuth();

  document.querySelectorAll('.mp-nav-item').forEach(btn => {
    btn.addEventListener('click', () => switchPanel(btn.getAttribute('data-panel')));
  });

  document.querySelectorAll('[data-jump-panel]').forEach(el => {
    el.addEventListener('click', () => switchPanel(el.getAttribute('data-jump-panel')));
  });

  document.getElementById('mp-open-nav').addEventListener('click', () => {
    document.getElementById('mp-sidebar').classList.add('open');
  });
  document.getElementById('mp-close-nav').addEventListener('click', () => {
    document.getElementById('mp-sidebar').classList.remove('open');
  });

  document.getElementById('mp-theme-btn').addEventListener('click', () => {
    applyMPTheme(mpState.theme === 'light' ? 'dark' : 'light');
    notifyToast('Rejim o‘zgartirildi');
  });

  // Dish Search & Reset
  document.getElementById('mp-dish-search').addEventListener('input', renderDishesGrid);
  document.getElementById('mp-reset-dish-filter').addEventListener('click', () => {
    activeDishCategory = 'Barchasi';
    document.getElementById('mp-dish-search').value = '';
    renderDashboardMP();
  });

  // Delegated Cart & Qty Actions
  document.body.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add-cart]');
    if (addBtn) {
      addToCart(addBtn.getAttribute('data-add-cart'));
    }

    const minusBtn = e.target.closest('[data-qty-minus]');
    if (minusBtn) {
      changeCartQty(minusBtn.getAttribute('data-qty-minus'), -1);
    }

    const plusBtn = e.target.closest('[data-qty-plus]');
    if (plusBtn) {
      changeCartQty(plusBtn.getAttribute('data-qty-plus'), 1);
    }
  });

  // Checkout Demo Order
  document.getElementById('mp-checkout-btn').addEventListener('click', () => {
    if (mpState.cart.length === 0) {
      notifyToast('Avval savatchaga taom qo‘shing!');
      return;
    }

    let subtotal = 0;
    const parts = [];
    mpState.cart.forEach(item => {
      const d = MP_DISHES.find(x => x.id === item.dishId);
      if (d) {
        subtotal += d.price * item.qty;
        parts.push(`${d.name} ×${item.qty}`);
      }
    });

    const total = subtotal + Math.round(subtotal * 0.05);
    const nowStr = new Date().toLocaleString('uz-UZ', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    mpState.orders.unshift({
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      table: document.getElementById('mp-table-select').value,
      summary: parts.join(', '),
      dateTime: nowStr,
      total,
      status: 'Qabul qilindi (Demo)'
    });

    mpState.cart = [];
    mpState.xp += 40;
    addDailyTask(1);
    saveMPState();

    renderChromeMP();
    renderCartPanel();
    renderOrdersTable();
    notifyToast('🍽️ Demo buyurtma rasmiylashtirildi! +40 XP');
  });

  // QR Menu Form
  document.getElementById('mp-qr-form').addEventListener('submit', (e) => {
    e.preventDefault();
    mpState.qrConfig = {
      restaurant: document.getElementById('mp-qr-restaurant').value,
      table: document.getElementById('mp-qr-table').value.trim() || 'TABLE-01',
      lang: document.getElementById('mp-qr-lang').value
    };
    mpState.xp += 25;
    addDailyTask(1);
    saveMPState();
    renderChromeMP();
    updateQRVisual();
    notifyToast('📱 Demo QR kod yaratildi! +25 XP');
  });

  // Learning Center Controls
  document.getElementById('mp-lc-back').addEventListener('click', () => {
    document.getElementById('mp-lc-runner').classList.add('hidden');
    document.getElementById('mp-lc-catalog').classList.remove('hidden');
    renderLCSubjects();
  });

  document.getElementById('mp-lc-check').addEventListener('click', checkLCChoice);
  document.getElementById('mp-lc-prev').addEventListener('click', () => {
    if (mpLcIdx > 0) {
      mpLcIdx--;
      mpLcChosen = null;
      renderLCQuestion();
    }
  });
  document.getElementById('mp-lc-next').addEventListener('click', () => {
    if (mpLcIdx < 99) {
      mpLcIdx++;
      mpLcChosen = null;
      renderLCQuestion();
    }
  });

  document.querySelectorAll('[data-lc-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-lc-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      mpLcFilter = btn.getAttribute('data-lc-filter');
      renderLCQuestion();
    });
  });

  // Profile Edit & Gallery Upload
  document.getElementById('mp-prof-form').addEventListener('submit', (e) => {
    e.preventDefault();
    mpState.user.firstName = document.getElementById('mp-edit-fname').value.trim();
    mpState.user.lastName = document.getElementById('mp-edit-lname').value.trim();
    mpState.user.age = document.getElementById('mp-edit-age').value.trim();
    mpState.user.phone = document.getElementById('mp-edit-phone').value.trim();

    saveMPState();
    renderAllMP();
    notifyToast('✅ Profil ma’lumotlari saqlandi');
  });

  document.getElementById('mp-prof-file').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      mpState.user.avatar = reader.result;
      saveMPState();
      renderChromeMP();
      renderMPProfile();
      notifyToast('🖼️ Galereyadan rasm yuklandi');
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('mp-reset-data').addEventListener('click', () => {
    localStorage.removeItem(MP_STORAGE_KEY);
    location.reload();
  });
});
