(function () {
  const style = document.createElement('style');
  style.textContent = `
    .hub-toolbar {
      display: flex; flex-wrap: wrap; gap: 8px; align-items: center;
      background: #050806; border: 1px dashed #1b7a34;
      padding: 8px 12px; margin-bottom: 18px;
      position: sticky; top: 8px; z-index: 90;
    }
    .hub-search {
      flex: 1; min-width: 200px; background: #000; border: 1px solid #1b7a34;
      color: #33ff66; padding: 6px 10px; font-size: 0.85rem; outline: none;
    }
    .hub-search:focus { border-color: #ffb000; }
    .hub-btn {
      background: #000; border: 1px solid #1b7a34; color: #33ff66;
      padding: 6px 10px; font-size: 0.8rem; cursor: pointer;
    }
    .hub-btn:hover { border-color: #ffb000; color: #ffb000; }
    body.compact-aside aside { transform: translateX(-100%); }
    body.compact-aside main { margin-left: 0; max-width: 100%; }
  `;
  document.head.appendChild(style);

  const main = document.querySelector('main');
  if (!main) return;

  const toolbar = document.createElement('div');
  toolbar.className = 'hub-toolbar';
  toolbar.id = 'hubToolbar';
  toolbar.innerHTML = `
    <span style="color:#ffb000;font-weight:bold;">tty0$</span>
    <input type="text" class="hub-search" id="hubPageSearch" placeholder="grep -i 'поиск по странице' (нажмите /)...">
    <button class="hub-btn" id="hubToggleAside" title="Клавиша B">[ МЕНЮ ]</button>
  `;
  main.insertBefore(toolbar, main.firstChild);

  const searchInput = document.getElementById('hubPageSearch');
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    document.querySelectorAll('main .card').forEach(card => {
      card.style.display = (!q || card.innerText.toLowerCase().includes(q)) ? '' : 'none';
    });
  });

  document.getElementById('hubToggleAside').addEventListener('click', () => {
    document.body.classList.toggle('compact-aside');
  });

  document.addEventListener('keydown', (e) => {
    const isTyping = ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName);
    if (!isTyping && e.key === '/') { e.preventDefault(); searchInput.focus(); }
    if (!isTyping && e.key.toLowerCase() === 'b') { document.body.classList.toggle('compact-aside'); }
  });
})();
