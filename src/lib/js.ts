// Adres skryptu z odciskiem treści, np. /js/menu.js?v=1a2b3c4d.
// Po zmianie pliku zmienia się adres, więc przeglądarka może trzymać skrypt długo
// (patrz /js/* w public/_headers), a czytelnik i tak od razu dostaje nową wersję.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

export function js(plik: string) {
  const odcisk = createHash('sha256').update(readFileSync(`public/js/${plik}`)).digest('hex').slice(0, 8);
  return `/js/${plik}?v=${odcisk}`;
}
