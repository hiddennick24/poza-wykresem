// „Czy wytrzymałbyś tę bessę?” — liczy wynik w przeglądarce na danych z /dane/rynek.json (nasz serwer).
(() => {
  const box = document.querySelector('[data-bessa]');
  if (!box) return;
  const form = box.querySelector('form');
  const out = box.querySelector('.tool-out');
  const o = (k) => box.querySelector(`[data-o="${k}"]`);
  const L = window.PWLiczba, D = window.PWData, K = window.PWKrotko;
  const zl = (v) => L(Math.round(v)) + ' zł';
  const DZ = 864e5;
  let dane, wykres, tekst = '';

  function licz() {
    const kwota = Math.max(1, Number(form.kwota.value) || 0);
    const [r, m] = (form.miesiac.value || '2021-11').split('-').map(Number);
    const t0 = Date.parse(dane.start + 'T00:00:00Z');
    let i0 = Math.max(0, Math.round((Date.UTC(r, m - 1, 1) - t0) / DZ));
    const c = dane.pln;
    if (i0 >= c.length - 2) i0 = c.length - 2;
    const sztuk = kwota / c[i0];
    const xs = [], ys = [];
    let dno = i0, szczyt = c[i0], szczytI = i0, dd = 0, ddOd = i0, ddDo = i0, pod = 0, serie = 0, najdluzej = 0;
    for (let i = i0; i < c.length; i++) {
      const v = sztuk * c[i];
      xs.push(t0 + i * DZ); ys.push(v);
      if (c[i] < c[dno]) dno = i;
      if (c[i] > szczyt) { szczyt = c[i]; szczytI = i; }
      const spadek = 1 - c[i] / szczyt;
      if (spadek > dd) { dd = spadek; ddOd = szczytI; ddDo = i; }
      if (v < kwota) { pod++; serie++; najdluzej = Math.max(najdluzej, serie); } else serie = 0;
    }
    const wDnie = sztuk * c[dno], teraz = ys[ys.length - 1];
    const zmDno = wDnie / kwota - 1, zmTeraz = teraz / kwota - 1;
    const pr = (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + L(Math.abs(x * 100)) + '%';

    o('dno').textContent = zl(wDnie);
    o('dno-d').textContent = `${D(t0 + dno * DZ)} · ${pr(zmDno)}`;
    o('dd').textContent = '−' + L(dd * 100) + '%';
    o('dd-d').textContent = dd > 0 ? `${D(t0 + ddOd * DZ)} → ${D(t0 + ddDo * DZ)}` : 'bez spadku';
    o('pod').textContent = L(pod);
    o('pod-d').textContent = najdluzej ? `najdłużej ${L(najdluzej)} dni z rzędu` : 'ani jednego';
    o('dzis').textContent = zl(teraz);
    o('dzis-d').textContent = `${pr(zmTeraz)} · ${D(t0 + (c.length - 1) * DZ)}`;

    const mies = `${String(m).padStart(2, '0')}.${r}`;
    let werdykt;
    if (dd >= 0.6) werdykt = `Po drodze Twoje pieniądze straciłyby ${L(dd * 100)}% od szczytu. W takim momencie większość ludzi sprzedaje.`;
    else if (dd >= 0.3) werdykt = `Spadek o ${L(dd * 100)}% od szczytu. Bolesny, ale do przejścia — jeśli masz plan zapisany wcześniej.`;
    else werdykt = `Najgłębszy spadek po drodze: ${L(dd * 100)}%. Spokojniej niż w typowej bessie Bitcoina.`;
    box.querySelector('.tool-verdict').textContent = werdykt;
    tekst = `Gdybym kupił Bitcoina za ${zl(kwota)} w ${mies}, w najgorszym momencie miałbym ${zl(wDnie)} (${pr(zmDno)}), a od szczytu straciłbym ${L(dd * 100)}%. Wytrzymałbyś?`;
    box.querySelector('[data-x]').href = 'https://x.com/intent/post?text=' + encodeURIComponent(tekst + ' ' + location.origin + location.pathname);

    out.hidden = false;
    const cfg = {
      x: xs, y: ys, log: Math.max(...ys) / Math.min(...ys) > 40,
      fmtY: zl, fmtOs: K, fmtX: D,
      ref: { y: kwota, label: 'Twoja wpłata' },
      mark: { i: dno - i0, label: 'najgorszy moment' },
      tip: (i) => [D(xs[i]), zl(ys[i]), pr(ys[i] / kwota - 1)],
      opis: `Wartość zakupu od ${mies} do dziś. Najgorszy moment ${D(t0 + dno * DZ)}: ${zl(wDnie)}.`,
    };
    if (wykres) wykres.ustaw(cfg); else wykres = window.PWWykres(box.querySelector('[data-wykres]'), cfg);
  }

  form.addEventListener('submit', (e) => { e.preventDefault(); if (dane) licz(); });
  form.addEventListener('change', () => { if (dane) licz(); });
  box.querySelector('[data-kopiuj]').addEventListener('click', async () => {
    const info = box.querySelector('.tool-copied');
    try { await navigator.clipboard.writeText(tekst); info.textContent = 'Skopiowano.'; } catch { info.textContent = 'Nie udało się skopiować.'; }
  });

  fetch('/dane/rynek.json').then((r) => r.json()).then((j) => { dane = j.btc; licz(); })
    .catch(() => { box.querySelector('.tool-verdict').textContent = 'Nie udało się wczytać danych. Odśwież stronę.'; out.hidden = false; });
})();
