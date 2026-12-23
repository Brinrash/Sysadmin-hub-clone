(function () {
  if (window.location.pathname.includes('/admin/')) return;

  const CFG_KEY = 'exam_hub_guard_cfg';
  const LOG_KEY = 'exam_hub_guard_logs';
  const defaultCfg = { pin: '2027', mode: 'auto', blockCopy: false, blockButtons: false, blockDevtools: false, blockPanic: false, trackBlur: false };

  function getCfg() {
    try { return Object.assign({}, defaultCfg, JSON.parse(localStorage.getItem(CFG_KEY) || '{}')); }
    catch (e) { return Object.assign({}, defaultCfg); }
  }

  function addLog(msg) {
    try {
      const logs = JSON.parse(localStorage.getItem(LOG_KEY) || '[]');
      logs.unshift({ time: new Date().toLocaleTimeString('ru-RU'), msg, page: window.location.pathname });
      if (logs.length > 50) logs.length = 50;
      localStorage.setItem(LOG_KEY, JSON.stringify(logs));
    } catch (e) {}
  }

  const style = document.createElement('style');
  style.textContent = `
    body.guard-copy, body.guard-copy * { -webkit-user-select: none !important; -moz-user-select: none !important; user-select: none !important; }
    body.guard-copy input, body.guard-copy textarea,
    body.guard-allow, body.guard-allow * { -webkit-user-select: text !important; -moz-user-select: text !important; user-select: text !important; }
    body.guard-buttons .btn-cp { opacity: 0.3 !important; pointer-events: none !important; filter: grayscale(1) !important; }
    .ascii-admin-box { margin-top: 18px; padding: 10px; border: 1px dashed #1b7a34; background: #050806; font-size: 0.76rem; }
    .ascii-admin-box a { color: #33ff66; text-decoration: none; display: block; }
    .ascii-admin-box a:hover { color: #ffb000; }
  `;
  document.head.appendChild(style);

  let isGuardActive = false;
  let cfg = getCfg();
  let keyBuffer = '';

  function openAdmin() {
    window.location.href = '/admin/index.html';
  }

  function syncState() {
    cfg = getCfg();
    // В локальной учебной копии копирование — штатная функция шпаргалок.
    // Не блокируем выделение, Ctrl+C и кнопки копирования даже при старых
    // настройках localStorage, сохранённых в исходном портале.
    cfg.blockCopy = false;
    cfg.blockButtons = false;
    isGuardActive = cfg.mode === 'on' ? true : cfg.mode === 'off' ? false : window.location.pathname.includes('/exam/');

    const copyBlocked = false;
    if (document.body) {
      document.body.classList.toggle('guard-copy', copyBlocked);
      document.body.classList.toggle('guard-allow', !copyBlocked);
      document.body.classList.toggle('guard-buttons', isGuardActive && cfg.blockButtons);
    }

    const toolbar = document.getElementById('hubToolbar');
    if (toolbar) {
      toolbar.querySelectorAll('button').forEach((b) => {
        if (b.textContent.includes('Скрыть')) b.style.display = (isGuardActive && cfg.blockPanic) ? 'none' : '';
      });
    }
  }

  document.addEventListener('click', (e) => {
    if (isGuardActive && cfg.blockButtons && e.target.closest('.btn-cp')) {
      e.preventDefault();
      e.stopImmediatePropagation();
      addLog('Клик по заблокированной кнопке Копировать');
    }
  }, true);

  ['copy', 'cut', 'contextmenu', 'dragstart', 'selectstart'].forEach((evt) => {
    document.addEventListener(evt, (e) => {
      if (!isGuardActive || !cfg.blockCopy) return;
      if (e.target && e.target.matches && e.target.matches('input, textarea')) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (evt === 'copy') addLog('Попытка скопировать текст');
    }, true);
  });

  document.addEventListener('keydown', (e) => {
    if ((e.altKey && e.shiftKey && e.code === 'KeyE') || (e.ctrlKey && e.altKey && e.code === 'KeyE')) {
      e.preventDefault();
      openAdmin();
      return;
    }

    const isTyping = document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName);
    if (!isTyping && e.key.length === 1) {
      keyBuffer = (keyBuffer + e.key.toLowerCase()).slice(-5);
      if (keyBuffer === 'admin' || keyBuffer === 'фвьшт') {
        openAdmin();
        return;
      }
    }

    if (!isGuardActive) return;
    if (e.key === 'Escape' && cfg.blockPanic) { e.stopImmediatePropagation(); return; }

    const isCtrl = e.ctrlKey || e.metaKey;
    if (cfg.blockCopy && isCtrl && ['KeyC', 'KeyX', 'KeyA'].includes(e.code) && !isTyping) {
      e.preventDefault();
      e.stopImmediatePropagation();
      addLog('Нажатие Ctrl+' + e.code.replace('Key', ''));
    }
    if (cfg.blockDevtools && ((isCtrl && ['KeyU', 'KeyS', 'KeyP'].includes(e.code)) || e.code === 'F12' || (isCtrl && e.shiftKey && ['KeyI', 'KeyJ', 'KeyC'].includes(e.code)))) {
      e.preventDefault();
      e.stopImmediatePropagation();
      addLog('Попытка открыть DevTools/код');
    }
  }, true);

  document.addEventListener('visibilitychange', () => {
    if (isGuardActive && cfg.trackBlur && document.hidden) addLog('Переключение вкладки или сворачивание окна');
  });

  window.addEventListener('DOMContentLoaded', () => {
    const aside = document.querySelector('aside');
    if (aside && !document.querySelector('.ascii-admin-box')) {
      const box = document.createElement('div');
      box.className = 'ascii-admin-box';
      box.innerHTML = `<div style="color:#1b7a34;">+-[ TEACHER_TTY ]-+</div><a href="/admin/index.html">&gt; ./admin_guard.sh</a><div style="color:#1b7a34;">+-----------------+</div>`;
      aside.appendChild(box);
    }
    syncState();
  });

  window.addEventListener('storage', (e) => { if (e.key === CFG_KEY) syncState(); });
  syncState();
})();
