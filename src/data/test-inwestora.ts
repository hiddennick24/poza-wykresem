// Test „Jakim inwestorem jesteś?” — pytania, punkty za odpowiedzi i opisy wyników.
// Punkty: klucz = pułapka myślenia, wartość = ile punktów daje odpowiedź. Odpowiedź bez punktów = spokojna głowa.
export type Pulapka = 'fomo' | 'tlum' | 'strata' | 'narracja' | 'pewnosc';

export const PYTANIA: { pytanie: string; odp: [string, Partial<Record<Pulapka, number>>][] }[] = [
  { pytanie: 'Bitcoin rośnie o 20% w tydzień i wszyscy o tym piszą. Co robisz?', odp: [
    ['Kupuję od razu, zanim ucieknie.', { fomo: 2 }],
    ['Sprawdzam, co mówią inni na X i forach.', { tlum: 2 }],
    ['Trzymam się planu, który miałem wcześniej.', {}],
    ['Szukam tekstu, który wyjaśni, dlaczego to dopiero początek.', { narracja: 2 }],
  ] },
  { pytanie: 'Twoja inwestycja jest 35% pod kreską. Co robisz?', odp: [
    ['Czekam, aż wróci do ceny zakupu. Dopiero wtedy sprzedam.', { strata: 2 }],
    ['Dokupuję, bo przecież już tyle w to włożyłem.', { strata: 1, pewnosc: 1 }],
    ['Sprawdzam, czy powód zakupu jest nadal aktualny.', {}],
    ['Sprzedaję wszystko, żeby przestało boleć.', { strata: 1, tlum: 1 }],
  ] },
  { pytanie: 'Znajomy chwali się zyskiem 300% na nowej monecie.', odp: [
    ['Pytam, jak ją kupić.', { fomo: 2, tlum: 1 }],
    ['Czuję, że coś mnie omija, ale nic nie robię.', { fomo: 1 }],
    ['Pytam, ile stracił na poprzednich takich monetach.', {}],
    ['Skoro jemu się udało, mnie też się uda.', { pewnosc: 2 }],
  ] },
  { pytanie: 'Jak często sprawdzasz ceny?', odp: [
    ['Kilka razy dziennie.', { fomo: 1, strata: 1 }],
    ['Codziennie, z przyzwyczajenia.', { fomo: 1 }],
    ['Raz w tygodniu albo rzadziej.', {}],
    ['Kiedy przyjdzie powiadomienie o dużym ruchu.', { narracja: 1, tlum: 1 }],
  ] },
  { pytanie: 'Widzisz nagłówek: „Bitcoin umiera, eksperci ostrzegają”.', odp: [
    ['Sprzedaję, zanim będzie gorzej.', { narracja: 2 }],
    ['Szukam potwierdzenia w komentarzach.', { tlum: 2 }],
    ['Sprawdzam, kto to mówi i na jakich danych.', {}],
    ['Ignoruję. Media zawsze się mylą.', { pewnosc: 2 }],
  ] },
  { pytanie: 'Masz okazję grać z dźwignią x10.', odp: [
    ['Biorę. Większy zysk, szybciej.', { pewnosc: 2 }],
    ['Spróbuję małą kwotą, tylko raz.', { pewnosc: 1, fomo: 1 }],
    ['Nie. Nie rozumiem dobrze tego ryzyka.', {}],
    ['Skoro inni na tym zarabiają, to czemu nie.', { tlum: 2 }],
  ] },
  { pytanie: 'Analiza, którą cenisz, przeczy Twojej pozycji.', odp: [
    ['Odrzucam ją. Autor pewnie się nie zna.', { pewnosc: 2 }],
    ['Szukam innej analizy, która mówi to, co chcę usłyszeć.', { narracja: 2 }],
    ['Czytam do końca i sprawdzam argumenty.', {}],
    ['Od razu zmieniam zdanie.', { tlum: 1, narracja: 1 }],
  ] },
  { pytanie: 'Właśnie zarobiłeś dużo na jednej transakcji.', odp: [
    ['Zwiększam stawki. Mam nosa.', { pewnosc: 2 }],
    ['Opowiadam o tym wszystkim.', { tlum: 1, pewnosc: 1 }],
    ['Zapisuję, co było decyzją, a co szczęściem.', {}],
    ['Szybko sprzedaję, zanim zysk zniknie.', { strata: 2 }],
  ] },
  { pytanie: 'Rynek spada od miesięcy, wszyscy mówią „to koniec”.', odp: [
    ['Wychodzę, skoro wszyscy wychodzą.', { tlum: 2 }],
    ['Czekam na sygnał od ulubionego influencera.', { tlum: 1, narracja: 1 }],
    ['Robię to, co zapisałem w planie, kiedy byłem spokojny.', {}],
    ['Kupuję, bo na pewno odbije.', { pewnosc: 2 }],
  ] },
  { pytanie: 'Dlaczego kupiłeś swoją ostatnią inwestycję?', odp: [
    ['Bo rosła.', { fomo: 2 }],
    ['Bo wszyscy o niej mówili.', { tlum: 2 }],
    ['Bo miałem powód i plan wyjścia.', {}],
    ['Bo przekonała mnie historia o przyszłości.', { narracja: 2 }],
  ] },
];

