// Codzienna aktualizacja danych rynkowych w src/data/ (uruchamia GitHub codziennie rano).
// Dokleja nowe dni z publicznych źródeł: Blockchain.com (cena BTC), Alternative.me (indeks strachu),
// NBP (kursy USD i EUR). Stare dane zostają, format plików się nie zmienia.
// Gdy któreś źródło nie odpowie, ten plik zostaje bez zmian — nic się nie psuje.
import { readFileSync, writeFileSync } from 'node:fs';

const plik = (n) => new URL(`../src/data/${n}`, import.meta.url);
const czytaj = (n) => JSON.parse(readFileSync(plik(n), 'utf8'));

async function json(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(20000), headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`${url} → ${res.status}`);
  return res.json();
}

/** Zapisuje plik tylko wtedy, gdy coś się zmieniło. Zwraca opis zmiany. */
function zapisz(n, stare, nowe) {
  const tekst = JSON.stringify(nowe);
  if (tekst === JSON.stringify(stare)) return `${n}: bez zmian`;
  writeFileSync(plik(n), tekst);
  return `${n}: ${stare.length} → ${nowe.length} wierszy`;
}

/** Wiersze [data, wartość]: dokleja nowe dni (nowsze wartości wygrywają), sortuje od najstarszego. */
function scal(stare, nowe) {
  const mapa = new Map(stare);
  for (const [d, v] of nowe) if (typeof v === 'number' && v > 0 && /^\d{4}-\d{2}-\d{2}$/.test(d)) mapa.set(d, v);
  return [...mapa.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1));
}

const dzis = new Date().toISOString().slice(0, 10);
const zadania = {
  async 'btc-usd.json'() {
    const d = await json('https://api.blockchain.info/charts/market-price?timespan=90days&format=json&sampled=false');
    const nowe = (d.values ?? []).map((p) => [new Date(p.x * 1000).toISOString().slice(0, 10), Math.round(p.y * 100) / 100]);
    if (nowe.length < 30) throw new Error('za mało danych BTC');
    const stare = czytaj('btc-usd.json');
    return zapisz('btc-usd.json', stare, scal(stare, nowe.filter(([d]) => d <= dzis)));
  },
  async 'indeks-strachu.json'() {
    const d = await json('https://api.alternative.me/fng/?limit=120&format=json');
    const nowe = (d.data ?? []).map((x) => [Number(x.timestamp), Number(x.value)]).filter(([t, v]) => t > 0 && v >= 0 && v <= 100);
    if (nowe.length < 30) throw new Error('za mało danych indeksu');
    const stare = czytaj('indeks-strachu.json');
    const mapa = new Map(stare);
    for (const [t, v] of nowe) mapa.set(t, v);
    return zapisz('indeks-strachu.json', stare, [...mapa.entries()].sort((a, b) => b[0] - a[0])); // od najnowszego
  },
  async 'nbp-usd.json'() {
    const d = await json('https://api.nbp.pl/api/exchangerates/rates/a/usd/last/60/?format=json');
    const stare = czytaj('nbp-usd.json');
    return zapisz('nbp-usd.json', stare, scal(stare, (d.rates ?? []).map((r) => [r.effectiveDate, r.mid])));
  },
  async 'nbp-eur.json'() {
    const d = await json('https://api.nbp.pl/api/exchangerates/rates/a/eur/last/60/?format=json');
    const stare = czytaj('nbp-eur.json');
    return zapisz('nbp-eur.json', stare, scal(stare, (d.rates ?? []).map((r) => [r.effectiveDate, r.mid])));
  },
};

let bledy = 0;
for (const [n, f] of Object.entries(zadania)) {
  try {
    console.log(await f());
  } catch (e) {
    bledy++;
    console.log(`${n}: nie udało się (${e.message}) — zostaje stara kopia`);
  }
}
if (bledy === Object.keys(zadania).length) process.exit(1);
