// Wspólny wykres liniowy dla narzędzi: jedna seria, cienka linia, delikatna siatka,
// celownik z podpowiedzią po najechaniu / dotknięciu, strzałki na klawiaturze.
// Bez stylów w treści strony (zabezpieczenie CSP): kształty to atrybuty SVG,
// a podpowiedź ustawiamy przez element.style (to jest dozwolone).
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  const MIES = ['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru'];

  // Ładne podziałki osi Y.
  function podzialki(min, max, ile, log) {
    if (log) {
      const out = [];
      const a = Math.floor(Math.log10(min));
      const b = Math.ceil(Math.log10(max));
      const kroki = b - a > 4 ? [1] : b - a > 2 ? [1, 3] : [1, 2, 5];
      for (let p = a; p <= b; p++) for (const k of kroki) { const v = k * 10 ** p; if (v >= min && v <= max) out.push(v); }
      return out;
    }
    const zakres = max - min || 1;
    const krok0 = zakres / ile;
    const pot = 10 ** Math.floor(Math.log10(krok0));
    const krok = [1, 2, 2.5, 5, 10].map((m) => m * pot).find((k) => k >= krok0) || krok0;
    const out = [];
    for (let v = Math.ceil(min / krok) * krok; v <= max + 1e-9; v += krok) out.push(+v.toFixed(10));
    return out;
  }

  window.PWWykres = function (host, cfg) {
    host.classList.add('wk');
    host.textContent = '';
    if (!host.hasAttribute('tabindex')) host.setAttribute('tabindex', '0');
    host.setAttribute('role', 'img');
    const svg = el('svg', { class: 'wk-svg', 'aria-hidden': 'true' }, host);
    const tip = document.createElement('div');
    tip.className = 'wk-tip';
    tip.setAttribute('aria-hidden', 'true');
    host.appendChild(tip);
    const live = document.createElement('span');
    live.className = 'wk-sr';
    live.setAttribute('aria-live', 'polite');
    host.appendChild(live);

    let c = cfg, W = 0, H = 0, sx, sy, pad, aktywny = -1, dot, hair;

    function rysuj() {
      W = host.clientWidth;
      H = host.clientHeight;
      if (!W || !H || !c.y.length) return;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.textContent = '';
      const ys = c.y.filter((v) => v != null && isFinite(v) && (!c.log || v > 0));
      let min = Math.min(...ys), max = Math.max(...ys);
      if (c.ref) { min = Math.min(min, c.ref.y); max = Math.max(max, c.ref.y); }
      if (c.zero && !c.log) min = Math.min(0, min);
      const log = !!c.log;
      if (log) { min *= c.mark ? 0.7 : 0.85; max *= 1.15; } else { const m = (max - min) * 0.08 || 1; max += m; if (!c.zero) min -= c.mark ? m * 1.6 : m; }
      const ticks = podzialki(min, max, H < 260 ? 3 : 4, log);
      const fY = c.fmtOs || c.fmtY;
      const szer = Math.max(...ticks.map((t) => fY(t).length)) * 6.6 + 10;
      pad = { l: Math.max(36, szer), r: 14, t: 14, b: 26 };
      const iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
      const x0 = c.x[0], x1 = c.x[c.x.length - 1] || x0 + 1;
      sx = (x) => pad.l + ((x - x0) / (x1 - x0 || 1)) * iw;
      const tr = (v) => (log ? Math.log10(v) : v);
      const a = tr(min), b = tr(max);
      sy = (v) => pad.t + ih - ((tr(v) - a) / (b - a || 1)) * ih;

      const g = el('g', { class: 'wk-grid' }, svg);
      for (const t of ticks) {
        el('line', { x1: pad.l, x2: W - pad.r, y1: sy(t), y2: sy(t) }, g);
        el('text', { x: pad.l - 8, y: sy(t) + 4, 'text-anchor': 'end', class: 'wk-ax' }, g).textContent = fY(t);
      }
      // Oś X: lata (albo miesiące przy krótkim zakresie), tak gęsto, jak się mieszczą.
      const lata = [];
      const dl = (x1 - x0) / 864e5;
      if (c.osX === 'rok-liczba') {
        for (let r = Math.ceil(x0); r <= x1; r++) lata.push([r, String(r)]);
      } else if (dl > 500) {
        for (let r = new Date(x0).getUTCFullYear() + 1; Date.UTC(r, 0, 1) <= x1; r++) lata.push([Date.UTC(r, 0, 1), String(r)]);
      } else {
        const d = new Date(x0);
        for (let m = d.getUTCMonth() + 1, r = d.getUTCFullYear(); Date.UTC(r, m, 1) <= x1; m++) {
          if (m > 11) { m = 0; r++; }
          lata.push([Date.UTC(r, m, 1), MIES[m] + (m === 0 ? ' ' + r : '')]);
        }
      }
      const co = Math.max(1, Math.ceil(lata.length / Math.max(1, Math.floor(iw / 56))));
      lata.forEach(([x, t], i) => {
        if (i % co) return;
        el('line', { x1: sx(x), x2: sx(x), y1: pad.t, y2: H - pad.b, class: 'wk-v' }, g);
        el('text', { x: sx(x) + 4, y: H - 8, class: 'wk-ax' }, g).textContent = t;
      });

      if (c.ref) {
        const ry = sy(c.ref.y);
        el('line', { x1: pad.l, x2: W - pad.r, y1: ry, y2: ry, class: 'wk-ref' }, svg);
        // Podpis linii odniesienia tam, gdzie wykres jest od niej najdalej (żeby się nie nakładały).
        let best = 1, odl = -1;
        for (const f of [0.97, 0.75, 0.5, 0.25]) {
          const j = Math.min(c.y.length - 1, Math.round(f * (c.y.length - 1)));
          const dy = Math.abs(sy(c.y[j]) - ry);
          if (dy > odl) { odl = dy; best = f; }
        }
        const lx = pad.l + best * (W - pad.l - pad.r);
        const nad = sy(c.y[Math.round(best * (c.y.length - 1))]) > ry;
        el('text', { x: Math.min(lx, W - pad.r), y: ry + (nad ? -7 : 15), 'text-anchor': best > 0.9 ? 'end' : 'middle', class: 'wk-ref-t wk-halo' }, svg).textContent = c.ref.label;
      }

      // Linia: co najwyżej ~2 punkty na piksel (zachowujemy minimum i maksimum w każdym kubełku).
      const n = c.y.length;
      const kub = Math.max(1, Math.floor(n / (iw * 1.5)));
      let d = '';
      for (let i = 0; i < n; i += kub) {
        let lo = i, hi = i;
        for (let j = i; j < Math.min(n, i + kub); j++) { if (c.y[j] < c.y[lo]) lo = j; if (c.y[j] > c.y[hi]) hi = j; }
        for (const j of lo < hi ? [lo, hi] : [hi, lo]) {
          if (c.y[j] == null || (log && c.y[j] <= 0)) continue;
          d += (d ? 'L' : 'M') + sx(c.x[j]).toFixed(1) + ' ' + sy(c.y[j]).toFixed(1);
        }
      }
      el('path', { d, class: 'wk-line' }, svg);

      if (c.mark && c.y[c.mark.i] != null) {
        const mx = sx(c.x[c.mark.i]), my = sy(c.y[c.mark.i]);
        el('circle', { cx: mx, cy: my, r: 5, class: 'wk-mark' }, svg);
        const lewo = mx > W - 150;
        el('text', { x: mx + (lewo ? -10 : 10), y: my + 18, 'text-anchor': lewo ? 'end' : 'start', class: 'wk-mark-t wk-halo' }, svg).textContent = c.mark.label;
      }
      hair = el('line', { y1: pad.t, y2: H - pad.b, class: 'wk-hair' }, svg);
      dot = el('circle', { r: 4.5, class: 'wk-dot' }, svg);
      if (aktywny >= 0) pokaz(aktywny);
    }

    function najblizszy(px) {
      const x = c.x[0] + ((px - pad.l) / (W - pad.l - pad.r)) * (c.x[c.x.length - 1] - c.x[0]);
      let lo = 0, hi = c.x.length - 1;
      while (hi - lo > 1) { const m = (lo + hi) >> 1; if (c.x[m] < x) lo = m; else hi = m; }
      return Math.abs(c.x[lo] - x) < Math.abs(c.x[hi] - x) ? lo : hi;
    }
    function pokaz(i) {
      i = Math.max(0, Math.min(c.y.length - 1, i));
      while (i > 0 && c.y[i] == null) i--;
      aktywny = i;
      const x = sx(c.x[i]), y = sy(c.y[i]);
      hair.setAttribute('x1', x); hair.setAttribute('x2', x);
      dot.setAttribute('cx', x); dot.setAttribute('cy', y);
      host.classList.add('wk-on');
      const linie = c.tip ? c.tip(i) : [c.fmtX(c.x[i]), c.fmtY(c.y[i])];
      tip.textContent = '';
      linie.forEach((t, k) => { const s = document.createElement(k ? 'strong' : 'span'); s.textContent = t; tip.appendChild(s); });
      const tw = tip.offsetWidth;
      tip.style.left = Math.min(Math.max(4, x + 12 + tw > W ? x - tw - 12 : x + 12), W - tw - 4) + 'px';
      tip.style.top = Math.max(4, Math.min(y - 20, H - tip.offsetHeight - 30)) + 'px';
      live.textContent = linie.join(', ');
    }
    function ukryj() { aktywny = -1; host.classList.remove('wk-on'); }

    host.addEventListener('pointermove', (e) => { const r = host.getBoundingClientRect(); pokaz(najblizszy(e.clientX - r.left)); });
    host.addEventListener('pointerdown', (e) => { const r = host.getBoundingClientRect(); pokaz(najblizszy(e.clientX - r.left)); });
    host.addEventListener('pointerleave', () => { if (document.activeElement !== host) ukryj(); });
    host.addEventListener('blur', ukryj);
    host.addEventListener('keydown', (e) => {
      const n = c.y.length;
      const krok = { ArrowLeft: -1, ArrowRight: 1, PageDown: -Math.ceil(n / 20), PageUp: Math.ceil(n / 20) }[e.key];
      const start = aktywny < 0 ? n - 1 : aktywny;
      if (krok !== undefined) { const skok = e.shiftKey ? krok * Math.ceil(n / 50) : krok * Math.max(1, Math.round(n / 300)); pokaz(start + skok); }
      else if (e.key === 'Home') pokaz(0);
      else if (e.key === 'End') pokaz(n - 1);
      else return;
      e.preventDefault();
    });
    new ResizeObserver(rysuj).observe(host);

    const api = {
      ustaw(nowy) { c = nowy; aktywny = -1; host.classList.remove('wk-on'); host.setAttribute('aria-label', c.opis || ''); rysuj(); },
    };
    api.ustaw(cfg);
    return api;
  };

  window.PWLiczba = (v, m = 0) => v.toLocaleString('pl-PL', { minimumFractionDigits: m, maximumFractionDigits: m });
  window.PWData = (t) => { const d = new Date(t); return `${String(d.getUTCDate()).padStart(2, '0')}.${String(d.getUTCMonth() + 1).padStart(2, '0')}.${d.getUTCFullYear()}`; };
  window.PWKrotko = (v) => {
    const a = Math.abs(v);
    if (a >= 1e6) return window.PWLiczba(v / 1e6, a >= 1e7 ? 0 : 1) + ' mln';
    if (a >= 1e4) return window.PWLiczba(v / 1e3, 0) + ' tys.';
    return window.PWLiczba(v, a < 10 && a % 1 ? 2 : 0);
  };
})();
