// ============================================================================
// POZA WYKRESEM — reklamy (Google AdSense), kontakt i dane wydawcy.
//
// Jak włączyć reklamy:
// 1. Wpisz poniżej identyfikator wydawcy z AdSense (wygląda tak: ca-pub-1234567890123456).
//    To NIE jest hasło ani klucz — Google sam go pokazuje publicznie w kodzie każdej strony z reklamami.
// 2. Zbuduj i opublikuj stronę. Wtedy automatycznie:
//    - w <head> pojawi się znacznik weryfikacji i skrypt AdSense,
//    - powstanie plik /ads.txt,
//    - zabezpieczenia strony (CSP) dopuszczą serwery reklamowe Google (skrypt skrypty/csp-reklamy.mjs),
//    - w stopce pojawi się link „Ustawienia prywatności” (okienko zgód Google),
//    - polityka prywatności pokaże rozdział o reklamach.
// Puste pole = reklamy wyłączone, strona działa jak dotąd.
// ============================================================================

export const ADSENSE_CLIENT = '';

// Dane wydawcy do polityki prywatności (RODO wymaga podania administratora danych).
// Imię i nazwisko albo nazwa firmy (np. działalności gospodarczej) właściciela serwisu.
export const WYDAWCA = '';

// Adres e-mail do kontaktu (np. kontakt@pozawykresem.pl). Puste = strona kontaktu pokazuje tylko X.
export const KONTAKT_EMAIL = '';

export const X_URL = 'https://x.com/poza_wykresem';

// Data ostatniej zmiany polityki prywatności (pokazywana na stronie).
export const POLITYKA_DATA = '7 grudnia 2026';

export const reklamyWlaczone = /^ca-pub-\d{10,20}$/.test(ADSENSE_CLIENT);
