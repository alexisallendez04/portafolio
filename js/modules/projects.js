/* =========================================================
   Trabajos — pestañas accesibles y capturas faltantes
   ========================================================= */

export function initProjects() {
  const tabs = Array.from(document.querySelectorAll('.work-tab'));
  if (!tabs.length) return;
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));

  function selectTab(index, { focus = false } = {}) {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
    });
    if (focus) tabs[index].focus();
  }

  // Abrir el caso que venga en la URL (#caso-jose), si existe
  const fromHash = panels.findIndex((p) => p && '#' + p.id === location.hash);
  selectTab(fromHash >= 0 ? fromHash : 0);

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      selectTab(i);
      history.replaceState(null, '', '#' + panels[i].id);
      // En celular, llevar la vista al caso abierto
      if (window.matchMedia('(max-width: 900px)').matches) {
        panels[i].scrollIntoView({ block: 'start' });
      }
    });
    tab.addEventListener('keydown', (e) => {
      const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
      if (e.key in keys) {
        e.preventDefault();
        selectTab((i + keys[e.key] + tabs.length) % tabs.length, { focus: true });
      } else if (e.key === 'Home') {
        e.preventDefault(); selectTab(0, { focus: true });
      } else if (e.key === 'End') {
        e.preventDefault(); selectTab(tabs.length - 1, { focus: true });
      }
    });
  });

  // Imágenes de casos que todavía no existen
  document.querySelectorAll('.case-shot img').forEach((img) => {
    img.addEventListener('error', () => {
      img.style.display = 'none';
      img.closest('.case-shot').style.minHeight = '280px';
    }, { once: true });
  });
}
