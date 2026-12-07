// Uruchamiany po `astro build`. Gdy w src/config/reklamy.ts jest identyfikator AdSense,
// poszerza zabezpieczenia strony (Content-Security-Policy w dist/_headers) o serwery reklamowe Google.
// Gdy identyfikatora nie ma — nic nie zmienia (strona zostaje z najostrzejszymi zabezpieczeniami).
import { readFileSync, writeFileSync } from 'node:fs';

const cfg = readFileSync(new URL('../src/config/reklamy.ts', import.meta.url), 'utf8');
const id = (cfg.match(/ADSENSE_CLIENT\s*=\s*'([^']*)'/) || [])[1] || '';
if (!/^ca-pub-\d{10,20}$/.test(id)) {
  console.log('[csp-reklamy] Reklamy wyłączone — CSP bez zmian.');
  process.exit(0);
}

const G = 'https://*.googlesyndication.com https://*.google.com https://*.google.pl https://*.gstatic.com https://*.doubleclick.net https://*.googleadservices.com https://*.adtrafficquality.google https://fundingchoicesmessages.google.com';
const csp = [
  "default-src 'self'",
  `script-src 'self' ${G}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "font-src 'self' data: https://fonts.gstatic.com",
  `connect-src 'self' ${G}`,
  `frame-src ${G}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ');

const file = new URL('../dist/_headers', import.meta.url);
const h = readFileSync(file, 'utf8');
const out = h.replace(/^(\s*Content-Security-Policy:).*$/m, `$1 ${csp}`);
if (out === h) { console.error('[csp-reklamy] Nie znaleziono CSP w dist/_headers'); process.exit(1); }
writeFileSync(file, out);
console.log('[csp-reklamy] CSP poszerzone o Google AdSense.');
