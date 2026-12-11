// Menu mobilne: otwieranie/zamykanie przyciskiem ☰, po kliknięciu linku i klawiszem Escape.
(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-header nav');
  if (!toggle || !nav) return;
  const setOpen = (open) => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
  };
  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); toggle.focus(); }
  });
})();

// Telefon: lista narzędzi w menu rozwija się po dotknięciu strzałki ▾ obok „Narzędzia”.
(() => {
  const drop = document.querySelector('.nav-drop');
  const btn = drop && drop.querySelector('.nav-drop-btn');
  if (!btn) return;
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = !drop.classList.contains('open');
    drop.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Zwiń listę narzędzi' : 'Pokaż listę narzędzi');
  });
})();
