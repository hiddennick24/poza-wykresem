// Przerabia zdjęcie na okładkę w stylu POZA WYKRESEM:
// czarno-białe → dwa kolory (granat strony + kolor działu), przyciemnienie, linia wykresu wybijająca się poza ramkę.
// Użycie: node skrypty/okladka.mjs <zdjęcie> <adres-artykułu> <kolor-działu>
//   kolor-działu: violet | orange | blue | green | lime | light
// Wynik: public/okladki/<adres-artykułu>.jpg (1600×900)
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const KOLORY = { violet: '#ff6b7f', orange: '#f7a440', blue: '#7fb2ff', green: '#5fe3a1', lime: '#c6ff4d', light: '#d9e1eb' }; // te same kolory co w src/styles.css (violet = dział Psychologia, dziś koralowy)
const [wej, slug, nazwaKoloru = 'lime', przytnij = '0'] = process.argv.slice(2);
if (!wej || !slug) { console.error('Użycie: node skrypty/okladka.mjs <zdjęcie> <adres-artykułu> <kolor> [przycięcie-px]'); process.exit(1); }
const kolor = KOLORY[nazwaKoloru] ?? nazwaKoloru;
const W = 1600, H = 900;
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const ciemny = hex('#080b12'), jasny = hex(kolor);

let obraz = sharp(wej);
const p = Number(przytnij);
if (p > 0) { const m = await obraz.metadata(); obraz = sharp(wej).extract({ left: p, top: p, width: m.width - 2 * p, height: m.height - 2 * p }); }
const { data } = await obraz.resize(W, H, { fit: 'cover', position: 'attention' }).grayscale().normalise().raw().toBuffer({ resolveWithObject: true });

// duoton: ciemne partie → granat strony, jasne → kolor działu (przygaszony, żeby tekst był czytelny)
const out = Buffer.alloc(W * H * 3);
for (let i = 0; i < W * H; i++) {
  const v = Math.pow(data[i] / 255, 1.35) * 0.78;
  for (let c = 0; c < 3; c++) out[i * 3 + c] = Math.round(ciemny[c] + (jasny[c] - ciemny[c]) * v);
}

// linia wykresu (ta sama zasada co na kafelkach: wyliczona z adresu, na końcu wybija się w górę)
let h = 2166136261;
for (const ch of slug) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
const rnd = () => { h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
const pts = []; let y = 620;
for (let i = 0; i < 26; i++) { y = Math.min(760, Math.max(520, y + (rnd() - 0.5) * 90 + (i > 18 ? -22 : 0))); pts.push([i * 56, y]); }
pts.push([1470, 150], [1560, 40]);
const d = pts.map(([x, v], i) => `${i ? 'L' : 'M'}${x} ${v.toFixed(0)}`).join(' ');
const [kx, ky] = pts[pts.length - 2];
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="cien" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#080b12" stop-opacity=".15"/><stop offset=".65" stop-color="#080b12" stop-opacity=".35"/><stop offset="1" stop-color="#080b12" stop-opacity=".85"/></linearGradient>
    <pattern id="siatka" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M80 0H0V80" fill="none" stroke="#ffffff" stroke-opacity=".05"/></pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#siatka)"/>
  <rect width="100%" height="100%" fill="url(#cien)"/>
  <line x1="0" x2="${W}" y1="230" y2="230" stroke="#ffffff" stroke-opacity=".25" stroke-dasharray="8 10"/>
  <path d="${d}" fill="none" stroke="${kolor}" stroke-width="5" stroke-linejoin="round"/>
  <circle cx="${kx}" cy="${ky}" r="11" fill="${kolor}"/><circle cx="${kx}" cy="${ky}" r="26" fill="${kolor}" fill-opacity=".25"/>
</svg>`;

mkdirSync('public/okladki', { recursive: true });
await sharp(out, { raw: { width: W, height: H, channels: 3 } })
  .composite([{ input: Buffer.from(svg) }])
  .jpeg({ quality: 78, mozjpeg: true })
  .toFile(`public/okladki/${slug}.jpg`);
console.log(`Zapisano public/okladki/${slug}.jpg`);
