// Wykres strachu i chciwości na stronie głównej: najechanie myszką, przesunięcie palcem
// albo strzałki na klawiaturze pokazują wynik z wybranego tygodnia. Bez zapytań do internetu.
(() => {
  const box = document.querySelector('[data-fg]');
  if (!box) return;
  const v = box.dataset.v.split(',').map(Number);
  const n = v.length;
  const koniec = new Date(box.dataset.end + 'T00:00:00Z');
  const rokStart = box.dataset.startYear;
  const plot = box.querySelector('.fg-plot');
  const num = box.querySelector('.fg-num');
  const label = box.querySelector('.fg-label');
  const date = box.querySelector('.fg-date');
  const rank = box.querySelector('.fg-rank');
  const hair = box.querySelector('.fg-hair');
  const dots = box.querySelectorAll('.fg-dot, .fg-halo');
  const NAZWY = { xf: 'Skrajny strach', f: 'Strach', n: 'Neutralnie', g: 'Chciwość', xg: 'Skrajna chciwość' };
  const strefa = (x) => (x <= 25 ? 'xf' : x <= 46 ? 'f' : x <= 54 ? 'n' : x <= 75 ? 'g' : 'xg');
  const dd = (x) => String(x).padStart(2, '0');
  const fmt = (d) => `${dd(d.getUTCDate())}.${dd(d.getUTCMonth() + 1)}.${d.getUTCFullYear()}`;
  const dataPunktu = (i) => {
    const k = n - 1 - i;
    return new Date(koniec.getTime() - (k === 0 ? 0 : 1 + 7 * (k - 1)) * 86400000);
  };
  // Rozkład dziennych wyników: ile dni miało wartość 0, 1, … 100.
  const ileDni = box.dataset.h.split(',').map(Number);
  const wszystkie = ileDni.reduce((a, b) => a + b, 0);
  const zdanieNizej = (x) => {
    // Przy chciwości liczymy, jak rzadko było wyżej; przy strachu i środku skali — jak rzadko niżej.
    const gora = x >= 55;
    const ile = gora ? ileDni.slice(x + 1).reduce((a, b) => a + b, 0) : ileDni.slice(0, x).reduce((a, b) => a + b, 0);
    const slowo = gora ? 'Wyżej' : 'Niżej';
    if (ile === 0) return `${gora ? 'Najwyżej' : 'Najniżej'} od ${rokStart} r.`;
    const p = Math.round((ile / wszystkie) * 100);
    if (p < 1) return `${slowo} było tylko przez ${ile} ${ile === 1 ? 'dzień' : 'dni'} od ${rokStart} r.`;
    return `${slowo} było ${p < 20 ? 'tylko ' : ''}w ${p}% dni od ${rokStart} r.`;
  };

  // Etykiety lat pod wykresem (pozycję liczymy tutaj, bo strona nie pozwala na style w treści).
  box.querySelectorAll('.fg-years span').forEach((s) => { s.style.left = (Number(s.dataset.x) * 100) + '%'; });
  box.classList.add('fg-js');

  let biezacy = n - 1;
  const pokaz = (i) => {
    i = Math.max(0, Math.min(n - 1, i));
    biezacy = i;
    const x = ((i / (n - 1)) * 1000).toFixed(1);
    const y = ((100 - v[i]) * 4).toFixed(1);
    hair.setAttribute('x1', x); hair.setAttribute('x2', x);
    dots.forEach((d) => { d.setAttribute('x1', x); d.setAttribute('x2', x); d.setAttribute('y1', y); d.setAttribute('y2', y); });
    const z = strefa(v[i]);
    const ostatni = i === n - 1;
    box.dataset.zone = z;
    num.textContent = v[i];
    label.textContent = NAZWY[z];
    date.textContent = ostatni ? `Dziś · ${fmt(koniec)}` : `Tydzień do ${fmt(dataPunktu(i))}`;
    rank.textContent = zdanieNizej(v[i]);
    plot.setAttribute('aria-valuenow', String(v[i]));
    plot.setAttribute('aria-valuetext', `${v[i]} na 100, ${NAZWY[z].toLowerCase()}, ${ostatni ? fmt(koniec) : 'tydzień do ' + fmt(dataPunktu(i))}`);
    box.classList.toggle('fg-past', !ostatni);
  };
  const zPozycji = (e) => {
    const r = plot.getBoundingClientRect();
    return Math.round(((e.clientX - r.left) / r.width) * (n - 1));
  };

  plot.addEventListener('pointermove', (e) => { box.classList.add('fg-active'); pokaz(zPozycji(e)); });
  plot.addEventListener('pointerdown', (e) => { box.classList.add('fg-active'); pokaz(zPozycji(e)); });
  plot.addEventListener('pointerleave', () => {
    if (document.activeElement === plot) return;
    box.classList.remove('fg-active');
    pokaz(n - 1);
  });
  plot.addEventListener('blur', () => { box.classList.remove('fg-active'); pokaz(n - 1); });
  plot.addEventListener('keydown', (e) => {
    const krok = { ArrowLeft: -1, ArrowRight: 1, ArrowDown: -1, ArrowUp: 1, PageDown: -52, PageUp: 52 }[e.key];
    if (krok !== undefined) pokaz(biezacy + krok);
    else if (e.key === 'Home') pokaz(0);
    else if (e.key === 'End') pokaz(n - 1);
    else return;
    e.preventDefault();
    box.classList.add('fg-active');
  });
})();
