// Indeks strachu i chciwości dla Bitcoina (alternative.me), do wykresu na stronie głównej.
// Przy każdym budowaniu strony (Cloudflare buduje ją przy każdej publikacji) próbujemy pobrać świeże dane.
// Gdy się nie uda, bierzemy zapisaną kopię z src/data/indeks-strachu.json — strona zawsze się zbuduje.
// W przeglądarce czytelnika NIE ma żadnych zapytań do zewnętrznych serwerów.
import zapisane from '../data/indeks-strachu.json';

type Dzien = [number, number]; // [znacznik czasu w sekundach, wartość 0–100]

async function pobierz(): Promise<Dzien[] | null> {
  try {
    const res = await fetch('https://api.alternative.me/fng/?limit=0&format=json', { signal: AbortSignal.timeout(6000) });
    if (!res.ok) return null;
    const json = (await res.json()) as { data?: { timestamp: string; value: string }[] };
    const dni = (json.data ?? []).map((d) => [Number(d.timestamp), Number(d.value)] as Dzien).filter(([t, v]) => t > 0 && v >= 0 && v <= 100);
    return dni.length > 1000 ? dni : null;
  } catch {
    return null;
  }
}

export const strefa = (v: number) => (v <= 25 ? 'xf' : v <= 46 ? 'f' : v <= 54 ? 'n' : v <= 75 ? 'g' : 'xg');
export const nazwaStrefy: Record<string, string> = { xf: 'Skrajny strach', f: 'Strach', n: 'Neutralnie', g: 'Chciwość', xg: 'Skrajna chciwość' };

/** Średnie tygodniowe (od najstarszej), ostatni punkt to wynik z ostatniego dnia, plus rozkład dziennych wyników. */
let pamiec: ReturnType<typeof licz> | null = null;
export function indeksStrachu() {
  return (pamiec ??= licz());
}
async function licz() {
  const dni = ((await pobierz()) ?? (zapisane as Dzien[])).slice().sort((a, b) => b[0] - a[0]); // od najnowszego
  const tygodnie: number[] = [dni[0][1]];
  for (let i = 1; i + 7 <= dni.length; i += 7) {
    const tydzien = dni.slice(i, i + 7);
    tygodnie.push(Math.round(tydzien.reduce((s, d) => s + d[1], 0) / tydzien.length));
  }
  tygodnie.reverse();
  // Ile dni miało każdą wartość 0–100 — do zdania „Niżej było w X% dni”.
  const ileDni = new Array(101).fill(0);
  for (const [, v] of dni) ileDni[v]++;
  return { wartosci: tygodnie, koniec: new Date(dni[0][0] * 1000), ileDni, dni: dni.slice().reverse() };
}
