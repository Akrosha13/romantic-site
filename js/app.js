// ============================================
//  ЛОГИКА САЙТА
// ============================================

const THEMES = ['new-year', 'halloween', 'birthday'];

document.addEventListener('DOMContentLoaded', () => {
  const isNewYear   = checkNewYearSeason();
  const isHalloween = checkHalloweenSeason();
  const isBirthday  = checkBirthdaySeason();

  if (isNewYear)   document.body.classList.add('new-year');
  if (isHalloween) document.body.classList.add('halloween');
  if (isBirthday)  document.body.classList.add('birthday');

  initNav();
  initFloating(isNewYear, isHalloween, isBirthday);
  initHome();
  initTimeline();
  initCompliments();
  initLetter();
  initSurprise();
  initDebugPanel();
});

/* ---------- Сезоны ---------- */
function checkNewYearSeason() {
  const now = new Date();
  const m = now.getMonth();
  const d = now.getDate();
  return (m === 11 && d >= 15) || (m === 0 && d <= 15);
}

function checkHalloweenSeason() {
  const now = new Date();
  const m = now.getMonth();
  const d = now.getDate();
  return (m === 9 && d >= 25) || (m === 10 && d <= 2);
}

function checkBirthdaySeason() {
  const now = new Date();
  const m = now.getMonth();
  const d = now.getDate();
  return m === 1 && d >= 13 && d <= 15;
}

