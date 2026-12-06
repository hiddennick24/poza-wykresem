// „Siła złotego” — kwota w złotych przeliczona na dolary, euro albo Bitcoina (dane z /dane/rynek.json).
(() => {
  const box = document.querySelector('[data-sila]');
  if (!box) return;
  const form = box.querySelector('form');
  const o = (k) => box.querySelector(`[data-o="${k}"]`);
  const L = window.PWLiczba, D = window.PWData;
  const DZ = 864e5;
  const NAZWA = { usd: 'USD', eur: 'EUR', btc: 'BTC' };
  let dane, wykres, waluta = 'usd';

  const fmt = (v) => (waluta === 'btc' ? L(v, v < 0.01 ? 6 : v < 1 ? 4 : 2) : L(v, 0)) + ' ' + NAZWA[waluta];
  const fmtOs = (v) => (waluta === 'btc' ? L(v, v < 0.01 ? 4 : 2) : window.PWKrotko(v));

  function seria() {
    if (waluta === 'btc') return { start: dane.btc.start, kurs: dane.btc.pln };
    return { start: dane.kursy.start, kurs: dane.kursy[waluta] };
  }
  function licz() {
    const kwota = Math.max(1, Number(form.kwota.value) || 0);
    const { start, kurs } = seria();
    const t0 = Date.parse(start + 'T00:00:00Z');
    const xs = [], ys = [];
    for (let i = 0; i < kurs.length; i++) if (kurs[i] > 0) { xs.push(t0 + i * DZ); ys.push(kwota / kurs[i]); }
    const n = ys.length - 1;
    const wstecz = (dni) => Math.max(0, n - dni);
    const pr = (a, b) => { const x = a / b - 1; return (x > 0 ? '+' : x < 0 ? '−' : '') + L(Math.abs(x * 100)) + '%'; };
    const r1 = wstecz(365), r5 = wstecz(5 * 365);
    const r10 = wstecz(10 * 365);
    o('dzis').textContent = fmt(ys[n]);
    o('dzis-d').textContent = D(xs[n]);
    o('rok').textContent = fmt(ys[r1]);
    o('rok-d').textContent = `${D(xs[r1])} · dziś ${pr(ys[n], ys[r1])}`;
    o('piec').textContent = fmt(ys[r5]);
    o('piec-d').textContent = `${D(xs[r5])} · dziś ${pr(ys[n], ys[r5])}`;
    o('max').textContent = fmt(ys[r10]);
    o('max-d').textContent = `${D(xs[r10])} · dziś ${pr(ys[n], ys[r10])}`;
    const kw = L(kwota) + ' zł';
    box.querySelector('.tool-verdict').textContent = ys[n] >= ys[r5]
      ? `Za ${kw} kupisz dziś ${fmt(ys[n])} — więcej niż 5 lat temu (${pr(ys[n], ys[r5])}).`
      : `Za ${kw} kupisz dziś ${fmt(ys[n])} — mniej niż 5 lat temu (${pr(ys[n], ys[r5])}).`;
    box.querySelector('.tool-out').hidden = false;
    const cfg = {
      x: xs, y: ys, log: waluta === 'btc', fmtY: fmt, fmtOs, fmtX: D,
      tip: (i) => [D(xs[i]), fmt(ys[i])],
      opis: `Ile ${NAZWA[waluta]} można było kupić za ${kw} w kolejnych dniach. Dziś: ${fmt(ys[n])}.`,
    };
    if (wykres) wykres.ustaw(cfg); else wykres = window.PWWykres(box.querySelector('[data-wykres]'), cfg);
  }

  box.querySelectorAll('[data-w]').forEach((b) => b.addEventListener('click', () => {
    waluta = b.dataset.w;
    box.querySelectorAll('[data-w]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    if (dane) licz();
  }));
  form.addEventListener('submit', (e) => { e.preventDefault(); if (dane) licz(); });
  form.kwota.addEventListener('input', () => { if (dane) licz(); });
  fetch('/dane/rynek.json').then((r) => r.json()).then((j) => { dane = j; licz(); })
    .catch(() => { box.querySelector('.tool-verdict').textContent = 'Nie udało się wczytać danych. Odśwież stronę.'; box.querySelector('.tool-out').hidden = false; });
})();
