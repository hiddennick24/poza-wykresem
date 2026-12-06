// Plik z danymi dla narzędzi „Czy wytrzymałbyś tę bessę?” i „Siła złotego”.
// Powstaje przy budowaniu strony; przeglądarka czytelnika pobiera go z naszego serwera.
import { daneRynkowe } from '../../lib/daneRynkowe';

export async function GET() {
  const d = await daneRynkowe();
  const body = {
    kursy: { start: d.startK, usd: d.usdD, eur: d.eurD, koniec: d.koniecNbp },
    btc: { start: d.startB, pln: d.btcPln, koniec: d.koniecBtc },
    zrodla: 'Kursy: NBP (tabela A). Bitcoin: blockchain.com (USD) przeliczony kursem NBP.',
  };
  return new Response(JSON.stringify(body), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
