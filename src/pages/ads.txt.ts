// /ads.txt — lista firm upoważnionych do sprzedaży reklam na tej stronie (wymóg Google AdSense).
// Treść powstaje z identyfikatora w src/config/reklamy.ts. Gdy reklamy są wyłączone,
// plik zawiera wpis zastępczy ze standardu IAB: „nikt nie sprzedaje tu reklam”.
import { ADSENSE_CLIENT, reklamyWlaczone } from '../config/reklamy';

export function GET() {
  const body = reklamyWlaczone
    ? `google.com, ${ADSENSE_CLIENT.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`
    : 'placeholder.example.com, placeholder, DIRECT, placeholder\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
