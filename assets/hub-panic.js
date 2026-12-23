(function () {
  const style = document.createElement('style');
  style.textContent = `
    #alt-panic {
      display: none; position: fixed; inset: 0; background: #f8fafc; color: #1e293b;
      z-index: 999999; font-family: system-ui, sans-serif; overflow-y: auto;
    }
    .alt-top { background: #2b303a; color: #fff; padding: 14px 32px; font-weight: 600; display: flex; justify-content: space-between; }
    .alt-body { max-width: 860px; margin: 30px auto; padding: 0 20px; line-height: 1.65; }
    .alt-body h1 { color: #0f172a; font-size: 1.6rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 8px; }
    .alt-code { background: #e2e8f0; padding: 10px 14px; border-radius: 6px; font-family: monospace; margin: 12px 0; }
  `;
  document.head.appendChild(style);

  const panic = document.createElement('div');
  panic.id = 'alt-panic';
  panic.innerHTML = `
    <div class="alt-top"><span>ALT Linux Documentation — Документация Альт Сервер 10</span><span>docs.altlinux.org</span></div>
    <div class="alt-body">
      <h1>Настройка сетевой подсистемы etcnet</h1>
      <p>Управление сетевыми интерфейсами в ОС Альт осуществляется с помощью подсистемы <b>etcnet</b>. Конфигурационные файлы располагаются в каталоге <code>/etc/net/ifaces/</code>.</p>
      <div class="alt-code"># Просмотр состояния сетевых интерфейсов<br>ip -br a<br>systemctl status network</div>
      <p>Для применения изменений после редактирования файлов <code>options</code>, <code>ipv4address</code> и <code>ipv4route</code> необходимо перезапустить службу сети.</p>
    </div>
  `;
  document.body.appendChild(panic);

  const origTitle = document.title;
  let panicOn = false;

  function togglePanic() {
    panicOn = !panicOn;
    panic.style.display = panicOn ? 'block' : 'none';
    document.title = panicOn ? 'Настройка сети etcnet — Документация ALT Linux' : origTitle;
  }

  const toolbar = document.getElementById('hubToolbar');
  if (toolbar) {
    const btn = document.createElement('button');
    btn.className = 'hub-btn';
    btn.style.cssText = 'border-color:rgba(251,191,36,0.4);color:var(--amber);';
    btn.textContent = '🛡 Скрыть (Esc)';
    btn.onclick = togglePanic;
    toolbar.appendChild(btn);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !document.getElementById('hub-palette')?.classList.contains('open')) {
      togglePanic();
    }
  });
})();
