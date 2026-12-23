(function () {
  const style = document.createElement('style');
  style.textContent = `
    .hub-done-toggle {
      float: right; display: inline-flex; align-items: center; gap: 6px;
      font-size: 0.78rem; color: var(--muted); cursor: pointer; user-select: none;
      background: rgba(7, 11, 20, 0.6); padding: 4px 10px; border-radius: 6px; border: 1px solid var(--border);
    }
    .card.is-done { border-color: rgba(74, 222, 128, 0.45); opacity: 0.72; }
    .card.is-done .hub-done-toggle { color: var(--green); border-color: var(--green); }
  `;
  document.head.appendChild(style);

  const pageKey = 'hub_done_' + location.pathname;
  let doneState = JSON.parse(localStorage.getItem(pageKey) || '{}');

  document.querySelectorAll('main .card').forEach((card, idx) => {
    const id = 'card_' + idx;
    const toggle = document.createElement('label');
    toggle.className = 'hub-done-toggle';
    toggle.innerHTML = `<input type="checkbox" ${doneState[id] ? 'checked' : ''}> Настроено`;
    if (doneState[id]) card.classList.add('is-done');

    toggle.querySelector('input').addEventListener('change', (e) => {
      doneState[id] = e.target.checked;
      card.classList.toggle('is-done', e.target.checked);
      localStorage.setItem(pageKey, JSON.stringify(doneState));
    });
    card.insertBefore(toggle, card.firstChild);
  });

  const toolbar = document.getElementById('hubToolbar');
  if (toolbar) {
    const btn = document.createElement('button');
    btn.className = 'hub-btn';
    btn.textContent = '↺ Сброс галочек';
    btn.onclick = () => { localStorage.removeItem(pageKey); location.reload(); };
    toolbar.appendChild(btn);
  }

  window.cp = async function (btn) {
    const head = btn.closest('.c-head');
    const pre = head ? head.nextElementSibling : btn.parentElement.querySelector('pre');
    if (!pre) return;
    const value = pre.innerText || pre.textContent || '';
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
        copied = true;
      }
    } catch (e) { /* use legacy fallback below */ }
    if (!copied) {
      const field = document.createElement('textarea');
      field.value = value;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      field.style.pointerEvents = 'none';
      document.body.appendChild(field);
      field.select();
      try { copied = document.execCommand('copy'); } catch (e) { copied = false; }
      field.remove();
    }
    const old = btn.textContent;
    btn.textContent = copied ? 'Скопировано ✓' : 'Не удалось';
    btn.classList.toggle('ok', copied);
    setTimeout(() => { btn.textContent = old; btn.classList.remove('ok'); }, 1500);
  };
})();
