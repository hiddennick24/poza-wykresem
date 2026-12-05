// Kalendarium „śmierci” Bitcoina — strona /ile-razy-umarl-bitcoin/
// Każdy wpis: prawdziwe wydarzenie, sprawdzone w źródle (źródło podane słownie, bez linków).
// Nowe wpisy dopisuj na KOŃCU listy i zmień UPDATED na dzisiejszą datę.

export const UPDATED = '2026-12-05';

export interface Smierc {
  rok: number;
  kiedy: string; // np. "5 grudnia 2013"
  haslo: string; // co mówił tłum
  co: string; // co się naprawdę stało
  zrodlo: string; // źródło słownie
  artykul?: string; // adres naszego artykułu o tym (opcjonalnie)
}

export const SMIERCI: Smierc[] = [
  {
    rok: 2011, kiedy: 'czerwiec–listopad 2011', haslo: 'Bańka pękła. To koniec.',
    co: 'Kurs spadł z ok. 32 $ do ok. 2 $, czyli o ponad 90%. Wielu pierwszych użytkowników uznało eksperyment za skończony.',
    zrodlo: 'dane historyczne giełdy Mt. Gox',
  },
  {
    rok: 2013, kiedy: '5 grudnia 2013', haslo: 'Chiny zabiją Bitcoina.',
    co: 'Ludowy Bank Chin zakazał bankom i firmom płatniczym obsługi transakcji w bitcoinie.',
    zrodlo: 'komunikat Ludowego Banku Chin, Reuters',
  },
  {
    rok: 2014, kiedy: 'luty 2014', haslo: 'Mt. Gox zabije Bitcoina.',
    co: 'Największa wtedy giełda bitcoina wstrzymała wypłaty i ogłosiła upadłość. Zniknęło ok. 850 tys. BTC.',
    zrodlo: 'Reuters',
  },
  {
    rok: 2016, kiedy: '14 stycznia 2016', haslo: 'Eksperyment się nie udał.',
    co: 'Mike Hearn, jeden z wcześniejszych deweloperów Bitcoina, ogłosił, że projekt poniósł porażkę, i napisał, że sprzedał wszystkie swoje monety.',
    zrodlo: 'wpis Mike’a Hearna, The New York Times',
  },
  {
    rok: 2017, kiedy: '1 sierpnia 2017', haslo: 'Wojna o rozmiar bloku zabije Bitcoina.',
    co: 'Po latach sporu o to, ile transakcji mieści blok, sieć się rozdzieliła i powstał Bitcoin Cash.',
    zrodlo: 'CoinDesk',
  },
  {
    rok: 2017, kiedy: '12 września 2017', haslo: 'To oszustwo.',
    co: 'Szef JPMorgan Jamie Dimon nazwał bitcoina oszustwem. W tym samym miesiącu Chiny nakazały zamknięcie krajowych giełd kryptowalut.',
    zrodlo: 'Reuters, CNBC',
  },
  {
    rok: 2018, kiedy: 'maj–grudzień 2018', haslo: 'Trutka na szczury do kwadratu.',
    co: 'Tak bitcoina nazwał w maju Warren Buffett. W grudniu kurs był o ponad 80% niżej niż na szczycie z grudnia 2017.',
    zrodlo: 'CNBC, dane CoinGecko',
  },
  {
    rok: 2020, kiedy: '12–13 marca 2020', haslo: 'Covid zabije Bitcoina.',
    co: 'W panice pandemicznej kurs spadł w 2 dni mniej więcej o połowę, razem z giełdami na całym świecie.',
    zrodlo: 'dane CoinGecko',
  },
  {
    rok: 2021, kiedy: 'maj–wrzesień 2021', haslo: 'Chiny zabiją Bitcoina. Znowu.',
    co: 'Chiny wyrzuciły z kraju kopalnie bitcoina, a 24 września 2021 bank centralny uznał wszystkie transakcje kryptowalutami za nielegalne.',
    zrodlo: 'Reuters',
  },
  {
    rok: 2022, kiedy: 'listopad 2022', haslo: 'FTX zabije Bitcoina.',
    co: 'Upadła giełda FTX, jedna z największych na świecie. Kurs spadł najniżej od końca 2020 roku.',
    zrodlo: 'Reuters',
  },
  {
    rok: 2023, kiedy: '5–6 czerwca 2023', haslo: 'Regulatorzy zabiją Bitcoina.',
    co: 'Amerykańska komisja papierów wartościowych SEC pozwała dzień po dniu dwie największe giełdy: Binance i Coinbase.',
    zrodlo: 'komunikaty SEC',
  },
  {
    rok: 2026, kiedy: '2 grudnia 2026', haslo: 'Komputer, który jeszcze nie istnieje, zabije Bitcoina.',
    co: 'Kurs spadł o ok. 13% w 9 godzin po ostrzeżeniu przed komputerami kwantowymi, w którym słowo „Bitcoin” nie padło ani razu.',
    zrodlo: 'dane CoinGecko, CoinDesk',
    artykul: '/artykuly/bitcoin-komputery-kwantowe-strach/',
  },
];
