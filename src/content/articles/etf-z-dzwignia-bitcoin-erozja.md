---
title: "ETF z dźwignią na Bitcoina: dlaczego 3x traci, nawet gdy kurs stoi w miejscu?"
seoTitle: "ETF z dźwignią: dlaczego 3x traci, gdy kurs stoi w miejscu"
description: "ETF z dźwignią mnoży wynik jednego dnia, nie roku. Policzyliśmy na danych Bitcoina: kurs prawie bez zmian, a wariant 3x stracił 87%."
category: "Mechanizmy rynku"
format: "analiza"
tags:
  - bitcoin
  - zarzadzanie-ryzykiem
  - spekulacja
publishedAt: 2026-12-13
keyNumber: "-86,6%"
keyNumberLabel: "przy kursie +2,4%"
cover: "/okladki/etf-z-dzwignia-bitcoin-erozja.jpg"
coverAlt: "Chłopak siedzi na wysoko uniesionym końcu długiej huśtawki-wagi w namiocie, rok 1968."
draft: false
featured: false
author: "Redakcja POZA WYKRESEM"
sources: []
---

ETF z dźwignią mnoży wynik jednego dnia, a nie wynik całego okresu, w którym go trzymasz. Dlatego przy kursie, który skacze w górę i w dół, fundusz 3x może tracić nawet wtedy, gdy cena po roku wraca do punktu wyjścia. Policzyliśmy to na dziennych cenach Bitcoina: od 10 stycznia 2024 do 9 grudnia 2026 roku Bitcoin zyskał 2,4%, a teoretyczny fundusz 3x stracił 86,6% wartości.

