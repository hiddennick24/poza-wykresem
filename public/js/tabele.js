// Tabele w artykułach: przewijany kontener, kolumny liczbowe wyrównane do prawej,
// sortowanie po kliknięciu w nagłówek i podpowiedź „przesuń w bok” na wąskim ekranie.
(() => {
  const tables = document.querySelectorAll('.prose table');
  if (!tables.length) return;

  // Tekst komórki do pierwszego <br> (druga linia to zwykle data albo dopisek).
  const firstLine = (cell) => {
    let out = '';
    for (const n of cell.childNodes) {
      if (n.nodeName === 'BR') break;
      out += n.textContent;
    }
    return out.replace(/[\s  ]+/g, ' ').trim();
  };
  const PREFIX = /^(?:co najmniej |ok\. |około |dotąd |ponad )?[−\-+~≈]?\s?\d/i;
  const NUM = /^(?:co najmniej |ok\. |około |dotąd |ponad )?[−\-+~≈]?\s?\d[\d\s.,]*\s?(?:%|\$|zł|dni|dzień|lat|lata|rok|mies\.?|miesięcy|pkt|x|razy)?\+?$/i;
  const isNumeric = (t) => t !== '' && (NUM.test(t) || /^(trwa|—|-|–|brak)$/i.test(t));

  const key = (cell) => {
    const t = cell ? firstLine(cell) : '';
    const d = t.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})/);
    if (d) return { n: Date.UTC(+d[3], +d[2] - 1, +d[1]) };
    if (PREFIX.test(t)) {
      const m = t.replace(/\s/g, '').match(/[−\-+]?\d+(?:[.,]\d+)?/);
      if (m) return { n: parseFloat(m[0].replace('−', '-').replace(',', '.')) };
    }
    return { s: t.toLocaleLowerCase('pl') };
  };
  const cmp = (a, b) => {
    if ('n' in a && 'n' in b) return a.n - b.n;
    if ('n' in a) return -1;
    if ('n' in b) return 1;
    return a.s.localeCompare(b.s, 'pl');
  };

  const wraps = [...tables].map((table) => {
    const wrap = document.createElement('div');
    wrap.className = 'tabela';
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('tabindex', '0');
    wrap.setAttribute('aria-label', 'Tabela');
    table.parentNode.insertBefore(wrap, table);
    wrap.appendChild(table);

    const tbody = table.tBodies[0];
    const body = tbody ? [...tbody.rows] : [];
    const all = [...table.rows];
    const cols = Math.max(0, ...all.map((r) => r.cells.length));
    for (let i = 1; i < cols && body.length; i++) {
      const texts = body.map((r) => (r.cells[i] ? firstLine(r.cells[i]) : ''));
      if (!texts.some((t) => /\d/.test(t)) || !texts.every(isNumeric)) continue;
      all.forEach((r) => { if (r.cells[i]) { r.cells[i].classList.add('num'); r.cells[i].removeAttribute('align'); r.cells[i].style.textAlign = ''; } });
    }

    // Sortowanie: tylko gdy są co najmniej 3 wiersze danych i jest kolumna z liczbami.
    const heads = table.querySelectorAll('thead th');
    if (body.length >= 3 && heads.length && table.querySelector('td.num')) {
      heads.forEach((th, col) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tabela-btn';
        btn.title = 'Sortuj według tej kolumny';
        while (th.firstChild) btn.appendChild(th.firstChild);
        const ico = document.createElement('span');
        ico.className = 'tabela-ico';
        ico.setAttribute('aria-hidden', 'true');
        btn.appendChild(ico);
        th.appendChild(btn);
        btn.addEventListener('click', () => {
          const dir = th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
          heads.forEach((h) => h.removeAttribute('aria-sort'));
          th.setAttribute('aria-sort', dir);
          const rows = [...tbody.rows].map((r, i) => ({ r, i, k: key(r.cells[col]) }));
          rows.sort((a, b) => (dir === 'ascending' ? cmp(a.k, b.k) : cmp(b.k, a.k)) || a.i - b.i);
          rows.forEach(({ r }) => tbody.appendChild(r));
        });
      });
    }
    return wrap;
  });

  const fit = () => wraps.forEach((w) => w.classList.toggle('tabela-szeroka', w.scrollWidth > w.clientWidth + 2));
  fit();
  window.addEventListener('resize', fit, { passive: true });
})();