export const WYNIKI: Record<Pulapka | 'spokoj', { nazwa: string; pulapka: string; opis: string; rada: string; link: [string, string]; slownik?: string }> = {
  fomo: { slownik: 'fomo', nazwa: 'Łowca okazji', pulapka: 'FOMO — strach, że coś Cię ominie', opis: 'Najmocniej działa na Ciebie widok rosnącej ceny. Kiedy coś szybko drożeje, czujesz, że każdy dzień bez zakupu to strata.', rada: 'Zanim kupisz coś, co właśnie mocno urosło, odczekaj 48 godzin i zapisz, po jakiej cenie sprzedasz, jeśli się pomylisz.', link: ['/artykuly/fomo-mechanizm/', 'Jak działa FOMO'] },
  tlum: { slownik: 'efekt-tlumu', nazwa: 'Głos tłumu', pulapka: 'Efekt tłumu — opinia większości zamiast własnej', opis: 'Twoje decyzje mocno zależą od tego, co robią i mówią inni. W spokojnych czasach to pomaga, w panice i euforii — prowadzi tam, gdzie wszyscy.', rada: 'Zanim zareagujesz na nastrój w sieci, zapisz jednym zdaniem własny powód. Jeśli go nie masz, nie rób nic.', link: ['/artykuly/efekt-tlumu/', 'Efekt tłumu'] },
  strata: { slownik: 'awersja-do-straty', nazwa: 'Strażnik straty', pulapka: 'Awersja do straty — strata boli bardziej, niż cieszy zysk', opis: 'Trudno Ci zamknąć stratną pozycję i łatwo oddać zysk za wcześnie. Liczy się dla Ciebie cena zakupu, choć rynek o niej nie wie.', rada: 'Zapytaj siebie: czy kupiłbym to dziś po tej cenie? Jeśli nie, cena zakupu nie powinna decydować za Ciebie.', link: ['/artykuly/strata-i-duma/', 'Dlaczego trudno przyznać się do błędu'] },
  narracja: { slownik: 'blad-narracji', nazwa: 'Czytelnik nagłówków', pulapka: 'Siła opowieści — historia ważniejsza niż dane', opis: 'Mocno działają na Ciebie historie: o rewolucji, o krachu, o końcu świata. Dobra opowieść potrafi u Ciebie wygrać z liczbami.', rada: 'Przy każdym mocnym nagłówku szukaj jednej liczby i jej źródła. Brak liczby to sygnał, że czytasz emocję, nie informację.', link: ['/artykuly/wykres-i-opowiesc/', 'Wykres i opowieść'] },
  pewnosc: { slownik: 'nadmierna-pewnosc-siebie', nazwa: 'Pewny swego', pulapka: 'Nadmierna pewność siebie', opis: 'Ufasz swojemu wyczuciu bardziej, niż pokazują wyniki. Po zyskach podnosisz stawkę, a sprzeczne argumenty łatwo odrzucasz.', rada: 'Zapisuj każdą decyzję z powodem i po miesiącu sprawdzaj, ile było trafności, a ile szczęścia. Unikaj dźwigni, dopóki tego nie wiesz.', link: ['/artykuly/dzwignia-w-krypto-lawina-spadkow/', 'Dźwignia i lawina spadków'] },
  spokoj: { nazwa: 'Chłodna głowa', pulapka: 'Żadna pułapka nie dominuje', opis: 'Częściej wybierasz plan niż emocję. To rzadkie — ale uwaga: łatwo być spokojnym w teście, trudniej przy spadku o 50%.', rada: 'Sprawdź swój spokój na prawdziwych liczbach w kalkulatorze bessy.', link: ['/narzedzia/czy-wytrzymalbys-bessa/', 'Czy wytrzymałbyś tę bessę?'] },
};