Temat wraca, bo 9 grudnia 2026 roku giełda Cboe BZX [poświadczyła w SEC](https://www.sec.gov/Archives/edgar/data/1793497/000141783526000401/8A_Cert_VS_Trust.pdf) dopuszczenie do obrotu funduszu „3x Bitcoin ETF” (razem z pięcioma innymi funduszami 3x). Nasza teza: taki produkt nie jest „Bitcoinem razy trzy”. To zakład na to, że kurs będzie szedł w jedną stronę bez dużych wahań, a Bitcoin rzadko się tak zachowuje.

## W skrócie

- Fundusz z dźwignią codziennie ustawia ją od nowa. Po serii wzrostów i spadków traci na samej huśtawce, nawet gdy kurs wraca na start. To zjawisko nazywa się erozją zmienności.
- Na danych Bitcoina od 10.01.2024 do 9.12.2026: kurs +2,4%, teoretyczny fundusz 2x −47%, fundusz 3x −87%. W roku 2023, przy równym trendzie wzrostowym, ten sam mechanizm dał 3x aż +852%.
- Jeden dzień ze spadkiem o ponad 33% zeruje fundusz 3x. W naszych danych taki dzień był: 13 marca 2020 roku kurs spadł o 39,1%.

## Jak działa ETF z dźwignią i dlaczego liczy się każdy dzień?

ETF z dźwignią obiecuje wielokrotność **dziennego** wyniku. W przypadku nowych funduszy z USA to „trzykrotność dziennego wyniku” portfela kontraktów terminowych na Bitcoina, przed opłatami, jak opisuje [decyzja SEC z 2 października 2026 roku](https://www.govinfo.gov/content/pkg/FR-2026-10-07/html/2026-20507.htm) zatwierdzająca notowanie sześciu funduszy 3x (w tym na Bitcoina i Ether). Fundusz nie trzyma Bitcoina, tylko kontrakty terminowe i gotówkę jako zabezpieczenie.

Słowo „dzienny” zmienia wszystko. Każdego wieczoru fundusz dopasowuje pozycję tak, żeby następnego dnia znów mieć dokładnie 3x. Po wzroście dokupuje, po spadku sprzedaje. To sprzedawanie po spadkach i dokupywanie po wzrostach sprawia, że huśtawka kursu sama w sobie kosztuje.

Prosty przykład. Kurs rośnie o 10%, a następnego dnia spada o 9,09% i wraca dokładnie na start. Zwykły inwestor ma 0%. Fundusz 2x ma −1,8%, a fundusz 3x −5,5%. Powtórz tę parę dni 10 razy: kurs nadal stoi w miejscu, fundusz 2x traci 16,8%, a fundusz 3x 42,9%.

## Ile traci ETF z dźwignią na Bitcoinie? Nasze wyliczenie

Wzięliśmy dzienne ceny Bitcoina w dolarach (średnia cena rynkowa publikowana przez Blockchain.com, te same dane, na których działa nasz [kalkulator spadków Bitcoina](/narzedzia/czy-wytrzymalbys-bessa/)). Dla każdego dnia policzyliśmy zmianę kursu, pomnożyliśmy ją przez 2 albo 3 i złożyliśmy wyniki dzień po dniu, tak jak robi to fundusz. Pominęliśmy opłaty, koszt przechodzenia na kolejne kontrakty terminowe i różnicę między ceną kontraktów a ceną Bitcoina. Prawdziwy fundusz wypadłby więc zwykle trochę gorzej niż w tabeli.

| Okres | Bitcoin | 2x | 3x |
|---|---|---|---|
| Rok 2023 | +155%<br><small>16 527 → 42 148 $</small> | +440% | +852% |
| Rok 2024 | +119%<br><small>42 250 → 92 653 $</small> | +264% | +357% |
| Rok 2025 | −5,3%<br><small>93 407 → 88 424 $</small> | −24,8% | −50,1% |
| 10.01.2024–9.12.2026 | +2,4%<br><small>46 143 → 47 253 $</small> | −47,1% | −86,6% |
| Od szczytu 7.10.2025 | −62,1%<br><small>124 777 → 47 253 $</small> | −89,2% | −97,7% |

*Źródło: wyliczenie POZA WYKRESEM na dziennych cenach Bitcoina (Blockchain.com), dane do 9.12.2026; bez opłat i kosztów kontraktów.*

Tabela pokazuje dwie twarze tego samego mechanizmu. W 2023 roku Bitcoin rósł dość równo, więc codzienne dokupywanie po wzrostach pracowało na plus: 3x dał więcej niż trzykrotność rocznego wyniku (+852% zamiast „+465%”). W 2025 roku kurs spadł tylko o 5,3%, ale po drodze mocno się bujał. Fundusz 3x stracił połowę.

Najmocniej widać to w okresie od 10 stycznia 2024 roku, czyli od dnia, w którym SEC dopuściła do obrotu pierwsze ETF-y spot na Bitcoina (kupujące bitcoiny bezpośrednio) w USA, o których piszemy w tekście [ETF na Bitcoina: co zmienił na rynku](/artykuly/etf-na-bitcoina-co-zmienil/). Prawie trzy lata, kurs w praktyce bez zmian, a z każdych 1000 dolarów w teoretycznym funduszu 3x zostaje 134.

## Czy fundusz 3x może stracić wszystko w jeden dzień?

Tak. Jeśli Bitcoin spadnie w ciągu jednego dnia o 33,3%, fundusz 3x traci 100%, bo 3 razy 33,3% to cała wartość. Od tego momentu nie ma już czego odrabiać, nawet jeśli kurs odbije następnego dnia.

To nie jest czysta teoria. W naszych danych dziennych najgorszy dzień w historii to 13 marca 2020 roku: −39,1%. Kto trzymał hipotetyczny fundusz 3x w okresie od 21 czerwca 2019 do 20 czerwca 2020 roku, straciłby wszystko, choć Bitcoin w tym samym roku zmienił się tylko o −2,4%. Fundusz 2x w tym oknie stracił 68%.

Jedno zastrzeżenie: liczymy na cenach dziennych (zamknięcie do zamknięcia). W ciągu dnia spadki bywają głębsze, a fundusz rozlicza się według swoich zasad. Kierunek wniosku się jednak nie zmienia: przy Bitcoinie, który w złych dniach traci kilkanaście albo kilkadziesiąt procent, dźwignia 3x stoi bardzo blisko krawędzi.

## Co na to regulatorzy?

Regulatorzy od lat mówią to samo. Amerykańska organizacja nadzorująca firmy maklerskie (FINRA) w [komunikacie 09-31 z 11 czerwca 2009 roku](https://www.finra.org/rules-guidance/notices/09-31) napisał, że codziennie resetowane fundusze z dźwignią zwykle nie nadają się dla drobnych inwestorów, którzy chcą je trzymać dłużej niż jedną sesję, szczególnie na zmiennym rynku.

Ten sam dokument podaje przykład z kryzysu 2008–2009. Od 1 grudnia 2008 do 30 kwietnia 2009 roku indeks spółek finansowych Russell 1000 wzrósł o około 8%, a fundusz 3x na ten indeks spadł o 53%. Nasze wyliczenie na Bitcoinie pokazuje ten sam mechanizm, tylko w większej skali, bo Bitcoin waha się dużo mocniej niż indeks akcji.

Fundusze z dźwignią na Bitcoina nie są nowością. Pierwszy taki fundusz w USA, z dźwignią 2x, ruszył 27 czerwca 2023 roku, jak [podał CoinDesk](https://www.coindesk.com/markets/2023/06/27/first-leveraged-bitcoin-etf-in-us-sees-42m-in-trading-volume-since-debut). Od tego dnia do 9 grudnia 2026 roku Bitcoin w naszych danych zyskał 56,1%. Teoretyczny fundusz 2x zyskał 13,2%, czyli mniej niż sam Bitcoin, a 3x stracił 62,9%.

## Dlaczego ludzie sięgają po dźwignię właśnie po spadkach?

Po dużym spadku działa prosta pokusa: „skoro Bitcoin spadł o połowę, to odbicie da szybki zysk, a z dźwignią trzy razy większy”. To [ekstrapolacja](/slownik/ekstrapolacja/) w czystej postaci. W głowie przykładamy przyszły ruch do jednego, równego scenariusza, a rynek po bessie rzadko idzie prosto. Zwykle długo się buja, a to dla funduszu z dźwignią najgorsze tło.

Drugi powód to chęć odrobienia strat. Kto stracił na spadku, szuka narzędzia, które pozwoli „wyjść na zero” szybciej. Ten sam odruch opisywaliśmy przy [dźwigni w krypto](/artykuly/dzwignia-w-krypto-lawina-spadkow/): pożyczone pieniądze przyspieszają nie tylko zysk, ale przede wszystkim drogę do wymuszonej straty. ETF z dźwignią nie ma wezwania do dopłaty, więc wygląda bezpieczniej. Strata przychodzi tu inaczej: po cichu, przez codzienne przeliczanie.

## Co z tego wynika dla ciebie

- Jeśli widzisz w nazwie funduszu „2x”, „3x”, „lev” albo „daily”, zakładaj, że obietnica dotyczy jednego dnia. Wynik po miesiącu czy roku może być zupełnie inny niż wielokrotność ruchu kursu.
- Zadaj sobie pytanie: czego się spodziewasz, kierunku czy spokoju? Fundusz z dźwignią potrzebuje obu naraz. Sama trafna teza „za rok będzie wyżej” nie wystarcza.
- Policz, jaki dzienny spadek zeruje pozycję: przy 3x to ok. 33%, przy 2x ok. 50%. Sprawdź w historii, ile razy Bitcoin był blisko takich ruchów. Ile trwały poprzednie spadki, pokazujemy w tekście [jak długo trwa bessa na Bitcoinie](/artykuly/jak-dlugo-trwa-bessa-bitcoina/).
- Czerwona flaga: kupujesz dźwignię, żeby „odrobić” wcześniejszą stratę. Wtedy decyzję podejmują emocje, a nie rachunek.

## Nasze zdanie

ETF z dźwignią to [narzędzie do zakładu](/artykuly/czy-inwestowanie-to-hazard/) na krótki, równy ruch, a nie sposób na „więcej Bitcoina”. Nasze wyliczenie pokazuje, że przy zmienności Bitcoina kosztem nie jest głównie opłata funduszu, tylko sama huśtawka kursu: prawie trzy lata praktycznie bez zmiany ceny wystarczyły, żeby teoretyczny fundusz 3x stracił 86,6%. Uważamy, że pojawienie się funduszu 3x na Bitcoina w samym środku bessy więcej mówi o apetycie na szybkie odbicie niż o dojrzałości rynku.

## Najczęstsze pytania

### Czy ETF z dźwignią można trzymać długoterminowo?

Technicznie tak, ale wynik będzie zależał od drogi kursu, a nie tylko od tego, gdzie kurs skończy. Amerykańska organizacja FINRA od 2009 roku uznaje takie fundusze za zwykle nieodpowiednie dla drobnych inwestorów, którzy trzymają je dłużej niż jedną sesję.

### Czy ETF 3x na Bitcoina trzyma prawdziwe bitcoiny?

Nie. Według decyzji SEC z 2 października 2026 roku fundusze 3x z tej rodziny inwestują w kontrakty terminowe z pierwszego i drugiego miesiąca oraz trzymają gotówkę jako zabezpieczenie.

## Źródła

- [Cboe BZX Exchange: poświadczenie dopuszczenia do obrotu funduszy 3x VS Trust (formularz 8-A12B, SEC EDGAR), 9 grudnia 2026](https://www.sec.gov/Archives/edgar/data/1793497/000141783526000401/8A_Cert_VS_Trust.pdf)
- [SEC: Release No. 34-106577, decyzja o notowaniu funduszy 3x Gold, Silver, Bitcoin, Ether, Crude Oil i Natural Gas (Federal Register), 2 października 2026](https://www.govinfo.gov/content/pkg/FR-2026-10-07/html/2026-20507.htm)
- [FINRA: Regulatory Notice 09-31: fundusze ETF z dźwignią i odwrotne, 11 czerwca 2009](https://www.finra.org/rules-guidance/notices/09-31)
- [CoinDesk: First Leveraged Bitcoin ETF in U.S. Sees $4.2M in Trading Volume Since Debut, 27 czerwca 2023](https://www.coindesk.com/markets/2023/06/27/first-leveraged-bitcoin-etf-in-us-sees-42m-in-trading-volume-since-debut)
- Dane: dzienne ceny Bitcoina w dolarach (Blockchain.com), wyliczenie redakcji POZA WYKRESEM, stan na 9 grudnia 2026

*Materiał edukacyjny. Nie stanowi porady inwestycyjnej ani rekomendacji kupna lub sprzedaży aktywów.*
