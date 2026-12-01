'use strict';

// ============================================================
//  БАЗА СТРАН (оставляем для тестов)
// ============================================================
const C = [
  {n:'Россия',cap:'Москва',f:'ru',iso:'ru',cont:'europe'}, {n:'Германия',cap:'Берлин',f:'de',iso:'de',cont:'europe'},
  {n:'Франция',cap:'Париж',f:'fr',iso:'fr',cont:'europe'}, {n:'Великобритания',cap:'Лондон',f:'gb',iso:'gb',cont:'europe'},
  {n:'Италия',cap:'Рим',f:'it',iso:'it',cont:'europe'}, {n:'Испания',cap:'Мадрид',f:'es',iso:'es',cont:'europe'},
  {n:'Польша',cap:'Варшава',f:'pl',iso:'pl',cont:'europe'}, {n:'Украина',cap:'Киев',f:'ua',iso:'ua',cont:'europe'},
  {n:'Швеция',cap:'Стокгольм',f:'se',iso:'se',cont:'europe'}, {n:'Норвегия',cap:'Осло',f:'no',iso:'no',cont:'europe'},
  {n:'Греция',cap:'Афины',f:'gr',iso:'gr',cont:'europe'}, {n:'Исландия',cap:'Рейкьявик',f:'is',iso:'is',cont:'europe'},
  {n:'Ирландия',cap:'Дублин',f:'ie',iso:'ie',cont:'europe'}, {n:'Австрия',cap:'Вена',f:'at',iso:'at',cont:'europe'},
  {n:'Швейцария',cap:'Берн',f:'ch',iso:'ch',cont:'europe'},
  {n:'Китай',cap:'Пекин',f:'cn',iso:'cn',cont:'asia'}, {n:'Япония',cap:'Токио',f:'jp',iso:'jp',cont:'asia'},
  {n:'Индия',cap:'Нью-Дели',f:'in',iso:'in',cont:'asia'}, {n:'Южная Корея',cap:'Сеул',f:'kr',iso:'kr',cont:'asia'},
  {n:'Турция',cap:'Анкара',f:'tr',iso:'tr',cont:'asia'}, {n:'Саудовская Аравия',cap:'Эр-Рияд',f:'sa',iso:'sa',cont:'asia'},
  {n:'Индонезия',cap:'Джакарта',f:'id',iso:'id',cont:'asia'}, {n:'Таиланд',cap:'Бангкок',f:'th',iso:'th',cont:'asia'},
  {n:'Вьетнам',cap:'Ханой',f:'vn',iso:'vn',cont:'asia'}, {n:'Казахстан',cap:'Астана',f:'kz',iso:'kz',cont:'asia'},
  {n:'Израиль',cap:'Иерусалим',f:'il',iso:'il',cont:'asia'}, {n:'Бутан',cap:'Тхимпху',f:'bt',iso:'bt',cont:'asia'},
  {n:'Мальдивы',cap:'Мале',f:'mv',iso:'mv',cont:'asia'}, {n:'Бахрейн',cap:'Манама',f:'bh',iso:'bh',cont:'asia'},
  {n:'Филиппины',cap:'Манила',f:'ph',iso:'ph',cont:'asia'},
  {n:'Египет',cap:'Каир',f:'eg',iso:'eg',cont:'africa'}, {n:'ЮАР',cap:'Претория',f:'za',iso:'za',cont:'africa'},
  {n:'Нигерия',cap:'Абуджа',f:'ng',iso:'ng',cont:'africa'}, {n:'Кения',cap:'Найроби',f:'ke',iso:'ke',cont:'africa'},
  {n:'Марокко',cap:'Рабат',f:'ma',iso:'ma',cont:'africa'}, {n:'Эфиопия',cap:'Аддис-Абеба',f:'et',iso:'et',cont:'africa'},
  {n:'Алжир',cap:'Алжир',f:'dz',iso:'dz',cont:'africa'}, {n:'Мадагаскар',cap:'Антананариву',f:'mg',iso:'mg',cont:'africa'},
  {n:'Камерун',cap:'Яунде',f:'cm',iso:'cm',cont:'africa'}, {n:'Сенегал',cap:'Дакар',f:'sn',iso:'sn',cont:'africa'},
  {n:'Тунис',cap:'Тунис',f:'tn',iso:'tn',cont:'africa'}, {n:'Уганда',cap:'Кампала',f:'ug',iso:'ug',cont:'africa'},
  {n:'Гана',cap:'Аккра',f:'gh',iso:'gh',cont:'africa'}, {n:'Лесото',cap:'Масеру',f:'ls',iso:'ls',cont:'africa'},
  {n:'Танзания',cap:'Додома',f:'tz',iso:'tz',cont:'africa'},
  {n:'США',cap:'Вашингтон',f:'us',iso:'us',cont:'north_america'}, {n:'Канада',cap:'Оттава',f:'ca',iso:'ca',cont:'north_america'},
  {n:'Мексика',cap:'Мехико',f:'mx',iso:'mx',cont:'north_america'}, {n:'Куба',cap:'Гавана',f:'cu',iso:'cu',cont:'north_america'},
  {n:'Бразилия',cap:'Бразилиа',f:'br',iso:'br',cont:'south_america'}, {n:'Аргентина',cap:'Буэнос-Айрес',f:'ar',iso:'ar',cont:'south_america'},
  {n:'Колумбия',cap:'Богота',f:'co',iso:'co',cont:'south_america'}, {n:'Перу',cap:'Лима',f:'pe',iso:'pe',cont:'south_america'},
  {n:'Чили',cap:'Сантьяго',f:'cl',iso:'cl',cont:'south_america'}, {n:'Венесуэла',cap:'Каракас',f:'ve',iso:'ve',cont:'south_america'},
  {n:'Австралия',cap:'Канберра',f:'au',iso:'au',cont:'oceania'}, {n:'Новая Зеландия',cap:'Веллингтон',f:'nz',iso:'nz',cont:'oceania'}
];

