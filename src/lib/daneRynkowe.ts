// Dane rynkowe do narzędzi (/narzedzia/). Wszystko liczymy przy budowaniu strony:
// próbujemy dociągnąć świeże notowania, a gdy się nie uda — używamy kopii z src/data/.
// Czytelnik nie łączy się z żadnym obcym serwerem.
import btcZapis from '../data/btc-usd.json';
import usdZapis from '../data/nbp-usd.json';
import eurZapis from '../data/nbp-eur.json';
import inflacja from '../data/inflacja-gus.json';

type Wiersz = [string, number]; // [RRRR-MM-DD, wartość]

async function json(url: string) {
  const res = await fetch(url, { signal: AbortSignal.timeout(8000), headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(String(res.status));
  return res.json();
}

/** Dokleja świeże wiersze do zapisanej kopii (po dacie). */
function scal(stare: Wiersz[], nowe: Wiersz[]): Wiersz[] {
  const mapa = new Map(stare);
  for (const [d, v] of nowe) if (v > 0) mapa.set(d, v);
  return [...mapa.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1));
}

async function btcUsd(): Promise<Wiersz[]> {
  try {
    const d = await json('https://api.blockchain.info/charts/market-price?timespan=1year&format=json&sampled=false');
    const nowe = (d.values ?? []).map((p: { x: number; y: number }) => [new Date(p.x * 1000).toISOString().slice(0, 10), Math.round(p.y * 100) / 100] as Wiersz);
    return scal(btcZapis as Wiersz[], nowe);
  } catch {
    return btcZapis as Wiersz[];
  }
}

async function kursNbp(kod: 'usd' | 'eur', zapis: Wiersz[]): Promise<Wiersz[]> {
  try {
    const d = await json(`https://api.nbp.pl/api/exchangerates/rates/a/${kod}/last/90/?format=json`);
    return scal(zapis, (d.rates ?? []).map((r: { effectiveDate: string; mid: number }) => [r.effectiveDate, r.mid] as Wiersz));
  } catch {
    return zapis;
  }
}

const DZIEN = 86400000;
const dzien = (s: string) => Date.parse(s + 'T00:00:00Z');
export const iso = (t: number) => new Date(t).toISOString().slice(0, 10);

/** Szereg dzienny od `start` do ostatniej daty; dni bez notowania biorą ostatnią znaną wartość. */
function dziennie(w: Wiersz[], start: string): number[] {
  const t0 = dzien(start);
  const koniec = dzien(w[w.length - 1][0]);
  const out: number[] = [];
  let j = 0;
  let ost = 0;
  for (let t = t0; t <= koniec; t += DZIEN) {
    while (j < w.length && dzien(w[j][0]) <= t) ost = w[j++][1];
    out.push(ost);
  }
  return out;
}

let pamiec: Promise<Awaited<ReturnType<typeof wczytaj>>> | null = null;
async function wczytaj() {
  const [btc, usd, eur] = await Promise.all([btcUsd(), kursNbp('usd', usdZapis as Wiersz[]), kursNbp('eur', eurZapis as Wiersz[])]);
  const startK = '2002-01-02';
  const startB = '2013-01-01';
  const usdD = dziennie(usd, startK);
  const eurD = dziennie(eur, startK);
  const btcUsdD = dziennie(btc, startB);
  // Cena BTC w złotych = cena w dolarach × kurs dolara NBP z tego samego dnia (albo ostatniego dnia roboczego).
  const przes = Math.round((dzien(startB) - dzien(startK)) / DZIEN);
  const btcPln = btcUsdD.map((p, i) => Math.round(p * (usdD[Math.min(przes + i, usdD.length - 1)] || usdD[usdD.length - 1])));
  return { btc, usd, eur, startK, startB, usdD, eurD, btcUsdD, btcPln, koniecBtc: btc[btc.length - 1][0], koniecNbp: usd[usd.length - 1][0] };
}
export function daneRynkowe() {
  return (pamiec ??= wczytaj());
}

export const INFLACJA = inflacja as { zrodlo: string; wskazniki: Record<string, number> };

/** Średni kurs NBP w danym roku (do kalkulatora inflacji). */
export function sredniKursRoczny(w: Wiersz[]) {
  const suma: Record<string, [number, number]> = {};
  for (const [d, v] of w) {
    const r = d.slice(0, 4);
    suma[r] ??= [0, 0];
    suma[r][0] += v;
    suma[r][1]++;
  }
  return Object.fromEntries(Object.entries(suma).map(([r, [s, n]]) => [r, Math.round((s / n) * 10000) / 10000]));
}

export const zl = (v: number, miejsca = 0) => v.toLocaleString('pl-PL', { minimumFractionDigits: miejsca, maximumFractionDigits: miejsca });
export const dataPL = (s: string) => s.split('-').reverse().join('.');
