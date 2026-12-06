// Test „Jakim inwestorem jesteś?” — wszystko liczy się w przeglądarce, nic nie jest wysyłane.
(() => {
  const form = document.querySelector('[data-test]');
  if (!form) return;
  const out = document.querySelector('.quiz-out');
  const WYNIKI = JSON.parse(document.getElementById('test-wyniki').textContent);
  const maks = Object.fromEntries(form.dataset.maks.split(',').map((p) => { const [k, v] = p.split(':'); return [k, Number(v)]; }));
  const pytania = form.querySelectorAll('.quiz-q');
  const postep = form.querySelector('.quiz-progress');
  let tekst = '';

  const policzOdp = () => [...pytania].filter((q) => q.querySelector('input:checked')).length;
  form.addEventListener('change', () => {
    postep.textContent = `Odpowiedziano ${policzOdp()} z ${pytania.length}`;
    form.querySelectorAll('.quiz-q').forEach((q) => q.classList.toggle('is-done', !!q.querySelector('input:checked')));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const brak = [...pytania].find((q) => !q.querySelector('input:checked'));
    if (brak) {
      postep.textContent = `Brakuje ${pytania.length - policzOdp()} odpowiedzi — zaznacz wszystkie.`;
      brak.classList.add('is-missing');
      brak.scrollIntoView({ behavior: 'smooth', block: 'center' });
      brak.querySelector('input').focus({ preventScroll: true });
      return;
    }
    const pkt = { fomo: 0, tlum: 0, strata: 0, narracja: 0, pewnosc: 0 };
    pytania.forEach((q) => {
      const v = q.querySelector('input:checked').value;
      if (v) v.split(',').forEach((p) => { const [k, n] = p.split(':'); pkt[k] += Number(n); });
    });
    const udzial = Object.fromEntries(Object.keys(pkt).map((k) => [k, pkt[k] / (maks[k] || 1)]));
    const suma = Object.values(pkt).reduce((a, b) => a + b, 0);
    const top = Object.keys(udzial).sort((a, b) => udzial[b] - udzial[a] || pkt[b] - pkt[a])[0];
    const klucz = suma <= 4 || udzial[top] < 0.25 ? 'spokoj' : top;
    const w = WYNIKI[klucz];
    out.querySelector('.quiz-name').textContent = w.nazwa;
    out.querySelector('.quiz-trap').textContent = w.pulapka;
    out.querySelector('.quiz-desc').textContent = w.opis;
    out.querySelector('.quiz-tip span').textContent = w.rada;
    const link = out.querySelector('.quiz-link');
    link.href = w.link[0];
    link.firstChild.textContent = `Przeczytaj: ${w.link[1]} `;
    const sl = out.querySelector('.quiz-slownik');
    if (sl) { sl.hidden = !w.slownik; if (w.slownik) sl.href = `/slownik/${w.slownik}/`; }
    out.querySelectorAll('.qb').forEach((b) => {
      const p = Math.round(udzial[b.dataset.k] * 100);
      b.querySelector('.qb-f').style.width = p + '%';
      b.querySelector('.qb-v').textContent = p + '%';
      b.classList.toggle('is-top', b.dataset.k === top && klucz !== 'spokoj');
    });
    tekst = `Mój wynik w teście „Jakim inwestorem jesteś?”: ${w.nazwa} (${w.pulapka.split(' — ')[0]}). A Ty?`;
    out.querySelector('[data-x]').href = 'https://x.com/intent/post?text=' + encodeURIComponent(tekst + ' ' + location.origin + location.pathname);
    out.hidden = false;
    out.scrollIntoView({ behavior: 'smooth', block: 'start' });
    out.focus({ preventScroll: true });
  });

  out.querySelector('[data-kopiuj]').addEventListener('click', async () => {
    const info = out.querySelector('.tool-copied');
    try { await navigator.clipboard.writeText(tekst); info.textContent = 'Skopiowano.'; } catch { info.textContent = 'Nie udało się skopiować.'; }
  });
  out.querySelector('[data-znowu]').addEventListener('click', () => {
    form.reset();
    form.dispatchEvent(new Event('change'));
    out.hidden = true;
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
})();
