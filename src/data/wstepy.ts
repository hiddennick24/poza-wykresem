// Wstępy do stron tematów (/temat/<klucz>/) i działów (/kategoria/<slug>/).
// Strona z samą listą artykułów jest dla Google „cienka” i często nie trafia do wyników.
// Wstęp mówi, o czym jest temat i od czego zacząć. Bez liczb, które mogą się zestarzeć.
// slownik = slugi haseł z src/data/slownik.ts, narzedzia = slugi z src/data/narzedzia.ts.
// Temat bez wpisu dostaje tylko krótkie zdanie (strona i tak działa).

export type Wstep = { wstep: string[]; slownik?: string[]; narzedzia?: string[] };

export const WSTEPY_TEMATOW: Record<string, Wstep> = {
  'adopcja-instytucjonalna': {
    wstep: [
      'Adopcja instytucjonalna to moment, w którym po Bitcoina sięgają już nie tylko pojedynczy inwestorzy, ale fundusze, banki i spółki giełdowe. Zmienia to sposób, w jaki rynek się porusza: pieniądze płyną przez regulowane produkty, takie jak fundusze ETF, a o kursie coraz częściej decydują te same nastroje, które rządzą giełdą akcji.',
      'W tekstach z tego tematu sprawdzamy na danych, co wejście dużych graczy naprawdę zmieniło, a co jest tylko opowieścią: czy wahania kursu są mniejsze, czy bessy płytsze i czy Bitcoin wciąż chodzi własnymi drogami, czy już razem z Nasdaq.',
    ],
    slownik: ['efekt-autorytetu', 'blad-narracji', 'efekt-tlumu'],
    narzedzia: ['czy-wytrzymalbys-bessa', 'indeks-strachu-i-chciwosci'],
  },
  'awersja-do-strat': {
    wstep: [
      'Awersja do strat to jedna z najlepiej zbadanych pułapek w finansach: strata boli mocniej, niż cieszy zysk tej samej wielkości. Przez nią trzymamy spadające pozycje zbyt długo, za szybko sprzedajemy te, które zarabiają, i przywiązujemy się do ceny, za którą kupiliśmy.',
      'Tu zebraliśmy teksty o tym, jak ten mechanizm działa w praktyce: dlaczego tak trudno przyznać się do błędu, skąd bierze się „kotwica” starej ceny i jak rozpoznać moment, w którym emocje zaczynają decydować za ciebie.',
    ],
    slownik: ['awersja-do-straty', 'efekt-dyspozycji', 'efekt-zakotwiczenia', 'krotkowzroczna-awersja-do-straty'],
    narzedzia: ['test-inwestora', 'czy-wytrzymalbys-bessa'],
  },
  'banki-spekulacyjne': {
    wstep: [
      'Bańka spekulacyjna zaczyna się zwykle od prawdziwej nowości: kolei, internetu, kryptowalut, a dziś sztucznej inteligencji. Kłopot pojawia się wtedy, gdy ceny zaczynają rosnąć szybciej niż zyski, które ta nowość może realnie przynieść, a kupujący liczą już głównie na to, że ktoś odkupi od nich drożej.',
      'W tym temacie patrzymy na liczby, a nie na nagłówki: ile firmy naprawdę zarabiają na modnym trendzie, kto płaci za rozbudowę i czy obecne wyceny mają pokrycie w przychodach. Nie wskazujemy, kiedy bańka pęknie. Pokazujemy, po czym ją rozpoznać.',
    ],
    slownik: ['ekstrapolacja', 'blad-narracji', 'efekt-tlumu', 'fomo'],
    narzedzia: ['indeks-strachu-i-chciwosci'],
  },
  'bitcoin': {
    wstep: [
      'Bitcoin to dla nas nie tylko kurs na wykresie, ale też najlepsze laboratorium psychologii rynku: działa całą dobę, jest bardzo zmienny i silnie reaguje na emocje tłumu. Widać na nim wyraźnie mechanizmy, które na giełdzie akcji rozkładają się na lata.',
      'W tym temacie znajdziesz nasze wyliczenia na danych dziennych: jak długo trwały bessy, jak Bitcoin zachowuje się na tle akcji, co zmieniły fundusze ETF i jak rozliczyć podatek od kryptowalut w Polsce. Nie dajemy sygnałów kupna ani sprzedaży.',
    ],
    slownik: ['fomo', 'efekt-zakotwiczenia', 'blad-pewnosci-wstecznej', 'efekt-pieniedzy-kasyna'],
    narzedzia: ['indeks-strachu-i-chciwosci', 'czy-wytrzymalbys-bessa', 'sila-zlotego'],
  },
  'bledy-poznawcze': {
    wstep: [
      'Błędy poznawcze to skróty myślowe, które na co dzień oszczędzają nam czas, ale przy pieniądzach potrafią sporo kosztować. Ludzie systematycznie przeceniają świeże wydarzenia, szukają potwierdzenia tego, w co już wierzą, i inaczej oceniają tę samą kwotę zależnie od tego, jak ją przedstawiono.',
      'Teksty z tego tematu pokazują te mechanizmy na konkretnych decyzjach: wyborze między IKE a IKZE, opłatach funduszy, reakcji na straszne nagłówki. Każdy błąd ma też osobne hasło w naszym słowniku, z przykładem z rynku i źródłem naukowym.',
    ],
    slownik: ['blad-konfirmacji', 'blad-dostepnosci', 'efekt-ramowania', 'nadmierna-pewnosc-siebie', 'ksiegowosc-mentalna'],
    narzedzia: ['test-inwestora'],
  },
  'cykle-rynkowe': {
    wstep: [
      'Rynki poruszają się falami: po okresach euforii przychodzą bessy, a po długim pesymizmie wraca optymizm. Każdy cykl wygląda trochę inaczej, ale emocje, które go napędzają, są zaskakująco podobne.',
      'W tym temacie mierzymy cykle na prawdziwych danych: jak głęboko i jak długo spadał Bitcoin w kolejnych bessach, co dzieje się z kopalniami, gdy spadają ich zyski, i czy nowe produkty inwestycyjne zmieniają przebieg cyklu. Historia nie mówi, co będzie jutro, ale pokazuje, co już się zdarzało.',
    ],
    slownik: ['ekstrapolacja', 'blad-pewnosci-wstecznej', 'zludzenie-gracza'],
    narzedzia: ['czy-wytrzymalbys-bessa', 'indeks-strachu-i-chciwosci'],
  },
  'emocje': {
    wstep: [
      'Na rynku najdroższe decyzje rzadko wynikają z braku wiedzy. Częściej z emocji: strachu przed stratą, wstydu po błędzie, ekscytacji, gdy „wszyscy zarabiają”, albo pokusy, żeby szybko się odegrać.',
      'Teksty z tego tematu opisują, jak te emocje przekładają się na konkretne ruchy: kupowanie na szczycie, trzymanie stratnych pozycji, sięganie po dźwignię. Nie uczymy, jak „wyłączyć emocje”, bo to niemożliwe. Pokazujemy, jak je zauważyć, zanim zdecydują za ciebie.',
    ],
    slownik: ['fomo', 'awersja-do-straty', 'efekt-pieniedzy-kasyna', 'iluzja-kontroli'],
    narzedzia: ['test-inwestora', 'indeks-strachu-i-chciwosci'],
  },
  'fud': {
    wstep: [
      'FUD to skrót od angielskich słów fear, uncertainty, doubt, czyli strach, niepewność i wątpliwości. Tak w świecie kryptowalut nazywa się informacje, plotki i ostrzeżenia, które wywołują panikę, często większą, niż uzasadniają fakty.',
      'W tym temacie rozkładamy FUD na części: skąd się bierze, dlaczego niejasne ostrzeżenie potrafi wystraszyć bardziej niż konkretna zła wiadomość i jak odróżnić prawdziwe ryzyko od straszenia. Zobacz też nasz indeks strachu, który pokazuje, kiedy nastroje są skrajne.',
    ],
    slownik: ['awersja-do-niejednoznacznosci', 'blad-negatywnosci', 'blad-dostepnosci', 'efekt-tlumu'],
    narzedzia: ['indeks-strachu-i-chciwosci'],
  },
  'myslenie-dlugoterminowe': {
    wstep: [
      'Myślenie długoterminowe to umiejętność oceniania decyzji po tym, co dadzą za 10 czy 20 lat, a nie po tym, jak wyglądają dziś. Brzmi prosto, ale mózg wyraźnie woli nagrodę teraz od większej nagrody później.',
      'Tu zebraliśmy teksty z wyliczeniami na długi okres: ile zostaje z oszczędności po opłatach i podatkach, IKE czy IKZE, obligacje indeksowane inflacją, dług publiczny Polski. Wszystko policzone krok po kroku, żebyś mógł sprawdzić to na swoich liczbach.',
    ],
    slownik: ['dyskontowanie-hiperboliczne', 'efekt-status-quo', 'iluzja-pieniadza', 'krotkowzroczna-awersja-do-straty'],
    narzedzia: ['kalkulator-inflacji', 'sila-zlotego'],
  },
  'narracje-rynkowe': {
    wstep: [
      'Narracja rynkowa to opowieść, która tłumaczy, dlaczego coś rośnie albo spada: „AI zmieni wszystko”, „Bitcoin to cyfrowe złoto”, „dług państwa wymknął się spod kontroli”. Dobra opowieść potrafi poruszyć cenami szybciej niż twarde dane.',
      'W tym temacie zestawiamy popularne narracje z liczbami: wynikami firm, danymi o długu, przychodami z nowych technologii. Sprawdzamy, ile w opowieści jest faktów, a ile życzeń, i pokazujemy, jak sama historia wpływa na decyzje inwestorów.',
    ],
    slownik: ['blad-narracji', 'efekt-autorytetu', 'efekt-halo', 'blad-pewnosci-wstecznej'],
    narzedzia: ['indeks-strachu-i-chciwosci'],
  },
  'plynnosc': {
    wstep: [
      'Płynność to to, jak łatwo kupić albo sprzedać coś bez dużej zmiany ceny, a w szerszym sensie: ile pieniędzy krąży po rynkach. Gdy pieniądza jest dużo i jest tani, ryzykowne aktywa zwykle rosną razem. Gdy go ubywa, spadają razem.',
      'W tekstach z tego tematu pokazujemy, jak płynność łączy Bitcoina z akcjami spółek technologicznych i dlaczego pożyczone pieniądze, czyli dźwignia, zamieniają zwykły spadek w lawinę wymuszonych sprzedaży.',
    ],
    slownik: ['efekt-tlumu', 'nadmierna-pewnosc-siebie', 'iluzja-kontroli'],
    narzedzia: ['czy-wytrzymalbys-bessa'],
  },
  'psychologia-tlumu': {
    wstep: [
      'Psychologia tłumu opisuje, jak zachowanie innych wpływa na nasze decyzje. Na rynku działa to szczególnie mocno: gdy wszyscy kupują, trudno stać z boku, a gdy wszyscy sprzedają, trudno zachować spokój.',
      'W tym temacie opisujemy, jak tłum tworzy euforię i panikę: FOMO, FUD, efekt tłumu i siłę opowieści, które krążą po mediach społecznościowych. Nasz indeks strachu i chciwości pokazuje, w którą stronę przechyla się tłum dzisiaj.',
    ],
    slownik: ['efekt-tlumu', 'fomo', 'blad-narracji', 'efekt-autorytetu'],
    narzedzia: ['indeks-strachu-i-chciwosci', 'test-inwestora'],
  },
  'strach-i-chciwosc': {
    wstep: [
      'Strach i chciwość to dwie emocje, między którymi kołysze się każdy rynek. Chciwość pcha ceny w górę dalej, niż uzasadniają fakty. Strach każe sprzedawać wtedy, gdy ceny są już nisko.',
      'Teksty z tego tematu pokazują obie skrajności na prawdziwych przykładach: długie bessy Bitcoina, panikę po niejasnych ostrzeżeniach, plotki, które wywołują wyprzedaże. Aktualne nastroje sprawdzisz w naszym indeksie strachu i chciwości, z historią odczytów od 2018 roku.',
    ],
    slownik: ['fomo', 'blad-negatywnosci', 'awersja-do-straty', 'efekt-tlumu'],
    narzedzia: ['indeks-strachu-i-chciwosci', 'czy-wytrzymalbys-bessa'],
  },
  'zarzadzanie-ryzykiem': {
    wstep: [
      'Zarządzanie ryzykiem to odpowiedź na pytanie, co się stanie z twoimi pieniędzmi, jeśli się pomylisz. Nie chodzi o unikanie ryzyka, tylko o to, żeby jedna zła decyzja nie zniszczyła całego planu.',
      'W tym temacie liczymy konkretne rzeczy: ile kosztują opłaty funduszy przez 20 lat, czy Bitcoin naprawdę chroni portfel akcji, ile realnie dają obligacje indeksowane inflacją i co oznacza, że jedna branża odpowiada za dużą część wzrostów na giełdzie.',
    ],
    slownik: ['nadmierna-pewnosc-siebie', 'efekt-domowy', 'iluzja-kontroli', 'efekt-pieniedzy-kasyna'],
    narzedzia: ['czy-wytrzymalbys-bessa', 'kalkulator-inflacji', 'test-inwestora'],
  },
};

