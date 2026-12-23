(function () {
  const style = document.createElement('style');
  style.textContent = `
    #hub-palette {
      display: none; position: fixed; inset: 0; background: rgba(0, 0, 0, 0.88);
      z-index: 9999; align-items: flex-start; justify-content: center; padding-top: 12vh;
      backdrop-filter: blur(6px);
    }
    #hub-palette.open { display: flex; }
    .hub-pal-box {
      width: 92%; max-width: 520px; background: #050806; border: 1px solid var(--accent);
      border-radius: 14px; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.6);
    }
    .hub-pal-box input {
      width: 100%; padding: 14px 16px; background: transparent; border: none;
      border-bottom: 1px solid var(--border); color: #fff; font-size: 1rem; outline: none;
    }
    .hub-pal-list a {
      display: block; padding: 11px 16px; color: var(--text); text-decoration: none;
      border-bottom: 1px solid rgba(56,189,248,0.08); font-size: 0.9rem;
    }
    .hub-pal-list a:hover { background: rgba(56,189,248,0.15); color: var(--accent); }
  `;
  document.head.appendChild(style);

  const pal = document.createElement('div');
  pal.id = 'hub-palette';
  pal.innerHTML = `
    <div class="hub-pal-box">
      <input type="text" id="hubPalInput" placeholder="Куда перейти? (Модуль 1, Модуль 2, Таблицы, Скрипты...)">
      <div class="hub-pal-list">
        <a href="/index.html">🗺 Главная: Схема и регламент</a>
        <a href="/tables/index.html">📊 Таблицы IP и DNS</a>
        <a href="/module1/exam/index.html">⚡ Модуль 1: Экзамен (шпаргалка)</a>
        <a href="/module1/trenazher/index.html">🎓 Модуль 1: Тренажёр</a>
        <a href="/module2/exam/index.html">⚡ Модуль 2: Экзамен (Сервисы)</a>
        <a href="/module2/trenazher/index.html">🎓 Модуль 2: Тренажёр (Сервисы)</a>
        <a href="/module3/exam/index.html">⚡ Модуль 3: Экзамен (Безопасность)</a>
        <a href="/module3/trenazher/index.html">🎓 Модуль 3: Тренажёр (Безопасность)</a>
        <a href="/debug/index.html">🩺 Диагностика и проверка</a>
        <a href="/scripts/index.html">📜 Скрипты стендов</a>
      </div>
    </div>
  `;
  document.body.appendChild(pal);

  const palInput = document.getElementById('hubPalInput');
  palInput.addEventListener('input', () => {
    const q = palInput.value.toLowerCase();
    pal.querySelectorAll('a').forEach(a => {
      a.style.display = a.innerText.toLowerCase().includes(q) ? 'block' : 'none';
    });
  });
  pal.addEventListener('click', (e) => { if (e.target === pal) pal.classList.remove('open'); });

  const toolbar = document.getElementById('hubToolbar');
  if (toolbar) {
    const btn = document.createElement('button');
    btn.className = 'hub-btn';
    btn.textContent = '⚡ Разделы (Ctrl+K)';
    btn.onclick = () => { pal.classList.add('open'); palInput.focus(); };
    toolbar.appendChild(btn);
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      pal.classList.toggle('open');
      if (pal.classList.contains('open')) palInput.focus();
    }
    if (e.key === 'Escape' && pal.classList.contains('open')) {
      pal.classList.remove('open');
    }
  });
})();
