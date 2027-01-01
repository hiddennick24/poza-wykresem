// Lżejsze okładki: z każdej public/okladki/<nazwa>.jpg robi <nazwa>.webp (1600 px)
// oraz mniejsze wersje <nazwa>-400/-640/-960.webp (kafelki, telefon, główny tekst). Robi tylko brakujące pliki. JPG zostaje
// (dla podglądów w social media i jako zapas dla starych przeglądarek).
// Gdy biblioteki sharp nie ma, nic się nie psuje: strona pokaże same JPG.
import { readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIR = 'public/okladki';
let sharp;
try { sharp = (await import('sharp')).default; } catch { console.log('[okladki-webp] brak sharp — pomijam'); process.exit(0); }

let zrobione = 0;
for (const f of readdirSync(DIR)) {
  if (!/\.jpe?g$/i.test(f)) continue;
  const baza = join(DIR, f.replace(/\.jpe?g$/i, ''));
  try {
    if (!existsSync(baza + '.webp')) { await sharp(join(DIR, f)).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 72 }).toFile(baza + '.webp'); zrobione++; }
    for (const w of [400, 640, 960]) {
      if (!existsSync(`${baza}-${w}.webp`)) { await sharp(join(DIR, f)).resize({ width: w, withoutEnlargement: true }).webp({ quality: 70 }).toFile(`${baza}-${w}.webp`); zrobione++; }
    }
  } catch (e) { console.log('[okladki-webp] pominięto', f, e.message); }
}
console.log(`[okladki-webp] nowych plików: ${zrobione}`);
