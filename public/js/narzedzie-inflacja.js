// Kalkulator inflacji (dane GUS i średnie kursy NBP są w atrybutach strony — bez zapytań do internetu).
(() => {
  const box = document.querySelector('[data-inflacja]');
  if (!box) return;
  const form = box.querySelector('form');
  const o = (k) => box.querySelector(`[data-o="${k}"]`);
  const L = window.PWLiczba;
  const mapa = (s) => Object.fromEntries(s.split(',').map((p) => p.split(':').map(Number)));
  const inf = mapa(box.dataset.inf);
  const usd = mapa(box.dataset.usd);
  const usdDzis = Number(box.dataset.usdDzis);
  const ostatni = Number(box.dataset.ostatni);
  const zl = (v) => L(v, v < 100 ? 2 : 0) + ' zł';
  let wykres;

  function licz() {
    const kwota = Math.max(0, Number(form.kwota.value) || 0);
    const rok = Number(form.rok.value);
    const xs = [rok], ys = [kwota];
    let f = 1;
    for (let r = rok + 1; r <= ostatni; r++) { f *= inf[r] / 100; xs.push(r); ys.push(kwota * f); }
    const trzeba = kwota * f;
    o('trzeba').textContent = zl(trzeba);
    o('trzeba-d').textContent = `w cenach z ${ostatni} r.`;
    o('szuflada').textContent = zl(kwota / f);
    o('szuflada-d').textContent = `tyle są warte w złotych z ${rok} r.`;
    o('wzrost').textContent = L((f - 1) * 100) + '%';
    o('wzrost-d').textContent = `${rok} → ${ostatni}`;
    const maUsd = usd[rok] && usdDzis;
    o('usd-box').hidden = !maUsd;
    if (maUsd) {
      const dzis = (kwota / usd[rok]) * usdDzis;
      o('usd').textContent = zl(dzis);
      o('usd-d').textContent = `${L(kwota / usd[rok])} USD po średnim kursie ${L(usd[rok], 4)} zł · ${dzis >= trzeba ? 'obroniły się' : 'nie obroniły się'}`;
    }
    box.querySelector('.tool-verdict').textContent = f > 1
      ? `${zl(kwota)} z ${rok} r. to dziś ${zl(trzeba)}. Trzymane w szufladzie straciły ${L((1 - 1 / f) * 100)}% siły nabywczej.`
      : `Od ${rok} r. ceny średnio nie wzrosły.`;
    box.querySelector('.tool-out').hidden = false;
    const cfg = {
      x: xs, y: ys, osX: 'rok-liczba', zero: false,
      fmtY: zl, fmtOs: (v) => window.PWKrotko(v), fmtX: String,
      ref: { y: kwota, label: `${zl(kwota)} w ${rok} r.` },
      tip: (i) => [String(xs[i]), zl(ys[i]), 'tyle trzeba, żeby kupić to samo'],
      opis: `Ile złotych trzeba mieć w kolejnych latach, żeby kupić to samo, co za ${zl(kwota)} w ${rok} r.`,
    };
    if (wykres) wykres.ustaw(cfg); else wykres = window.PWWykres(box.querySelector('[data-wykres]'), cfg);
  }
  form.addEventListener('submit', (e) => { e.preventDefault(); licz(); });
  form.addEventListener('change', licz);
  form.kwota.addEventListener('input', licz);
  licz();
})();