/* ---------- Навигация ---------- */
function initNav() {
  const links    = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.getAttribute('href').slice(1);

      links.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      sections.forEach(s => s.classList.remove('active'));
      document.getElementById(target).classList.add('active');

      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

/* ---------- Фон: сердечки / снежинки / тыквы / конфетти ---------- */
let floatingTimer = null;

function initFloating(isNewYear, isHalloween, isBirthday) {
  const container = document.getElementById('heartsBg');
  container.innerHTML = '';

  if (isHalloween) {
    spawnFloating(container, ['🦇', '🕷️', '🕸️', '👻', '🎃', '🦇', '🕷️'], 700, 'snowflake', 14, 20);
    return;
  }
  if (isNewYear) {
    spawnFloating(container, ['❄', '❅', '❆', '✻', '✼', '❉'], 400, 'snowflake', 10, 20);
    return;
  }
  if (isBirthday) {
    spawnFloating(container, ['🎈', '🎉', '🎁', '✨', '🎂', '💖', '🎊'], 500, 'snowflake', 14, 20);
    return;
  }
  spawnFloating(container, ['❤', '💕', '💗', '♡'], 600, 'floating-heart', 12, 20);
}

function spawnFloating(container, symbols, interval, className, minSize, maxSize) {
  if (floatingTimer) {
    clearInterval(floatingTimer);
    floatingTimer = null;
  }

  function create() {
    const el = document.createElement('div');
    el.className   = className;
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left     = Math.random() * 100 + 'vw';
    el.style.fontSize = (minSize + Math.random() * (maxSize - minSize)) + 'px';

    if (className === 'snowflake') {
      el.style.opacity = 0.35 + Math.random() * 0.5;
    }

    const duration = 6 + Math.random() * 8;
    el.style.animationDuration = duration + 's';

    container.appendChild(el);
    setTimeout(() => el.remove(), duration * 1000);
  }

  floatingTimer = setInterval(create, interval);
  create();
}

/* ---------- Главная ---------- */
function initHome() {
  document.getElementById('greeting').textContent = CONFIG.greeting;
  document.getElementById('subtitle').textContent = CONFIG.subtitle;

  const start = new Date(CONFIG.startDate).getTime();

  function update() {
    const diff = Date.now() - start;
    if (diff < 0) return;

    const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours   = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById('days').textContent    = days;
    document.getElementById('hours').textContent   = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

/* ---------- Таймлайн ---------- */
function initTimeline() {
  const container = document.getElementById('timeline');

  CONFIG.timeline.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = 'timeline-item ' + (i % 2 === 0 ? 'left' : 'right');
    el.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <span class="timeline-date">${item.date}</span>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </div>
    `;
    container.appendChild(el);
  });
}

/* ---------- Комплименты ---------- */
function initCompliments() {
  const grid = document.getElementById('complimentsGrid');

  CONFIG.compliments.forEach(item => {
    const el = document.createElement('div');
    el.className = 'compliment-card';
    el.innerHTML = `
      <span class="compliment-icon">${item.icon}</span>
      <h3>${item.title}</h3>
      <p>${item.text}</p>
    `;
    grid.appendChild(el);
  });
}

/* ---------- Письмо ---------- */
function initLetter() {
  const envelope = document.getElementById('envelope');
  const content  = document.getElementById('letterContent');
  const textEl   = document.getElementById('letterText');
  const signEl   = document.getElementById('signName');

  signEl.textContent = CONFIG.signName;

  envelope.addEventListener('click', () => {
    envelope.classList.add('open');
    setTimeout(() => {
      envelope.style.display = 'none';
      content.classList.add('show');
      typewriter(textEl, CONFIG.letter);
    }, 700);
  });
}

function typewriter(el, text) {
  el.textContent = '';
  let i = 0;

  (function type() {
    if (i < text.length) {
      el.textContent += text.charAt(i++);
      setTimeout(type, 18);
    }
  })();
}

/* ---------- Сюрприз ---------- */
function initSurprise() {
  const btn = document.getElementById('surpriseBtn');
  const out = document.getElementById('surprise');
  let last = -1;

  btn.addEventListener('click', () => {
    let i;
    do {
      i = Math.floor(Math.random() * CONFIG.phrases.length);
    } while (i === last && CONFIG.phrases.length > 1);
    last = i;

    out.textContent = CONFIG.phrases[i];
    out.classList.remove('show');
    void out.offsetWidth;
    out.classList.add('show');
  });
}

/* ============================================
   СКРЫТАЯ ДЕБАГ-ПАНЕЛЬ
   ============================================ */
function initDebugPanel() {
  const panel = document.createElement('div');
  panel.id = 'debugPanel';
  panel.className = 'debug-panel';
  panel.innerHTML = `
    <div class="debug-header">
      <span>🐞 Дебаг-панель</span>
      <button class="debug-close" aria-label="Закрыть">✕</button>
    </div>
    <div class="debug-buttons">
      <button data-theme="">Обычная</button>
      <button data-theme="new-year">🎄 Новый год</button>
      <button data-theme="halloween">🎃 Хэллоуин</button>
      <button data-theme="birthday">🎂 День рождения</button>
    </div>
    <p class="debug-hint">Ctrl + Shift + Alt + D или 3 клика по ❤️</p>
  `;
  document.body.appendChild(panel);

  // Закрытие
  panel.querySelector('.debug-close').addEventListener('click', () => {
    panel.classList.remove('open');
  });

  // Переключение тем — делегирование (надёжнее)
  panel.addEventListener('click', (e) => {
    const btn = e.target.closest('.debug-buttons button');
    if (!btn) return;

    const theme = btn.getAttribute('data-theme') || '';
    applyTheme(theme);
  });

  // Горячая клавиша: Ctrl + Shift + Alt + D
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.altKey && (e.key === 'D' || e.key === 'd')) {
      e.preventDefault();
      panel.classList.toggle('open');
    }
  });

  // Тройной клик по сердечку
  const heart = document.querySelector('.big-heart');
  if (heart) {
    let clicks = 0;
    let timer = null;

    heart.addEventListener('click', () => {
      clicks++;
      clearTimeout(timer);
      timer = setTimeout(() => { clicks = 0; }, 600);

      if (clicks === 3) {
        clicks = 0;
        panel.classList.toggle('open');
      }
    });
  }
}

/* ---------- Применение темы ---------- */
function applyTheme(theme) {
  // Убираем все темы
  THEMES.forEach(t => document.body.classList.remove(t));

  // Включаем нужную
  if (theme) document.body.classList.add(theme);

  // Перезапускаем фон
  const container = document.getElementById('heartsBg');
  container.innerHTML = '';

  if (theme === 'halloween') {
    spawnFloating(container, ['🦇', '🕷️', '🕸️', '👻', '🎃', '🦇', '🕷️'], 700, 'snowflake', 14, 20);
  } else if (theme === 'new-year') {
    spawnFloating(container, ['❄', '❅', '❆', '✻', '✼', '❉'], 400, 'snowflake', 10, 20);
  } else if (theme === 'birthday') {
    spawnFloating(container, ['🎈', '🎉', '🎁', '✨', '🎂', '💖', '🎊'], 500, 'snowflake', 14, 20);
  } else {
    spawnFloating(container, ['❤', '💕', '💗', '♡'], 600, 'floating-heart', 12, 20);
  }

  // Подсвечиваем активную кнопку
  document.querySelectorAll('.debug-buttons button').forEach(b => {
    const t = b.getAttribute('data-theme') || '';
    b.classList.toggle('active', t === theme);
  });
}
