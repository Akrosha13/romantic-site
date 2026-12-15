// ============================================
//  ЛОГИКА САЙТА
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const isNewYear  = checkNewYearSeason();
  const isHalloween = checkHalloweenSeason();

  if (isNewYear)  document.body.classList.add('new-year');
  if (isHalloween) document.body.classList.add('halloween');

  initNav();
  initFloating(isNewYear, isHalloween);
  initHome();
  initTimeline();
  initCompliments();
  initLetter();
  initSurprise();
});

/* ---------- Новогодний сезон (15 дек — 15 янв) ---------- */
function checkNewYearSeason() {
  const now = new Date();
  const m = now.getMonth();
  const d = now.getDate();
  return (m === 11 && d >= 15) || (m === 0 && d <= 15);
}

/* ---------- Хэллоуинский сезон (25 окт — 2 ноя) ---------- */
function checkHalloweenSeason() {
  const now = new Date();
  const m = now.getMonth(); // 9 = октябрь, 10 = ноябрь
  const d = now.getDate();
  return (m === 9 && d >= 25) || (m === 10 && d <= 2);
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

/* ---------- Фон: сердечки / снежинки / летучие мыши ---------- */
function initFloating(isNewYear, isHalloween) {
  const container = document.getElementById('heartsBg');

  if (isHalloween) {
    const symbols = ['🦇', '🕷️', '🕸️', '👻', '🎃', '🦇', '🕷️'];

    function createSpooky() {
      const el = document.createElement('div');
      el.className   = 'snowflake'; // используем тот же класс для падения
      el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      el.style.left     = Math.random() * 100 + 'vw';
      el.style.fontSize = (14 + Math.random() * 20) + 'px';
      el.style.opacity  = 0.35 + Math.random() * 0.5;

      const duration = 7 + Math.random() * 7;
      el.style.animationDuration = duration + 's';

      container.appendChild(el);
      setTimeout(() => el.remove(), duration * 1000);
    }

    setInterval(createSpooky, 700);
    createSpooky();
    return;
  }

  if (isNewYear) {
    const symbols = ['❄', '❅', '❆', '✻', '✼', '❉'];

    function createSnowflake() {
      const el = document.createElement('div');
      el.className   = 'snowflake';
      el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      el.style.left     = Math.random() * 100 + 'vw';
      el.style.fontSize = (10 + Math.random() * 20) + 'px';
      el.style.opacity  = 0.35 + Math.random() * 0.5;

      const duration = 6 + Math.random() * 8;
      el.style.animationDuration = duration + 's';

      container.appendChild(el);
      setTimeout(() => el.remove(), duration * 1000);
    }

    setInterval(createSnowflake, 400);
    createSnowflake();
    return;
  }

  // Обычные сердечки
  const symbols = ['❤', '💕', '💗', '♡'];

  function createHeart() {
    const el = document.createElement('div');
    el.className   = 'floating-heart';
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left     = Math.random() * 100 + 'vw';
    el.style.fontSize = (12 + Math.random() * 20) + 'px';

    const duration = 7 + Math.random() * 7;
    el.style.animationDuration = duration + 's';

    container.appendChild(el);
    setTimeout(() => el.remove(), duration * 1000);
  }

  setInterval(createHeart, 600);
  createHeart();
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