const MAP_URL = "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/World_location_map_%28equirectangular_180%29.svg/1200px-World_location_map_%28equirectangular_180%29.svg.png";
const flagUrl = (c) => `https://flagcdn.com/w80/${c.f}.png`;
const PIE_COLORS = ['#ef4444', '#3b82f6', '#22c55e', '#eab308', '#a855f7', '#f97316', '#ec4899'];

// ============================================================
//  УТИЛИТЫ И УВЕДОМЛЕНИЯ
// ============================================================
const toastEl = document.getElementById('toast');
const toast = (msg, type = '') => {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.className = `toast show ${type}`;
  setTimeout(() => toastEl.className = 'toast', 2500);
};

const shuffle = a => [...a].sort(() => Math.random() - 0.5);
const pickN = (a, n) => shuffle(a).slice(0, n);

const Sound = {
  play(type) {
    try {
      const c = new (window.AudioContext || window.webkitAudioContext)();
      const o = c.createOscillator(), g = c.createGain();
      o.connect(g); g.connect(c.destination);
      o.frequency.value = type === 'ok' ? 600 : 200;
      g.gain.value = 0.08;
      o.start(); o.stop(c.currentTime + 0.1);
    } catch {}
  }
};

// ============================================================
//  ОТПРАВКА РЕЗУЛЬТАТОВ НА PYTHON СЕРВЕР
// ============================================================
async function saveResult(score, total, testType) {
  try {
    const res = await fetch('/api/save_result', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ score, total, type: testType })
    });
    if (res.ok) toast('Результат сохранен!', 'ok');
  } catch(e) { console.warn('Не сохранился результат:', e); }
}

// ============================================================
//  ЛОГИКА КВИЗА (ЗАПУСКАЕТСЯ НА СТРАНИЦЕ ТЕСТА)
// ============================================================
let currentQuiz = null;

function startQuizJS(containerId, contName, type, lvl) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let pool = contName === 'world' ? C : C.filter(c => c.cont === contName);
  const qs = pickN(pool, 10);
  currentQuiz = { qs, idx: 0, score: 0, type };
 
  renderQuestion(container);
}

function renderQuestion(container) {
  const q = currentQuiz.qs[currentQuiz.idx];
  if (!q) {
    // Конец теста
    container.innerHTML = `
      <div style="text-align:center;">
        <h2>Результат: ${currentQuiz.score} / 10</h2>
        <button onclick="location.href='/menu'" class="btn" style="margin-top:20px;">В меню</button>
      </div>`;
    saveResult(currentQuiz.score, 10, currentQuiz.type);
    return;
  }

  let title = '';
  let img = '';
  let options = [];

  // Генерация вопроса (упрощенно, только флаги и столицы)
  if (currentQuiz.type === 'flags' || Math.random() > 0.5) {
    currentQuiz.opts = shuffle([q.n, ...pickN(C.filter(x => x.n !== q.n), 3).map(x => x.n)]);
    title = 'Что за страна?';
    img = `<img src="${flagUrl(q)}" style="max-height:150px; border-radius:10px; margin-bottom:15px;">`;
    currentQuiz.answer = q.n;
  } else {
    currentQuiz.opts = shuffle([q.cap, ...pickN(C.filter(x => x.n !== q.n), 3).map(x => x.cap)]);
    title = `Столица страны: <b>${q.n}</b>`;
    currentQuiz.answer = q.cap;
  }

  container.innerHTML = `
    <div class="card" style="text-align:center;">
      <h3>Вопрос ${currentQuiz.idx + 1} / 10</h3>
      ${img}
      <div class="flag-question">${title}</div>
      <div class="options">
        ${currentQuiz.opts.map((o, i) => `
          <button class="option" onclick="handleAnswerJS('${o}')">
            <span class="opt-num">${i+1}</span>${o}
          </button>`).join('')}
      </div>
    </div>`;
}

function handleAnswerJS(val) {
  const isCorrect = val === currentQuiz.answer;
  document.querySelectorAll('.option').forEach(b => {
    b.disabled = true;
    if (b.textContent.includes(currentQuiz.answer)) b.classList.add('correct');
    else if (b.textContent.includes(val)) b.classList.add('wrong');
  });

  if (isCorrect) { currentQuiz.score++; Sound.play('ok'); }
  else { Sound.play('err'); }

  setTimeout(() => {
    currentQuiz.idx++;
    renderQuestion(document.getElementById('quiz-container'));
  }, 1000);
}

// Привязка функций к глобальному окну (чтобы кнопки в HTML их видели)
window.handleAnswerJS = handleAnswerJS;
window.startQuizJS = startQuizJS;