export const WSTEPY_DZIALOW: Record<string, Wstep> = {
  'psychologia-rynku': {
    wstep: [
      'Rynek to ludzie, a ludzie podejmują decyzje pod wpływem emocji, nawyków i skrótów myślowych. W tym dziale opisujemy, jak FOMO, strach, duma czy zachowanie tłumu przekładają się na konkretne ruchy cen i na decyzje zwykłych inwestorów.',
      'Każdy tekst opiera się na badaniach i prawdziwych przykładach z rynku. Zamiast rad typu „nie ulegaj emocjom” pokazujemy, jak rozpoznać mechanizm u siebie, zanim będzie za późno.',
    ],
    slownik: ['fomo', 'awersja-do-straty', 'efekt-tlumu', 'blad-konfirmacji'],
    narzedzia: ['test-inwestora', 'indeks-strachu-i-chciwosci'],
  },
  'mechanizmy-rynku': {
    wstep: [
      'Ten dział tłumaczy, jak rynek działa od środka: skąd biorą się gwałtowne spadki, jak dźwignia przyspiesza wyprzedaże, czym jest płynność i dlaczego opowieści potrafią poruszyć cenami mocniej niż dane.',
      'Piszemy bez żargonu i z liczbami, żebyś po lekturze rozumiał nie tylko, co się stało, ale też dlaczego. Nie prognozujemy cen.',
    ],
    slownik: ['blad-narracji', 'ekstrapolacja', 'efekt-tlumu'],
    narzedzia: ['czy-wytrzymalbys-bessa', 'indeks-strachu-i-chciwosci'],
  },
  'bitcoin-i-aktywa-cyfrowe': {
    wstep: [
      'Bitcoin i kryptowaluty opisujemy w szerszym kontekście: gospodarki, technologii i psychologii inwestorów. Zamiast codziennych newsów o kursie szukamy odpowiedzi na pytania, które zostają aktualne dłużej.',
      'Znajdziesz tu nasze wyliczenia na danych dziennych od 2013 roku: długość bess, związek z giełdą akcji, wpływ funduszy ETF, a także praktyczne sprawy, takie jak rozliczenie podatku od kryptowalut w Polsce.',
    ],
    slownik: ['fomo', 'efekt-zakotwiczenia', 'efekt-pieniedzy-kasyna'],
    narzedzia: ['indeks-strachu-i-chciwosci', 'czy-wytrzymalbys-bessa', 'sila-zlotego'],
  },
  'makroekonomia': {
    wstep: [
      'Inflacja, stopy procentowe, dług publiczny i decyzje banków centralnych wpływają na wartość twoich oszczędności, rat kredytu i inwestycji, nawet jeśli nigdy nie kupiłeś żadnej akcji.',
      'W tym dziale tłumaczymy dane makroekonomiczne na język zwykłego portfela, z naciskiem na Polskę: dane GUS, NBP i decyzje RPP. Każdą liczbę podajemy ze źródłem.',
    ],
    slownik: ['iluzja-pieniadza', 'efekt-ramowania', 'blad-dostepnosci'],
    narzedzia: ['kalkulator-inflacji', 'sila-zlotego'],
  },
  'decyzje-inwestycyjne': {
    wstep: [
      'Ten dział jest o wyborach, przed którymi staje każdy, kto odkłada pieniądze: IKE czy IKZE, fundusz czy ETF, obligacje czy lokata, kiedy sprzedać, a kiedy przeczekać.',
      'Zamiast mówić, co kupić, liczymy koszty, podatki i ryzyko na konkretnych kwotach. Pokazujemy też, które błędy myślenia najczęściej psują takie decyzje.',
    ],
    slownik: ['efekt-dyspozycji', 'dyskontowanie-hiperboliczne', 'efekt-status-quo', 'nadmierna-pewnosc-siebie'],
    narzedzia: ['test-inwestora', 'kalkulator-inflacji'],
  },
  'felietony': {
    wstep: [
      'Felietony to miejsce na nasze zdanie: komentarze i eseje, w których kwestionujemy popularne opowieści o rynkach i gospodarce.',
      'Piszemy subiektywnie, ale nie na ślepo. Każdą tezę opieramy na faktach i danych, a tam, gdzie to opinia, mówimy to wprost.',
    ],
    slownik: ['blad-narracji', 'blad-pewnosci-wstecznej', 'efekt-autorytetu'],
  },
};
