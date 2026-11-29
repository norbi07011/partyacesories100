# Polskie fabryki mebli kuchennych — porównanie pod kątem współpracy z firmą montażową z Hagi

**Data badania: 29 listopada 2026.** Wszystkie strony otwierane bezpośrednio tego dnia (curl + parsowanie HTML / pdftotext).

Legenda oznaczeń:
- **[VP]** — przeczytana strona albo pobrany plik (widziałem treść własnymi oczami)
- **[SE]** — wynik wyszukiwania, nie potwierdzony na stronie firmy
- **[EST]** — moje oszacowanie, nie fakt ze źródła

Trzy modele produkcji, do których odnoszę się w całym dokumencie:
- **(a) katalog stałych wymiarów** — bierzesz gotowy moduł, nic nie zmieniasz
- **(b) katalog + docięcie / zmiana wymiaru modułu** — bryła z katalogu, ale wymiar pod nas
- **(c) pełna produkcja z naszego pliku / rysunku** — dajemy listę formatek albo rysunek, oni robią

---

## 0. Streszczenie w pięciu zdaniach

1. **Model (c), czyli produkcja z naszych wymiarów, potwierdzony na stronie tylko u dwóch firm: Euro-Stol (fronty) i Dagana (całe zabudowy).** Euro-Stol pisze to wprost: „Nie posiadamy programu STANDARD. Każdy element realizowany jest na podstawie zamówienia w praktycznie dowolnych wymiarach" [VP].
2. **Cenniki publiczne są u trzech firm, nie u jednej:** 4stol (sklep online, przeliczany na € i £), KAM (pełny cennik detaliczny brutto PDF, 2 841 wierszy) i Euro-Stol (cennik frontów netto PDF). To zmienia obraz z raportu R7, gdzie było „tylko 4stol".
3. **4stol ma działający przełącznik walut** — ta sama szafka 117,38 zł = 27,65 €. Poprzedni raport mówił, że „ceny zostają w złotych"; to nieprawda, trzeba przestawić walutę w sklepie [VP].
4. **Najszerszy wachlarz ma KAM** (ponad 170 modeli szafek, ponad 220 wzorów i kolorów frontów), **najlepsze wsparcie partnera ma Stolkar** (zdjęcia produktowe, wzorniki, biblioteka mebli w Pro100, marka własna, FSC, eksport do 5 krajów poza Polską).
5. **Nikt z nich nie publikuje cennika hurtowego ani warunków B2B** — rabaty, minimum zamówienia i terminy płatności trzeba dostać mailem. To nadal główna luka.

---

## 1. 4stol — Stargard

Strona: https://4stol.pl/index.php (uwaga techniczna: `https://4stol.pl/` przekierowuje na `http://`, co nie przechodzi przez proxy; trzeba wchodzić na `/index.php` albo na konkretny adres kategorii) [VP]

**Dane firmy:** 4stol Dorota Anna Parszuto, Maciej Marszał, ul. Pierwszej Brygady 35, 73-110 Stargard; NIP 854 240 50 80, REGON 321477535; sekretariat@4stol.pl [VP — https://4stol.pl/pl/content/12-Polityka-prywatnosci-sklepu-4-stol]
Kontakt do projektowania: dorota.parszuto@4stol.pl, tel. 604 191 419 [VP — https://4stol.pl/pl/content/7-projektowanie-online]

### 1.1 Czy robi na wymiar z naszych rysunków — **model (b), mocny**
Nie (c), ale bardzo blisko. Z ich strony „O nas" [VP — https://4stol.pl/pl/content/4-about-us]:
> „Każdy produkowany przez nas mebel może być konfigurowany przez Zamawiającego pod względem koloru, wymiaru i zastosowanych akcesori."
> „PEŁNA DOWOLNOŚĆ KONFIGURACJI (…) portal do zamawiania pozwala na dowolną zmianę wszystkich parametrów mebla. Inna wysokość, szerokość czy głębokość, więcej półek, czy szuflad nie jest już problemem. W łatwy i przejrzysty sposób możecie Państwo zmienić te parametry i obserwować ich wpływ na dynamicznie wyliczaną cenę. W ciągu 5 minut złożycie zamówienie, gdzie określimy cenę końcową, termin realizacji i sposób dostawy."
Maszyny: „sterowane numerycznie najnowsze urządzenia firmy SCM" [VP].

Mają też stronę techniczną „Przed zamówieniem" — definiują, jak liczą wysokość (bez nóżek), szerokość (zewnętrzna całkowita), głębokość (sam korpus, bez frontu), odstęp HDF 20 mm pod zawieszki, cofnięcie półki 20 mm (do 50 mm przy podnośnikach), zapas 3 mm przy frontach TipOn [VP — https://4stol.pl/pl/content/20-przed-zamowieniem]. **To jest dokładnie taka dokumentacja, jakiej potrzebujemy, żeby wysyłać im listę wymiarów.**

Czego brakuje: nie ma potwierdzenia, że przyjmą plik CSV/DXF. Konfigurator jest webowy, pozycja po pozycji. **Do zapytania mailem.**

Sprzedają też **formatki meblowe na wymiar** (od 12,05 zł) i **cokoły** (od 10,38 zł) — czyli surowe płyty docięte, co pozwala dorabiać blendy i wypełnienia na budowie [VP — https://4stol.pl/pl/55-formaki-cokoly-fronty].

**Nie robią pomiaru ani montażu** — piszą to wprost: „Firma 4stol nie świadczy usługi pomiaru czy montażu zamawianych mebli" [VP]. Dla nas to zaleta, nie wada: nie wchodzą nam w rynek.

### 1.2 Sklep online z cenami — **TAK, PrestaShop, waluty zł / € / £**
Przełącznik walut w sklepie działa. Sprawdzone bezpośrednio: ta sama „SZAFKA OTWARTA" = **117,38 zł** przy `id_currency=1` i **27,65 €** przy `id_currency=2` [VP — https://4stol.pl/pl/47-szafki-dolne?n=200&SubmitCurrency=1&id_currency=2]. Przeliczenie wychodzi na **~4,245 zł/€** [EST — moje dzielenie].
Wersje językowe: PL / DE (`/de/`) / EN (`/gb/`). **Uwaga: samo przestawienie języka na niemiecki nie zmienia waluty — nadal pokazuje złote.** Walutę trzeba przestawić osobno [VP]. To wyjaśnia błąd w raporcie R7.
**Ceny są BRUTTO, detaliczne** (PrestaShop pokazuje „Razem produkty: (brutto)") [VP].

### 1.3 Wachlarz produktów — **~125 pozycji**
Policzone po „Pokazuje 1 - N z N" w każdej kategorii [VP]:

| Kategoria | Pozycji |
|---|---|
| Szafki dolne | 18 |
| Szafki górne | 16 |
| Słupki | 23 |
| Blaty kuchenne | 1 |
| Formatki, cokoły, fronty uzupełniające | 3 |
| **Razem kuchnia** | **61** |
| Szafki łazienkowe na wymiar | 16 |
| Szafy | 5 |
| Regały | 8 |
| Stojące (łazienka) | 8 |
| Wiszące (łazienka) | 8 |
| Słupki (łazienka) | 3 |
| Pod umywalkę | 2 |
| Biurka | 4 |
| Półki wiszące | 6 |
| Stoliki | 1 |
| Meble biurowe | 3 |
| **Razem** | **~125** |

### 1.4 Fronty
Na stronie **nie ma osobnego wzornika frontów ani listy dekorów** — kolor wybiera się w konfiguratorze produktu, który ładuje się JavaScriptem i nie dał się odczytać [VP — próba na https://4stol.pl/pl/szafki-dolne/89-szafka-z-trzema-szufladami.html]. W bazie marek są natomiast **Aqua Akryl** i **Aqua Front** [VP — https://4stol.pl/pl/producenci], co wskazuje na fronty akrylowe w ofercie. Z opisu technicznego wiadomo, że pracują z frontami 16 / 18 / 19 mm „i więcej" [VP].
**Liczby dekorów nie ustalono.**

### 1.5 Okucia — **MARKI POTWIERDZONE, wybór niepotwierdzony**
To najważniejsze nowe ustalenie dla 4stol. Lista marek w sklepie (14 marek) [VP — https://4stol.pl/pl/producenci]:
**Blum · Hettich · GTV · Rejs · Gamet · Nomet · Sevroll · Marcoplast · Mebles Design · Aqua Akryl · Aqua Front · DESIGN LIGTH (polski producent oświetlenia meblowego) · Timbex · 4 Stol (94 produkty)**
Dostawcy (5): 4 Stol (61 produktów), Biuro Styl 2000, NOMET, Rejs, Timbex [VP — https://4stol.pl/pl/dostawcy].
Sevroll = systemy drzwi przesuwnych do szaf. Gamet / Nomet = uchwyty.

**Czy okucie w cenie podstawowej jest tanie, a Blum dopłatą — nadal nie ustalono bezpośrednio**, ale poszlaka jest mocna: pozycja „GÓRNA SZAFKA FRONT AVENTOS HF" (Blum) kosztuje **497,60 zł / 117,24 €**, a zwykła „GÓRNA SZAFKA KLAPOWA" **319,24 zł / 75,22 €** — różnica 178 zł na jednej szafce [VP]. Czyli Blum jest wyceniany jako osobna, droższa bryła. **Do potwierdzenia mailem.**

### 1.6 Funkcje / mechanizmy fabryczne — **potwierdzone w nazwach produktów**
Z katalogu wynika, że montują fabrycznie [VP]:
- **AVENTOS HF (Blum)** — osobna pozycja katalogowa
- **cargo** — „SZAFKA NA KOSZ CARGO", „DOLNY SŁUPEK CARGO MIDI", „DOLNY SŁUPEK CARGO MAXI"
- **szuflady** 2, 3, 4-szufladowe; szafka z szufladą + frontem
- **narożniki**: łamany, prosty, ukośny, zewnętrzny otwarty (dolne i górne)
- **klapowe / podnośniki** — „GÓRNA SZAFKA KLAPOWA", „Z DWOMA FRONTAMI KLAPOWYMI"
- **TipOn / push-to-open** — wymieniony w instrukcji wymiarowania („fronty otwierane na dotyk (TipOn)")
- **oświetlenie LED** — marka DESIGN LIGTH w bazie
- szafka pod ociekarkę, do zabudowy okapu, pod zlew, zabudowa mikrofalówki, zabudowa lodówki, szafki nablatowe
Czego **nie ma** w katalogu: Magic Corner, Le Mans, TANDEMBOX/LEGRABOX pod nazwą, kosze segregacyjne jako osobna pozycja, SPACE TOWER.

### 1.7 Pliki do pobrania — **BRAK**
Nie ma cennika PDF, katalogu PDF, plików CAD/DXF ani strefy partnera. Ceny są tylko w sklepie [VP].

### 1.8 Zdjęcia — **nie ustalono**
Przeszukałem regulamin sklepu i „terms and conditions" — **nie ma żadnego zapisu o prawach autorskich do zdjęć ani o materiałach dla partnerów** [VP — https://4stol.pl/pl/content/10-regulamin-sklepu-4stol, /content/3-terms-and-conditions-of-use]. Trzeba zapytać wprost.

### 1.9 Lokalizacja i odległość
**Stargard (woj. zachodniopomorskie), 73-110.** Najbliższe przejście: Kołbaskowo / Szczecin, **~50 km** [EST]. Do Hagi **~800 km** [EST].
**To jest najbliżej granicy ze wszystkich fabryk na liście, po MAGUBO.**

### 1.10 Minimum zamówienia, B2B, rabaty
- Strona `/pl/rabaty` **wymaga logowania** — czyli rabaty istnieją, ale są za loginem [VP].
- **Nie ma informacji o minimum zamówienia** [VP].
- Jedna pozycja ma ograniczenie sztukowe: „Ten produkt nie jest sprzedawany pojedynczo. Musisz wybrać conajmniej 1 sztuk" (szafka z trzema szufladami) [VP].
- Dostawa krajowa: kurier 32 zł do 30 kg; paleta EURO 120×80 — 175 zł (do 200 kg), 195 zł (do 400), 205 zł (do 600), 265 zł (do 1000 kg), brutto, **bez wnoszenia, usługi wnoszenia nie da się dokupić**. Blaty = paleta niestandardowa, wycena indywidualna. **Odbiór własny możliwy** [VP — https://4stol.pl/pl/content/1-dostawa]. **Tabela dotyczy tylko Polski** — do Holandii trzeba pytać, ale my i tak jedziemy busem.
- Usługa projektowa: projekt online 399 zł brutto (odliczany od zamówienia powyżej 2 500 zł brutto), wizualizacja w liniach 199 zł (odliczana powyżej 1 500 zł) [VP].

### 1.11 CENY — pełny zrzut, brutto, zł i €
Odczytane 29.11.2026 bezpośrednio z kategorii sklepu, obie waluty [VP].
**Pozycje „0,00" to produkty, których cena zależy od konfiguracji — nie wolno ich używać jako ceny.** Pozycje nierealne (szafka z dwoma szufladami 7,88 zł / 1,86 €; słupek z 3 szufladami i frontem 65,65 zł / 15,47 €; szafka z czterema szufladami 210,51 zł — tańsza od trzyszufladowej) to też pozycje konfiguracyjne, nie prawdziwe ceny.

**Szafki dolne**
| Pozycja | zł brutto | € brutto |
|---|---|---|
| SZAFKA OTWARTA | 117,38 | 27,65 |
| SZAFKA NA KOSZ CARGO | 123,42 | 29,08 |
| DOLNY NAROŻNIK ZEWNĘTRZNY OTWARTY | 138,33 | 32,59 |
| SZAFKA DOLNA Z JEDNYM FRONTEM | 232,32 | 54,74 |
| SZAFKA POD ZLEW Z JEDNYM FRONTEM | 244,84 | 57,69 |
| SZAFKA POD ZLEW Z SZUFLADĄ | 270,92 | 63,83 |
| **SZAFKA Z DWOMA FRONTAMI** | **272,14** | **64,12** |
| SZAFKA Z SZUFLADĄ I JEDNYM FRONTEM | 297,52 | 70,10 |
| SZAFKA POD PIEKARNIK Z SZUFLADĄ | 301,95 | 71,14 |
| DOLNY NAROŻNIK WEWNĘTRZNY ŁAMANY | 310,50 | 73,16 |
| SZAFKA Z SZUFLADĄ I DWOMA FRONTAMI | 369,94 | 87,16 |
| DOLNY NAROŻNIK WEWNĘTRZNY UKOŚNY | 417,54 | 98,38 |
| DOLNY NAROŻNIK WEWNĘTRZNY PROSTY | 421,24 | 99,25 |
| SZAFKA Z TRZEMA SZUFLADAMI | 426,56 | 100,50 |
| **SZAFKA POD ZLEW Z DWOMA FRONTAMI** | **434,42** | **102,35** |
| SZAFKA POD PIEKARNIK Z KLAPKĄ | 0,00 (konfig.) | — |
| SZAFKA Z DWOMA SZUFLADAMI | 7,88 (błąd/konfig.) | — |
| SZAFKA Z CZTEREMA SZUFLADAMI | 210,51 (podejrzane) | — |

**Szafki górne**
| Pozycja | zł brutto | € brutto |
|---|---|---|
| GÓRNA SZAFKA NAROŻNIK ZEWNĘTRZNY | 85,25 | 20,08 |
| GÓRNA SZAFKA OTWARTA | 110,41 | 26,01 |
| GÓRNA SZAFKA Z JEDNYM FRONTEM | 161,21 | 37,98 |
| …z 1 frontem i zabudową mikrofalówki | 161,21 | 37,98 |
| …z 1 frontem okapowym i zabudową mikrofalówki | 161,21 | 37,98 |
| …z 2 frontami i zabudową mikrofalówki | 161,21 | 37,98 |
| GÓRNA SZAFKA Z DWOMA FRONTAMI KLAPOWYMI | 205,76 | 48,48 |
| **GÓRNA SZAFKA Z DWOMA FRONTAMI** | **227,31** | **53,56** |
| GÓRNA SZAFKA POD OCIEKARKĘ | 232,83 | 54,86 |
| GÓRNA SZAFKA NAROŻNIK WEWNĘTRZNY SKOŚNY | 265,11 | 62,46 |
| SZAFKA DO ZABUDOWY OKAPU | 272,31 | 64,16 |
| GÓRNA SZAFKA NAROŻNIK WEWNĘTRZNY ŁAMANY | 276,76 | 65,21 |
| GÓRNA SZAFKA KLAPOWA | 319,24 | 75,22 |
| **GÓRNA SZAFKA FRONT AVENTOS HF (Blum)** | **497,60** | **117,24** |
| SZAFKA NABLATOWA Z 2 FRONTAMI I SZUFLADĄ | 633,94 | 149,36 |
| SZAFKA NABLATOWA Z 1 FRONTEM I SZUFLADĄ | 0,00 (konfig.) | — |

**Słupki**
| Pozycja | zł brutto | € brutto |
|---|---|---|
| DOLNY SŁUPEK Z PÓŁKAMI | 326,13 | 76,84 |
| DOLNY SŁUPEK CARGO MIDI | 427,10 | 100,63 |
| **SŁUPEK POD PIEKARNIK ŚREDNI, 2 SZUFLADY** | **436,05** | **102,74** |
| DOLNY SŁUPEK CARGO MAXI | 555,44 | 130,87 |
| SŁUPEK PIEKARNIK + MIKROFALÓWKA ŚREDNI | 588,46 | 138,65 |
| SŁUPEK PIEKARNIK + MIKROFALÓWKA ŚREDNI, 2 FRONTY | 590,27 | 139,07 |
| ZABUDOWA LODÓWKI Z NADSTAWKĄ | 678,38 | 159,83 |
| SŁUPEK PIEKARNIK, 2 SZUFLADY | 697,93 | 164,44 |
| **ZABUDOWA PIEKARNIKA** | **871,89** | **205,42** |
| PIEKARNIK + MIKROFALÓWKA Z KLAPĄ | 960,87 | 226,39 |
| PIEKARNIK + MIKROFALÓWKA, 2 SZUFLADY I KLAPA | 1 013,21 | 238,72 |
| SŁUPEK PIEKARNIK, 3 SZUFLADY | 1 117,30 | 263,24 |
| SŁUPEK Z PÓŁKAMI Z NADSTAWKĄ | 1 118,15 | 263,45 |

**Blaty, szafy, formatki**
| Pozycja | zł brutto | € brutto |
|---|---|---|
| **Blat prosty** | **243,31** | **57,33** |
| SZAFA Z 1 DRZWIAMI PRAWA | 359,66 | 84,74 |
| SZAFA Z 1 DRZWIAMI LEWA | 466,98 | 110,02 |
| **SZAFA 2 DRZWI** | **1 103,87** | **260,08** |
| COKOŁY | od 10,38 | od 2,45 |
| FORMATKI MEBLOWE | od 12,05 | od 2,84 |

**Szafki łazienkowe na wymiar** (16 pozycji): od 125,30 zł / 29,52 € (szafka na kosz na bieliznę wisząca) do 983,43 zł / 231,70 € (szafka stojąca 2 szuflady + obudowa pralki konfigurowalna) [VP].

---

## 2. Fabryka Mebli STOLKAR — Brodnica

Strona: https://www.stolkar.pl/ (uwaga: `stolkar.pl` bez `www` nie odpowiada; portal **stolkarb2b.pl jest zablokowany w ustawieniach sieci tej sesji** — nie udało się go sprawdzić) [VP]

### 2.1 Czy robi na wymiar — **model (b) bardzo mocny + (c) deklaratywnie**
Na wymiar modułowo, „co do centymetra". Z katalogu biznesowego [VP — https://www.stolkar.pl/wp-content/uploads/2026/02/STOLKAR-Katalog_Biznesowy.pdf]:
> „Możliwość dopasowania zabudowy kuchennej co do centymetra, 12 wzorów frontów oraz blisko 60 dekorów w różnorodnych wykończeniach."
> „Oferujemy szeroki wachlarz rozwiązań (…) od ekonomicznych systemów modułowych po ekskluzywne realizacje na zamówienie" / ang. „from cost-effective modular systems to custom-made projects".
> „MEBLE PROJEKTOWE — Meble na zamówienie pod konkretne inwestycje — od hoteli po biura i deweloperów. Elastyczna produkcja dostosowana do indywidualnych potrzeb i skali projektu."
> „MARKA WŁASNA — Produkcja mebli pod marką klienta, z pełną personalizacją wzornictwa i materiałów."
> „Z naszymi szerokimi możliwościami produkcyjnymi możemy realizować zarówno duże zamówienia seryjne, jak i indywidualne projekty dostosowane do specyficznych wymagań klientów."

Ze Strefy B2B [VP — https://www.stolkar.pl/strefa-b2b/]:
> „Wszystkie elementy korpusów oraz frontów wytwarzamy we własnym zakresie (…) Większość naszych maszyn to zaawansowane urządzenia sterowane numerycznie."
> Linia produkcyjna pracuje z: płytami laminowanymi, MDF foliowanym, MDF lakierowanym, płytami wysokopołyskowymi, **płytami kompaktowymi**.

**To jest najbliżej modelu (c) z całej listy fabryk kuchennych**, ale tego, czy przyjmą zwykły rysunek od firmy montażowej (a nie zamówienie inwestycyjne na 200 mieszkań), strona nie mówi. **Do zapytania.**

### 2.2 Sklep z cenami — **NIE**
Zero cen na całej stronie i w żadnym z pięciu pobranych katalogów [VP]. Portal `stolkarb2b.pl` prawdopodobnie ma ceny, ale jest zablokowany w tej sesji i najpewniej wymaga loginu.

### 2.3 Wachlarz — **sześć linii, 100+ brył w jednej z nich**
Z katalogu biznesowego [VP]:
| Linia | Co to | Liczba pozycji |
|---|---|---|
| **EXCLUSIVE LINE** | top: szafki dolne H-870 mm, górne w 5 wysokościach (24–115 cm), głębokość 360 mm | 12 wzorów frontów, blisko 60 dekorów |
| **TREND LINE** | modny średni segment, dolne gł. 524 mm, szuflady 450 mm | **ponad 100 brył** |
| **MODERN LINE** | bezuchwytowe, zintegrowane listwy w korpusach | „szeroka gama" (nie podano liczby) |
| **CLASSIC LINE** | segment ekonomiczny, 4 modele | **ponad 30 brył** |
| **ECO LINE** | gotowe zestawy 1,8 m i 2,4 m, dostępne od ręki, blaty docięte w paczce | 2 rozmiary, kilka kolorów |
| **COSMO DESIGN** | osobna marka, flat-pack „ready for e-commerce logistics" | modułowa |
Poza kuchniami: meble łazienkowe, pokojowe, biurowe, rozwiązania dla hoteli i deweloperów [VP].
Typoszereg Exclusive Line [VP — katalog Exclusive, s. 63–64]:
- **słupki**: H 2110 mm, gł. korpusu 560 mm, szerokość **200–750 mm** — otwarte, z półkami, z wysokim cargo, z szufladami wewnętrznymi, pod AGD
- **szafki dolne**: H 770 mm, gł. 524 mm, szerokość **150–900 mm** — otwarte, z półkami, z koszem cargo, z szufladami zewnętrznymi i wewnętrznymi, pod AGD, pod zlew, narożne z półkami, narożne z cargo
- **szafki wiszące**: H **242–1155 mm**, gł. 360 i 560 mm, szerokość **200–900 mm**

### 2.4 Fronty — **5 technologii, ~60 dekorów w Exclusive Line**
Z katalogu Exclusive Line [VP]:
- **MDF lakierowany** 19 mm i 22 mm — modele ALINA, SCARLET, ALICJA, DAFNE, LILIANA, GRACE, POLA, NINA. Kolory mat: biały, platynowy, srebrny, szary, antracyt, czarny, krem, nube, kaszmir, granatowy, zielony szary; połysk: biały, platynowy, srebrny, krem, kaszmir, nube, antracyt
- **MDF foliowany** 19 mm — biały groszek mat, jasny szary, szary, czarny, beżowy, oliwka, red brick, granatowy, zielony, dąb, orzech select
- **Akryl FORNER® SCRATCH RESISTANT** (model NAOMI) — biały mat, jasny beżowy, szary, antracytowy, czarny, ciemny zielony, brązowy, ceglasty, ciemny niebieski mat + biały/kaszmir/grafit/czarny połysk
- **Laminat 18 mm** (model OLIWIA) — 19 dekorów drewnopodobnych i jednobarwnych (dąb biszkoptowy, cremona, hicora naturalna, złoty, casella naturalny/brązowy, artisan, nebraska, lancelot, wersal, halifax naturalny/tabak, biała alaska, szary kamienny, grafit, kaszmir, mięta)
- **Witryny w ramkach aluminiowych** — 3 kolory ramek (aluminium, czarny, złoty) × 3 rodzaje szkła (transparentne, antisol grafit, **ryflowane**)
- **Korpusy**: płyta laminowana 18 mm, standard 4 kolory (biały, grafit, cremona torro, szary), **na specjalne zamówienie pełna paleta 18 dekorów**
- **Blaty robocze**: 21 dekorów w dwóch grubościach (28 mm — oznaczenie B…, 38 mm — oznaczenie BG…), m.in. kamienie, marmury, chromix srebrny, dęby
- **Uchwyty**: własna kolekcja + rozwiązania bezuchwytowe
- **Fenix i fornir — nie znalazłem w ofercie** [VP]

### 2.5 Okucia — **Blum + Peka + Rejs, nazwane wprost**
Z katalogu biznesowego [VP]:
> „Dopełnieniem całości są niezawodne systemy **Blum**, które gwarantują płynność i wygodę każdego ruchu. Funkcjonalność kolekcji wzbogacają praktyczne rozwiązania od marek **Peka** oraz **Rejs**."
Z katalogu Exclusive Line [VP]:
> „Szuflady, podnośniki i zawiasy marki **Blum** to nie tylko technologia — to codzienna wygoda, która działa płynnie, cicho i bez wysiłku."
W Trend Line i Classic Line opisane jako „system cichego domykania zawiasów i szuflad" oraz „podnośniki gazowe w szafkach uchylnych" — **bez marki**, czyli prawdopodobnie tańsze okucia [VP]. Czyli Blum jest w Exclusive Line, a w niższych liniach raczej nie. **Do potwierdzenia.**
Hettich / GTV / Häfele / Kesseböhmer — **nie wymienione**.

### 2.6 Funkcje / mechanizmy fabryczne — **najlepsza lista z całego zestawu**
Z katalogu Exclusive Line, dział „Wyposażenie dodatkowe" [VP, s. 63–64]:
- **Le Mans II ARENA Pure** (narożnik wysuwany — Peka)
- **TANDEM III ARENA Pure** (kosz cargo — Peka)
- **Corner Comfort Linia Maxima PURO** (Magic-Corner-podobny narożnik — Rejs)
- **Cargo mini boczne** Linia Maxima PURO i Maxima EVO (Rejs)
- **Cargo maxi** Linia Maxima EVO (Rejs)
- **DRP kosz Maxima SILVA**
- **DISPENSA Libell** (słupek wysoki wysuwany)
- **Podnośnik Blum HK-XS** w szafkach górnych otwieranych do góry, **wersja TIP-ON w standardzie**
- **Szuflady wewnętrzne** (szafka dolna z frontem i 3 szufladami wewnętrznymi)
- **Cargo szufladowe** (szafka dolna z 2 szufladami i 1 frontem)
- **Kosze segregacyjne**: szuflada z pojemnikami SEGREGO 60 i 80 cm; BE ECO pojemniki 3×14,5 L; sortowniki na odpady; szafka dolna pod kosze do segregacji z prowadnicami i mocowaniem frontu
- **Oświetlenie LED**: zestaw QUATRO LED 1/2/3/4-punktowy (barwa ciepła lub zimna), taśma LED w profilu aluminiowym w różnych wariantach
- **Fronty zmywarek** (osobna pozycja), witryny w szafkach wiszących i słupkach, szafki z systemem podblatowym, szafka dolna wyspowa z narożną witryną ALU
- Odnośnik w katalogu: „Pełną ofertę koszy znajdziesz w katalogu akcesoriów dodatkowych" — **tego katalogu nie znalazłem do pobrania** [VP]

**To pokrywa niemal cały nasz zakres „nowoczesnych mechanizmów ukrytego schowka".** Brakuje tylko AVENTOS (mają Blum HK-XS zamiast), LEGRABOX/TANDEMBOX pod nazwą i SPACE TOWER.

### 2.7 Pliki do pobrania — **NAJWIĘCEJ Z CAŁEJ LISTY, bezpośrednie URL-e**
Wszystkie pobrane i przeczytane 29.11.2026 [VP — https://www.stolkar.pl/katalogi/]:
- https://www.stolkar.pl/wp-content/uploads/2026/03/Katalog-EXCLUSIVE_LINE_ver0603.pdf (18,7 MB — **najważniejszy, ma typoszereg brył z wymiarami i symbolami, wzorniki i listę mechanizmów**)
- https://www.stolkar.pl/wp-content/uploads/2026/02/STOLKAR-Katalog_Biznesowy.pdf (21,1 MB — PL/EN, oferta B2B)
- https://www.stolkar.pl/wp-content/uploads/2026/08/TREND_LINE_ver0108.pdf (nie udało się pobrać przy pierwszej próbie, URL poprawny)
- https://www.stolkar.pl/wp-content/uploads/2026/03/Katalog-Modern-Line.pdf
- https://www.stolkar.pl/wp-content/uploads/2026/05/STOLKAR_ECO_Line_PL.pdf (6,3 MB)
- https://www.stolkar.pl/wp-content/uploads/2026/08/COSMO_DESIGN_ver0108.pdf (7,2 MB)
- https://www.stolkar.pl/wp-content/uploads/2026/07/STOLKAR_Cosmo_0526_PL.pdf
- https://www.stolkar.pl/wp-content/uploads/2026/08/Trendbook-TrendLine-PL_LR.pdf (12,3 MB)
**Cenników PDF nie ma. Plików CAD/DXF nie ma publicznie**, ale jest **biblioteka mebli w Pro100** dla partnerów (patrz niżej) — to w praktyce biblioteka bryłowa do projektowania.

### 2.8 Zdjęcia — **TAK, wprost obiecane partnerom**
Z pakietu wsparcia sprzedaży [VP — https://www.stolkar.pl/strefa-b2b/ i katalog biznesowy]:
> „SKUTECZNY MARKETING: ✔ **Profesjonalne zdjęcia i filmy** – atrakcyjna prezentacja produktów, która przyciąga klientów. ✔ **Katalogi i wzorniki dekorów** – wszystko, czego potrzebujesz do skutecznej prezentacji. ✔ Silna obecność online – wsparcie w mediach społecznościowych i działania reklamowe."
> „INDYWIDUALNE PROJEKTY BEZ OGRANICZEŃ: ✔ Zespół projektantów i technologów ✔ **Biblioteka mebli w Pro100** – łatwe projektowanie i wizualizacje ✔ Szkolenia produktowe."
> „OBSŁUGA I LOGISTYKA: ✔ Synchronizacja stanów magazynowych ✔ **Dedykowany opiekun handlowy** i przedstawiciele ✔ **Przejrzyste warunki współpracy**."
**To jedyna firma, która wprost pisze, że daje partnerom zdjęcia produktowe.** Formalnych warunków licencji nie podają — do ustalenia w umowie.

### 2.9 Lokalizacja i odległość
**ul. Niskie Brodno 4, 87-300 Brodnica** (woj. kujawsko-pomorskie) [z listy partnerów, potwierdzone w raporcie]. Showroom **500 m²** w Brodnicy — „Zobacz, dotknij, przetestuj" [VP].
Do granicy niemieckiej (Świecko / Kostrzyn): **~430–460 km** [EST]. Do Hagi **~1 150 km** [EST]. **To jedna z najdalszych lokalizacji — duży minus logistyczny.**

### 2.10 B2B, minimum, rabaty
- Firma istnieje **37 lat** [VP]
- **Eksport miesięczny** do: Niemiec, Francji, Hiszpanii, Estonii, Wielkiej Brytanii [VP — katalog biznesowy]. Holandii nie wymieniają.
- Certyfikat **FSC**, kleje wodne, recykling odpadów [VP]
- „Meble w paczkach!" — flat-pack, „making transport and storage more efficient" [VP]
- **Minimum zamówienia, rabaty i terminy płatności — nie podane nigdzie** [VP]
- Kontakt B2B: formularz na /strefa-b2b/ (imię, email, nazwa firmy, miasto, treść) + kontakt@stolkar.pl

---

## 3. Spółka Meblowa KAM — Milejewo k. Elbląga

Strona: https://www.meblekam.pl/ [VP]

### 3.1 Czy robi na wymiar — **podwójna odpowiedź: KAMMONO = (a), KAM Premium Plus / Pro-Line = (c)**
To jest najważniejsze ustalenie o KAM i nie ma go w żadnym dotychczasowym raporcie. Z FAQ [VP — https://www.meblekam.pl/faq/]:
> „W przypadku kuchni **systemowych, np. KAMMONO, montaż leży po stronie klienta.** (…) Meble są **zmontowane tylko w przypadku kuchni systemu KAM Premium Plus, KAM Pro-Line. Są to systemy, do których niezbędna jest pomoc projektanta, który wykona pomiar pomieszczenia, a następnie projekt, na podstawie którego ekipa montażowa zajmie się zainstalowaniem zabudowy kuchennej w domu Klienta.**"
> „Czy można domówić jakiś element pod indywidualny wymiar Klienta? **Tak, o ile technologia, którą stosuje producent, pozwala na takie zamówienie.**"
> „Meble Systemowe KAMMONO mają określoną kolorystykę, przedstawioną w katalogach. Natomiast **meble »na wymiar«, z całej kolekcji Mebli KAM, mają kolorystykę bardzo szeroką i można ją dowolnie dobierać** z aktualizowanej na bieżąco oferty."

Czyli: **KAMMONO to katalog stałych wymiarów (model a) w paczkach** — i to jest linia z cennikiem. **KAM Premium Plus i KAM Pro-Line to produkcja na wymiar (model c)**, ale wymagają projektanta i mają model sprzedaży z montażem przez salon — czyli to jest dokładnie to, co my robimy, i może być konflikt. **Do wyjaśnienia mailem: czy sprzedadzą nam Premium Plus jako same meble, bez ich projektanta i montażysty.**

### 3.2 Cennik — **TAK, publiczny PDF, detaliczny BRUTTO w zł**
https://www.meblekam.pl/assets/pdf/nowy%20cennik%20kammono_pln_v4_kwiecie%C5%84_2026.pdf — pobrany, 4,2 MB, 2 841 wierszy tekstu [VP]
„Cennik Detaliczny Brutto PLN ważny od Kwietnia 2026r." / „ważny od 13 Kwietnia 2026r., V4/2026" [VP]
**Nagłówek cennika — kluczowa informacja:**
> „Ceny szafek obejmują: korpusy z półkami, fronty, zawiasy puszkowe, szuflady, podnośniki gazowe, uchwyty oraz nóżki."
**Czyli u KAM w cenie jest KOMPLETNA szafka z frontem, okuciami, uchwytem i nóżkami.** To zupełnie inna baza niż u 4stol i dlatego ceny wyglądają wyżej.
Z FAQ: „Ceny mebli KAMMONO są **sugerowanymi cenami detalicznymi** i mogą występować różnice w poszczególnych miejscach" [VP] — czyli jest marża dealerska do negocjacji.
**Ceny tylko w złotych. Euro — nie ma.**

### 3.3 Struktura cennika — 9 grup cenowych
Każda bryła ma 9 cen, zależnych od grupy frontu [VP]:
`P00 · P2/K2/KC2 · OS_2 · P4/KC4 · F · M4 · FG2/FG3 · L4_M · L4_P`
P00 = najtańszy (korpus/front podstawowy), L4_P = najdroższy. Rozrzut typowo **×1,2 do ×1,45** między P00 a L4_P.

### 3.4 CENY KAM — pozycje reprezentatywne (brutto zł, kompletna szafka)
| Pozycja | Symbol | P00 (najtaniej) | L4_P (najdrożej) |
|---|---|---|---|
| Szafka dolna 60 cm, 1 front | D60.1 | 288 | 668 |
| Szafka dolna 60 cm (większa, 1 front) | D60 | 305 | 679 |
| **Szafka dolna 60 cm, 3 szuflady** | DS60/3 | **596** | **967** |
| Szafka dolna 60 cm, 3 szuflady (głębsze) | DSS60/3 | 971 | 1 341 |
| Szafka dolna 60 cm, 2 szuflady + płyta | DSS60/2PŁ | 804 | 1 179 |
| **Szafka pod zlew 60 cm** | DZ60.1 | **282** | **663** |
| Szafka pod zlew 60 z segregacją | DCSS60/WE2 | 1 044 | 1 425 |
| Szafka dolna z koszem cargo 15 cm | DC15 | 471 | 562 |
| Szafka dolna z koszem cargo 20 cm | DC20 | 528 | 651 |
| Szafka dolna z koszem cargo 30 cm | DC30 | 607 | 794 |
| Narożnik dolny z półką obrotową 90 | DRP90 | 552 | 956 |
| Narożnik dolny 110×65 | DPRP110x65 | 459 | 861 |
| **Blat 60 cm R3** | — | **268 zł / mb** | — |
| **Blat 92 lub 120 cm R3** | — | **564 zł / mb** | — |
[VP — cennik KAMMONO V4/2026]

**Uwaga: szafki dolne 60 cm z DWOMA frontami nie znalazłem w cenniku** — KAM buduje szeroko moduły 1-frontowe do 60 cm i dwufrontowe dopiero od 70–90 cm (D70, D80 = 341–844 zł). **Szafki górnej 60 cm z dwoma frontami też nie udało się jednoznacznie wyłuskać** — cennik ma osobne tabele dla W…/61, W…/71, W…/90, W…/100, BW…, WO…/29, WO…/35, szafek z okapem i z mikrofalą, i bez odczytania układu kolumn na tych stronach nie podam ceny bez ryzyka pomyłki. **Ten fragment cennika wymaga ręcznego przejrzenia PDF-a.**
**Szafy dwudrzwiowej nie ma — KAM robi tylko kuchnie i stoły.**

### 3.5 Wyposażenie i mechanizmy — ceny z cennika (brutto zł)
| Pozycja | zł |
|---|---|
| Półka ERGO OPTIMA biała do DPRP110 (prawa/lewa) | 752 |
| Półka ERGO OPTIMA biała do DPRP115 | 873 |
| Półka ERGO OPTIMA grafit do DPRP110 | 707 |
| **Półka obrotowa do szafki DRP90** | 673 |
| Kosz na odpady 13 l | 94 |
| Sortownik na odpady 12 l | 23 |
| Sortownik 3×14 l do szafki DZCSS60 | 217 |
| Sortownik 2×15 l | 284 |
| **Sortownik PRAKTIKO „80" 3×15 L H300** (Rejs) | 204 |
| Sortownik PRAKTIKO „80" 2×15 L + 2×7 L H300 | 196 |
| Przegroda szuflady białej DSS 50–60 | 99 |
| Przegroda szuflady białej DSS 65–90 | 138 |
| Przegroda szuflady szarej DSS 65–90 | 164 |
| BOXSIDE szklany typu C/D L-450 i L-500 | 63 / 65 |
| **LED BELIZE 2×3,5 W / 3× / 4×** | 255 / 328 / 401 |
| LED LENA 3×4,2 W / 4× | 235 / 315 |
| LED ROUND 2×2 W / 3× / 4× | 187 / 229 / 291 |
| LED OL14 1×3 W … 6×3 W | 219 … 522 |
| Okap PK2C | 660 |
| Zlewozmywaki Z3–Z6, S2, T1–T5 | 482 – 947 |
| Zestawy zlewozmywak ONYX T1/T4/T6/T7 | 1 049 – 1 574 |
| Wkład ochronny do szafki zlewozmywakowej 60/80/90 | 44 / 53 / 57 |
| Hartowana półka szklana 40–80 | 19 – 35 |
| Wyspy z blatem / bez blatu | liczone: (długość w m × stawka/mb) + nogi/kpl. Przykład z cennika: P2 ZW8LPB120 = (1,2 × 476 zł) + 565 zł = **1 136,20 zł** |
[VP]

### 3.6 Okucia — **BLUM Tandembox Antaro, potwierdzone w katalogu**
Z katalogu KAMMONO [VP — https://www.meblekam.pl/assets/pdf/KAMMONO-2026-10-14-www.pdf, s. 3]:
> „**BLUM Tandembox Antaro** — 30–65 kg udźwigu łącznie z szufladą" — oznaczony jako **nowość**
Zawiasy i podnośniki [VP — https://www.meblekam.pl/kammono/]:
> „Zawias puszkowy z cichym domykaniem (fi = 35 mm), regulowany w trzech płaszczyznach."
> „Podnośniki gazowe w szafkach wiszących okapowych oraz w wybranych szafkach z możliwością montażu okapu kuchennego."
Sortowniki **PRAKTIKO** = produkt Rejs [VP, poszlaka po nazwie].
**Hettich, GTV, Kesseböhmer, Häfele — nie wymienione.**
Zawias puszkowy bez marki = **prawdopodobnie tańsze okucie w standardzie, Blum Tandembox jako opcja**. Cennik nie pokazuje jawnej dopłaty za Blum — prawdopodobnie siedzi w grupach cenowych. **Do zapytania.**

### 3.7 Wachlarz — **największy liczbowo z całej listy**
Z katalogu KAMMONO, strona z liczbami [VP]:
| | |
|---|---|
| **Szafki** | **ponad 170 modeli** |
| **Fronty** | **ponad 220 wzorów i kolorów** |
| Korpusy | 5 kolorów (biały, szary stalowy, kaszmir B, kakao, czarny), płyta laminowana **16 mm**, obrzeże ABS 1 mm |
| Szuflady | 3 rodzaje, 3 wysokości |
| Blaty | 18 dekorów |
| Nóżki regulowane | 10 cm lub 15 cm |
| Szafki wiszące | 6 wysokości, 3 głębokości |
| Szafki dolne | 2 głębokości |
**Uwaga techniczna dla nas: korpus 16 mm, nie 18 mm.** Stolkar i 4stol dają 18 mm. To realna różnica jakościowa, o której trzeba wiedzieć przy sprzedaży.

### 3.8 Fronty KAM — technologie
Z katalogu KAMMONO [VP]:
- **K2 / KAMMONO BLACK** — front laminowany 18 mm, **czarne obrzeże ABS o grubości 3 mm**, uchwyt krawędziowy aluminiowy czarny zintegrowany z obrzeżem, 2 długości uchwytów. **Wzór przemysłowy zastrzeżony w UE, zgłoszony jako wynalazek w UPRP.** Dekory: Dąb Cremona, Hikora, Jodełka, Nebraska, Barista, Złoty, Dunin, Arlington, Estana, Belmont, Vicenza, Szałwia, Kakao, Kaszmir B, Biały Platynowy
- **KC2** — jak K2, ale obrzeże 1 mm w kolorze frontu, 5 długości uchwytów
- **KC4** — powłoka **anti-fingerprint**, odporne na zarysowania, mat „aksamitny w dotyku" i połysk: Krem, Kaszmir, Skalny, Bazalt, Biały, Szary MAT, Biały POŁYSK
- **MDF lakierowany jednostronnie**
- **MDF frezowany, pokryty jednostronnie folią**
- **MDF dwustronnie pokryty laminatem akrylowym SUPERMAT**, krawędzie ABS
- **Witryny ze szkłem**: bezbarwne, grafit ciemny, **ryflowane**
- 18 dekorów blatów + dodatkowe dekory w wyspach kuchennych + dekory stołów (San Sebastian, Marmur Calacatta, Marmur Crystal, Beton Jasnoszary / Ciemnoszary, Dąb Belmont, Trawertyn)
**Fornir, fenix, pełny akryl — nie znalazłem.**

### 3.9 Pliki do pobrania — **TAK, dużo, bezpośrednie URL-e**
Wszystkie pobrane i przeczytane 29.11.2026 [VP]:
- https://www.meblekam.pl/assets/pdf/KAMMONO-2026-10-14-www.pdf (10,9 MB — katalog inspiracji, wzorniki frontów, dane liczbowe)
- https://www.meblekam.pl/assets/pdf/KAMMONO_techniczny_podstawowy_I_2026.08.31-WWW.pdf (5,9 MB — **katalog techniczny; pobrany, ale pdftotext nie wyciągnął z niego tekstu, czyli to skan/grafika. Trzeba otworzyć wzrokowo — tam najpewniej są rysunki i wymiary brył**)
- https://www.meblekam.pl/assets/pdf/nowy%20cennik%20kammono_pln_v4_kwiecień_2026.pdf (4,2 MB — **CENNIK**)
- https://www.meblekam.pl/assets/pdf/KAMSET_2026-04-13_www.pdf (1,95 MB — katalog KAM-SET)
- https://www.meblekam.pl/assets/pdf/kamset-cennik-2026.pdf (43 kB — cennik KAM-SET)
- https://www.meblekam.pl/assets/pdf/Katalog_VIKAM-2026.09.17-www.pdf (6,8 MB — stoły VIKAM; też bez warstwy tekstowej)
- https://www.meblekam.pl/assets/pdf/Cennik%20Stołów%20Vikam_PLN_kwiecień_2025.pdf
**Plików CAD/DXF nie ma publicznie.**

### 3.10 Zdjęcia — **TAK, w Strefie kontrahenta, z WARUNKAMI**
Z https://www.meblekam.pl/strefa-kontrahenta/ [VP]:
> „Dostępna tylko dla zalogowanych. (…) **Logując się, oświadczasz zapoznanie się z warunkami korzystania z materiałów graficznych.** Jeżeli nie posiadasz loginu i hasła (…) wyślij swój **numer Klienta KAM**, pełną nazwę, jak też adres firmy na konto e-mail: **paszej@meblekam.pl**."
Czyli: materiały graficzne są, ale pod loginem, a login dostaje się po zostaniu klientem (numer Klienta KAM). **Warunków licencji nie da się przeczytać bez konta.** paszej@meblekam.pl to nowy, bardziej celny kontakt niż centrala — dopisz go do listy partnerów.

### 3.11 Lokalizacja, firma, warunki
- **Zakład: Milejewo k. Elbląga, ul. Elbląska 63** (tam też jedyny Salon Firmowy KAM). Teren 4,5 ha, hale **10 000 m²**, zarządzanie ERP [VP — https://www.meblekam.pl/o-firmie/]
- Istnieje **od kwietnia 1991 r.**, polski kapitał 100%, Spółka Meblowa KAM sp. j. [VP]
- **Sprzedaż w ponad 300 sklepach i salonach w Polsce, eksport do 28 krajów** [VP]
- **11 Złotych Medali MTP**, ok. 30 zastrzeżonych wzorów w UPRP i EUIPO [VP]
- **Gwarancja: 2 lata** [VP — FAQ]
- **Termin realizacji: 4–6 tygodni** [VP — FAQ]
- **Termin reklamacji: 4 tygodnie** (2 na rozpatrzenie + 2 na realizację) [VP]
- „Atrakcyjne warunki współpracy oferowane przez KAM (…) powodują, że z roku na rok zwiększa się ilość firm, które podejmują współpracę jako **Partnerzy Handlowi** Spółki Meblowej KAM" [VP] — **program partnerski istnieje, warunków nie podają**
- Osobna podstrona „Przedstawiciele Handlowi" i „Współpraca" — do przejrzenia
- Do granicy niemieckiej: **~470–500 km** [EST]. Do Hagi **~1 200 km** [EST]. **Najdalej z całej listy razem ze Stylfrontem.**

---

## 4. Dagana — Nowy Tomyśl

Strona: https://dagana.pl/ — **cała strona to 3 podstrony** (`/`, `/dlaczego-my/`, `/kontakt/`) plus galeria realizacji. WordPress, zdjęcia z 2017 i 2022 r. [VP]

### 4.1 Czy robi na wymiar — **MODEL (c), wprost, i montuje za granicą**
Jedyne zdanie, które naprawdę się liczy [VP — https://dagana.pl/dlaczego-my/]:
> „Proponujemy Państwu zabudowy, które **produkujemy zgodnie z Waszymi wymaganiami**, a **montujemy w każdym zakątku Polski oraz poza jej granicami**."
Plus, w stopce każdej strony [VP]:
> „**Możliwość wysłania mebli wraz z instrukcją do samodzielnego montażu**"
To jest dokładnie nasz model: oni produkują wg naszych wymagań i dają instrukcję montażu. Ale są dwa znaki ostrzegawcze: (1) montują sami także poza Polską, czyli mogą nas traktować jako konkurencję, (2) deklarują „pełną obsługę związaną z wykonaniem mebli", czyli ich model to sprzedaż do klienta końcowego, nie dostawa do firmy.

### 4.2 Sklep z cenami — **NIE, zero cen**
Jedyna liczba to „Nieustająca promocja 10% — o szczegóły zapytaj w salonie" [VP].

### 4.3 Wachlarz, fronty, okucia, mechanizmy — **NIE USTALONO**
Strona nie podaje ani jednej nazwy dekoru, ani jednej marki okucia, ani jednej bryły szafki. Jedyne, co piszą [VP]:
> „Bogaty wachlarz materiałów umożliwia indywidualny wybór ustawień, stylu i wybarwień mebli. (…) bogatą kolekcję dostępnych deseni i faktur **można obejrzeć w naszym salonie**."
> „Śledzimy cały czas rynek materiałów i **okuć do mebli**, bierzemy udział w szkoleniach i targach (…) Każde nowe rozwiązanie zanim trafi na stałe do naszej oferty jest dokładnie analizowane."
> „Przemyślana przez projektantów aranżacja wnętrz kuchennych pozwala wykorzystać **wiele nowoczesnych rozwiązań i sprzętów**."
Czyli: mówią, że znają się na okuciach, ale nie podają ani jednej marki. **Wszystko do zapytania mailem — to najmniej przejrzysta firma z listy.**

### 4.4 Pliki do pobrania — **BRAK**. Zdjęcia — **nie ustalono, brak regulaminu i strefy partnera** [VP]

### 4.5 Lokalizacja — **najlepsza po 4stol**
**„DAGANA" Sp. z o.o., ul. Ogrodowa 28, 64-300 Nowy Tomyśl** — kod pocztowy to nowa informacja, w liście partnerów go nie było [VP].
Telefony: **608 568 163, 606 917 086, (61) 44 28 584**; projekt@dagana.pl; pon–pt 8:00–18:00 [VP]
Nowy Tomyśl leży przy A2, **~90 km od przejścia Świecko** [EST]. Do Hagi **~830 km** [EST]. **Z autostradą A2 pod bokiem to logistycznie druga najlepsza lokalizacja.**

### 4.6 Minimum, B2B, rabaty — **NIE USTALONO** (nic na stronie)

---

## 5. MAGUBO — Gubin (to konkurent, nie dostawca)

Strona: https://magubo.de/ (magubo.com nie jest dopuszczona w ustawieniach sieci tej sesji) [VP]

Potwierdzam i uzupełniam to, co już wiemy z raportu R7. Nowe fakty z 29.11.2026:

### 5.1 Model — **(c) pełny, ale z ICH pomiarem, nie z naszych rysunków**
Mają osobną sekcję zatytułowaną **„Kein Online-Konfigurator"** [VP — https://magubo.de/kuechen]:
> „Sie konfigurieren nichts selbst. Fotos und grobe Maße genügen für eine erste Preiseinschätzung. Danach kommt unser Team zum Aufmaß, plant in 3D und fertigt in der eigenen Tischlerei in Gubin."
Czyli: **nie przyjmują wymiarów od klienta, zawsze mierzą sami.** Argumentują to wprost: „Ein Aufmaß aus Ihren eigenen Zahlen ist das größte Risiko." Dla nas to oznacza, że jako dostawca dla naszej firmy musieliby zmienić swój proces — co da się ustalić tylko rozmową.

### 5.2 Ceny — **tylko „od", w euro, detaliczne z VAT i montażem**
| Produkt | Cena |
|---|---|
| Kuchnia komplet (z blatem, dostawą, montażem, **bez AGD**) | **od 4 500 €** |
| Szafa wnękowa / Einbauschrank | **od 2 000 €** (za prosty element, nie za ścianę) |
| Szafa pod skosy (Dachschrägenschrank) | od 2 000 € |
| Garderoba, meble łazienkowe | bez ceny |
[VP — https://magubo.de/leistungen, /kuechen, /einbauschraenke]
Proces płatności: **30% zaliczki na start produkcji** [VP]. Produkcja **8–10 tygodni**, montaż 1–2 tygodnie później, sam montaż 1–3 dni [VP]. **Gwarancja 24 miesiące z dojazdem do klienta** [VP].

### 5.3 Materiały i okucia — nazwane wprost
[VP — https://magubo.de/kuechen, sekcja „Materialien und Beschläge Ihrer Maßküche"]:
- **EGGER** — „Dekorplatten in über 100 Oberflächen, feuchtraumgeeignet und kratzfest — mit passenden Kanten" → **ponad 100 dekorów**
- **BLUM** — „Vollauszüge, Dämpfung und **TIP-ON**-Technik für Fronten ohne Griffe"
- **HETTICH** — „Scharniere und Schranksysteme mit 24 Monaten Garantie"
Zdanie, które warto zapamiętać przy rozmowie o cenie [VP]:
> „**Die Beschläge von Blum und Hettich sind in jeder Preisklasse dieselben; daran sparen wir nicht.**"
Czyli: u MAGUBO Blum/Hettich jest w standardzie w każdej klasie cenowej, nie jako dopłata. To jest ich argument sprzedażowy i **dokładnie ten argument musimy mieć też my**, bo inaczej przegramy na jakości okuć.
Co kosztuje więcej, według nich: fronty (melamina najtaniej, lakier i fornir drożej), blat (laminat / kamień / ceramika) oraz **„die Innenausstattung — jeder Vollauszug, jede Ecklösung, jede Beleuchtung ist ein eigener Posten"** [VP].

### 5.4 Mechanizmy w szafach
[VP — https://magubo.de/einbauschraenke]:
- Drzwi przesuwne albo uchylne (doradzają po rzucie)
- **TIP-ON od Blum** albo wąskie listwy uchwytowe z dębu albo przelotowe wgłębienia uchwytowe
- **Profile LED w półkach i na drążkach, włączane kontaktronem drzwiowym albo czujnikiem**, z przewodem kładzionym przy montażu
- Garderoby: otwarte ściany regałowe z listwami uchwytowymi zamiast drzwi, półki doświetlone LED
- Przedpokój: ławka z siedziskiem, wysuwany schowek na butyn (Schuhauszug), drążek

### 5.5 Pliki, zdjęcia, B2B
- **Brak plików do pobrania.** Brak cennika, brak katalogu, brak strefy partnera [VP]
- **Brak jakiejkolwiek oferty B2B** — cała strona jest skierowana do klienta końcowego w Niemczech [VP]
- Referencje: „Gezeigt werden drei von 14 Rückmeldungen" — czyli mają **14 opinii klientów**, co sugeruje firmę małą albo młodą w tym kanale [VP]
- Zasięg montażu: Berlin, Potsdam, Cottbus, Drezno, Lipsk, Magdeburg + Brandenburgia, Saksonia, Saksonia-Anhalt. Dojazd z Gubina „30 Minuten bis drei Stunden" [VP]
- Adres: **MAGUBO, Kresowa 286, 66-620 Gubin, Polen**; shop@magubo.com; WhatsApp +49 157 5299 0595 [VP]. **Ulica Kresowa 286 to nowa informacja — w liście partnerów był tylko kod pocztowy.**

### 5.6 Lokalizacja
**Gubin, 66-620** — bezpośrednio na granicy (przejście Gubin/Guben, **0 km**). Do Hagi **~790 km** [EST]. **Najlepsza lokalizacja z całej listy — i dlatego jest konkurentem, nie dostawcą.**

---

## 6. Euro-Stol — Poznań (fronty)

Strona: https://www.euro-stol.eu/ [VP]

### 6.1 Czy robi na wymiar — **MODEL (c) W NAJCZYSTSZEJ POSTACI. To najważniejsze zdanie całego badania.**
[VP — https://www.euro-stol.eu/wspolpraca, sekcja „Ograniczenia"]:
> „**Nie posiadamy programu »STANDARD«. Każdy element realizowany jest na podstawie zamówienia w praktycznie dowolnych wymiarach**, jednak z pewnymi ograniczeniami wynikającymi z technologii, używanych materiałów i parku maszyn. Fronty fornirowane: wymiary maksymalne **2490 × 1290 mm**. Fronty lakierowane: wymiary maksymalne **2780 × 1300 mm**."

### 6.2 Jak składa się zamówienie — gotowy proces dla nas
[VP — https://www.euro-stol.eu/wspolpraca]:
- **Formularze zamówienia w XLS do pobrania** (osobny na fronty fornirowane, osobny na lakierowane): „arkusz kalkulacyjny do wypełniania i nadsyłania mailem. **Liczy powierzchnię zamawianych formatek, a w zakładce WYCENA na podstawie otrzymanego cennika można zamówienie wstępnie samodzielnie wycenić.**"
- Co trzeba podać przy froncie lakierowanym: a) kolor lakieru (**paleta ICA, RAL, NCS**), b) połyskowość (połysk / półmat / mat), c) **typ frezu krawędzi**: F1 (faza 45° 10 mm), F2 (faza 20° 20 mm), F4 („mydełko"), **Kr (frez tworzący uchwyt krawędziowy)**, R0 (na ostro)
- Na zamówieniu muszą być: nazwa firmy, kontakt do osoby składającej, data i numer zamówienia
- **Korekty: po 1–2 dniach roboczych zamówienie idzie na produkcję i każda zmiana po tym terminie = nowe zamówienie + koszt zużytych materiałów**

**To jest dokładnie ten dostawca, do którego można wysłać listę wymiarów w Excelu i dostać fronty.** Żadna inna firma z listy nie ma takiego procesu udokumentowanego publicznie.

### 6.3 Cennik — **PUBLICZNY PDF, CENY NETTO, z rabatem dla stałych klientów**
Bezpośredni URL [VP]: **https://www.euro-stol.eu/lib/cmb7oa/CENNIK2026-fronty_EURO-STOL_20260201-mlgcid3p.pdf** (245 kB, 4 strony, „CENNIK NA FRONTY I USŁUGI, Poznań, dnia 27 styczeń 2026", obowiązuje od 1 lutego 2026 do odwołania)
Na stronie cennika [VP]: „**Dla stałych klientów od poniższego cennika udzielamy rabatu**" — rabat istnieje, wysokości nie podają.

### 6.4 CENY Euro-Stol — NETTO zł/m²
**Fronty MDF lakierowane, gładkie, frez R0/R2/R5/R8/F1/F2/F4** (18 mm / 22 mm):
| Wariant | 18 mm | 22 mm |
|---|---|---|
| **BIAŁY** | **518** | 544 |
| **KOLOR (ICA / RAL / NCS)** | **597** | 623 |
| METALIK lub PERŁA | 777 | 803 |
| Biały z powłoką niepalcującą UltraMAT Anti Finger | 714 | — |
| Kolor z powłoką UltraMAT Anti Finger | 793 | — |
| Lakier metaliczny | 777 | — |
| **RYFLOWANY T (nowość), biały / kolor** | **1 102 / 1 163** | 1 128 / 1 189 |

**Fronty frezowane (z wąskimi płaszczyznami lakierowanymi), 18 / 22 mm:**
biały półmat-mat 674/700 · biały ze szprosami 777/803 · kolor półmat-mat 775/801 · kolor ze szprosami 895/921 · biały połysk 725/751 · kolor połysk 835/861 · kolor połysk ze szprosami 954/980. Wyższe grupy frezów: 707–1 076 zł/m².

**Fronty fornirowane, okleina naturalna modyfikowana** (rdzeń płyta wiórowa), 19 mm:
- grupa 1 (dąb, dąb bielony, dąb szary, heban, orzech, palisander Indiana, teak, wenge, wiąz, zebrano, drzewo sandałowe, oliwka Sewilla): **728 zł/m²**
- grupa 2 (czereśnia, dąb mocca/milton/nero/solano, heban Makassar, oliwki Boliwia/Cordoba/Prima, palisander, teak Floryda): **759 zł/m²**
- grupa 3 (bambus, frake savana, heban Morocco, orzech sycylijski, palisander Rio/Salvador/Borneo): **890 zł/m²**
Dopłata za **rdzeń MDF**: +49 zł/m² (19 mm), +59 (25–38 mm), +74 (do 50 mm), +98 (powyżej 50 mm) [VP]

**Fronty fornirowane, okleina naturalna niepowtarzalna**, 19 mm:
dąb prostosłoisty / flader, jesion twardzielowy, olcha, sapeli **720** · dąb sękaty, amazakoue, czereśnia amerykańska, eukaliptus, merbau, orzech amerykański, sucupira **791** · dąb wędzony, teak, wenge, zebrano **896** · dąb sękaty szczotkowany **935** · jabłoń indyjska, imbuia pomele **1 106** · santos palisander **1 554**

**Mnożniki grubości (wszystkie fronty):** 22 mm +26 zł/m² · 25–38 mm **+20%** · do 50 mm **+50%** · powyżej 50 mm **+100%**

**Usługi i dopłaty (netto):**
| Usługa | Cena |
|---|---|
| Lakierowanie BIAŁE (materiał powierzony) | 422 zł/m² |
| Lakierowanie KOLOR ICA/RAL/NCS (połysk, półmat, mat) | 496 zł/m² |
| Powłoka niepalcująca UltraMAT Anti Finger | +196 zł/m² |
| Front na czarnym MDF (lewa str. czarny laminat) | +5% |
| Front witryna (ramiak 70 mm) | 0% |
| Wyfrezowanie pod szybę i uszczelkę + uszczelka gumowa | +25% |
| Zgrywanie usłojenia na sąsiednich frontach | +30% (fornir) |
| Lakierowanie jednej płaszczyzny w połysku (fornir) | +30% |
| Bejcowanie bejcą nitro/rozpuszczalnikową SOPUR | +20 zł/m² |
| Bejcowanie bejcą pastelową SOPUR | +40 zł/m² |
| **Wyfrezowanie pod uchwyt wpuszczany** | **23 zł/szt** |
| Frezowanie nuty pod uchwyt ZOBAL typu UKW | 23 zł/mb |
| **Uchwyt krawędziowy frez 45°** | **+15%** |
| **Uchwyt krawędziowy frez UKR** | **+20%** |
| **Uchwyt krawędziowy frez KR** | **+25%** |
| Próbka koloru (do 283×396 mm) | 103 zł/szt (lakier), 145 zł/szt (fornir) |
| **PÓŁEXPRESS — 14 dni** | **+25%** |
| **EXPRESS — 7 dni** | **+50%** |
| Wstawka MARTA (100 mm szkła lub okleiny) | 122 zł/mb |
| Wstawka NATALIA (wstęga mlecznego szkła) | 140 zł/mb |
| Uchwyt Agata, Ola | 101 zł/mb |
| Wstawka DOMINIKA / SYLWIA | 111 zł/szt |
| Listwa wieńcząca górna MDF lakierowana (max 2700 mm) | 140 zł/mb (biały), 150 (kolor) |
| Listwa wieńcząca dolna | 96 / 101 zł/mb |
| Pilaster | 114 / 122 zł/mb |
[VP — cennik 01.02.2026]

### 6.5 Minimum zamówienia — **PODANE, jedyna firma z listy**
[VP — cennik, s. 4]:
> „**ZAMÓWIENIA, W KTÓRYCH POWIERZCHNIA ELEMENTÓW DANEGO KOLORU/GATUNKU JEST MNIEJSZA NIŻ 0,2 m², BĘDĄ WYCENIANE JAKO 0,2 m².**"
Czyli brak minimum kwotowego, tylko minimum 0,2 m² na kolor. **Bardzo wygodne dla nas na starcie.**

### 6.6 Terminy, gwarancja, reklamacje, transport
[VP — https://www.euro-stol.eu/wspolpraca + cennik]:
- **Termin: 4–6 tygodni** (cennik) / „około 20–25 dni roboczych, czyli 4–5 tygodni" (strona Współpraca). Dwa źródła się trochę rozchodzą — przyjmuj 4–6 tygodni.
- PÓŁEXPRESS 2 tygodnie +25%, EXPRESS 1 tydzień +50%, **ale: „należy skontaktować się telefonicznie, czy dane zamówienie można wykonać w trybie przyspieszonym"**
- **Gwarancja 12 miesięcy.** Jakość można kwestionować **tylko przed obróbką mechaniczną i nie później niż 5 dni od odbioru** [VP] — **to dla nas ryzyko: jeśli uszkodzenie wyjdzie przy montażu w Hadze trzy tygodnie później, formalnie jest po terminie.**
- Reklamacja: pisemne zgłoszenie + dostarczenie wadliwych produktów do oceny; w szczególnych przypadkach dopuszczają zdjęcia w wysokiej rozdzielczości
- **TRANSPORT: „Jedyna możliwość współpracy z nami to odbiór własny zamówionego towaru. Nie wysyłamy frontów i innych elementów firmami spedycyjnymi."** [VP] — dla nas bez znaczenia, jedziemy busem.

### 6.7 Pliki do pobrania
- Cennik PDF (link wyżej) [VP]
- **Formularz zamówienia na fronty fornirowane (XLS)** i **na fronty lakierowane (XLS)** — na stronie /wspolpraca w sekcji „Pliki do pobrania", opublikowane 01.09.2021 [VP]. Bezpośrednich URL-i do tych XLS-ów nie udało się wyciągnąć z HTML — są najpewniej podlinkowane w rozwijanych blokach; **trzeba wejść na stronę przeglądarką i kliknąć.**
- Katalogu produktowego z frontami jest podstrona „Fronty lakierowane — **strona w budowie**" [VP] — czyli wzornika lakierów online jeszcze nie ma.

### 6.8 Zdjęcia — **nie ustalono** (brak regulaminu, brak strefy partnera) [VP]

### 6.9 Lokalizacja i kontakt
**EURO-STOL P.P.H.U., Karol Chudziak, ul. Dobrepole 9, 61-324 Poznań** [VP — cennik]
tel./fax **+48 61 871 99 04** · **kom. 507-193-420** · **Karol@euro-stol.eu** · fb.com/EuroStolMeble
**To nowe dane: w liście partnerów nie było ani maila, ani nazwiska, ani adresu.** Raport partnerski mówił „Euro-Stol: telefonicznie, bo nie podają maila" — **to już nieaktualne, mail jest w cenniku PDF.**
Poznań → przejście Świecko: **~180 km** [EST]. Do Hagi **~870 km** [EST].

### 6.10 Meble
Mają podstronę „Meble pod wymiar" i „Realizacje", ale **podstrona „Meble pod wymiar" jest pusta — tylko nagłówek** [VP]. Czyli meble robią, ale nie prezentują. Sekcje „Glamour", „Magiczna garderoba", „Belki w mieszkaniu" to wpisy blogowe/realizacje.

---

## 7. Stylfront — Gronowo Górne k. Elbląga (fronty)

Strona: https://stylfront.pl/ [VP]

### 7.1 Czy robi na wymiar — **MODEL (c), z formularzem i SYSTEMEM ZAMÓWIEŃ ONLINE**
Formularz zamówienia (PDF, pobrany i przeczytany) ma tabelę na **25 pozycji z kolumnami: Element / Wysokość / Szerokość / Ilość / Uwagi**, plus pola: Rodzaj frontu, Rodzaj drewna, Kolor [VP — https://stylfront.pl/wp-content/uploads/2023/08/Formularz-Zamowienia.pdf]. Czyli: podajemy wysokość i szerokość każdego frontu. To jest produkcja z naszej listy wymiarów.
Uwaga praktyczna z samego formularza [VP]: „Formularz przeznaczony do wypełniania elektronicznego. Po wypełnieniu formularz należy wydrukować. **Nie ma możliwości zapisania wypełnionego formularza.**" — czyli lepiej używać wersji XLSX.
**Mają też system zamówień online** [VP — https://stylfront.pl/kontakt/#online]:
> „ZAMÓW ONLINE — Zamówienia na fronty akrylowe. Współpracujesz z nami? **Zarejestruj się do naszego systemu zamówień.** Jeśli potrzebujesz pomocy przy rejestracji — sprawdź instrukcję lub skontaktuj się z nami mailowo."
**To jedyna firma frontowa z listy mająca system zamówień B2B online.**

### 7.2 Ceny — **NIE. Zero cen na stronie i w plikach do pobrania** [VP]

### 7.3 Fronty — **NAJSZERSZA OFERTA FRONTÓW Z CAŁEGO ZESTAWU, ~240 pozycji w 8 kategoriach**
Policzone bezpośrednio z podstron [VP]:
| Kategoria | Pozycji | Szczegóły |
|---|---|---|
| **Fronty akrylowe** | **~53** | kolekcje **REHAU** (Noble Matt, Brilliant połysk, Brilliant mat, Crystal Deep, Crystal Pure, Crystal Strong, RAUVISIO Cube, RAUVISIO Tone) i **NIEMANN** (Kristall, Spectrum Gloss, Spectrum Mat, Spectrum Metal, Premium Mat, Premium Połysk, Vision Mat, Vision Metalik Mat, Vision Texture, Standard). „fronty Rehau pokryte akrylowym matowym laminatem o grubości 0,7 mm" |
| **Fronty lakierowane** | **~46 wzorów** (FREZ 01–49 + TAFLA R2, FREZ U, IRYS, IRYS 2, PINIA, SOFIA 1, SUMMER, RODOS, OSLO 1) | „malowane według wzornika **ICA, RAL, Renner, NCS**" |
| **Fronty surowe** | **~35** (FREZ 03–25+) | „płyty dwustronnie laminowane o zwiększonej gęstości, przystosowane do głębokiego frezowania (…) **4- i 5-osiowe centrum obróbcze CNC**" — baza pod własne lakierowanie |
| **Fronty drewniane** | **~40** (BERN JASNY/CIEMNY, AMBASADOR, APOLLO, CAPRI, CARMEN, DAKAR, DALTA 1, DUO, ELBA, ETNA, GRAND, GREK, HADES, HAWANA 1, IBIZA, ITALIANO, LEDA 1, LIMA…) | „z drewna: **dąb, olcha, brzoza, jesion, czereśnia, sosna**. Malowane bejcami i farbami" |
| **Fronty fornirowane** | **~25** | okleiny naturalne lub modyfikowane z wzorników **California Trading, Veneer Classic, ALPI** |
| **Fronty ekologiczne** | **~15** | „włoskie płyty meblowe pochodzące **w 100% z recyklingu**": Dąb Antico DR5, Rebel DB6, Mabathu A54, Riviera D99, Sabbia P52, Grigio DV4, Tavola P63, Scuro P64, Kasztan Scuro D18, Kora Bruciato DS2, Cement Italia DN8, Cement Kiruna DT4 |
| **Fronty ryflowane** | **~12** (FL 01–FL 12, w tym FL 05 i FL 11 w gr. 22 mm) | MDF lakierowany ryflowany |
| **Fronty lamelowe** | **~11** (ALBi 20/20, ALCz 20/20, OL 20/20, DL 20/10, DL 20/20, DLF 20/20, DLR 20/03, DP 04, DP 07, DRW 10/07, BROX) | „fronty z drewnianymi lamelami" |
| **Fronty oklejane laserowo** | technologia, nie osobna lista | „cienka warstwa akrylu (PMMA) trwale łączona z krawędzią frontu **bez widocznych spoin**" |
| **RAZEM** | **~240 pozycji** | |
**Fenix — nie znalazłem. Szkło — tylko jako element we frontach.**

### 7.4 Okucia i mechanizmy — **NIE ROBIĄ, to producent samych frontów** [VP]

### 7.5 Pliki do pobrania — **TAK, bezpośrednie URL-e**
[VP — https://stylfront.pl/do-pobrania/]:
- **Katalog 2025 (nowość)** — flipbook: https://stylfront.pl/KATALOG2025/index.html (wersja mobilna: /KATALOG2025/mobile/index.html, 124+ strony)
- https://stylfront.pl/wp-content/uploads/2024/09/Stylfront-2024-Katalog_compressed.pdf
- https://stylfront.pl/wp-content/uploads/2023/08/StylFront-Katalog-Podstawowy.pdf
- https://stylfront.pl/wp-content/uploads/2023/08/Stylfront-Katalog2023.pdf
- **https://stylfront.pl/wp-content/uploads/2023/08/Formularz-Zamowienia.pdf** (formularz ogólny, 25 wierszy)
- **https://stylfront.pl/wp-content/uploads/2023/08/Formularz-Zamowienia-Fronty-akrylowe.xlsx** ← **ten jest dla nas najważniejszy, Excel**
- https://stylfront.pl/wp-content/uploads/2023/08/Formularz-Zamowienia-Fronty-akrylowe.pdf
- https://stylfront.pl/wp-content/uploads/2023/08/Warunki-gwarancji-Fronty-Akrylowe.pdf
- https://stylfront.pl/wp-content/uploads/2024/11/GWARANCJA-LAKIER-PDF.pdf
- https://stylfront.pl/wp-content/uploads/2026/07/GWARANCJA-DREWNO-FORNIR.pdf
**Cennika PDF nie ma. CAD/DXF nie ma.**

### 7.6 Zdjęcia — **nie ustalono wprost**, ale strona ma gotowe zdjęcia wszystkich ~240 frontów w galeriach [VP]. Brak regulaminu. Do zapytania.

### 7.7 Lokalizacja i kontakt — poprawione
**Stylfront Sp. j., ul. Brylantowa 8, 82-300 Gronowo Górne** [VP — https://stylfront.pl/kontakt/]
tel./fax **+48 55 236 19 20** · kom. **+48 502 502 714, +48 502 449 591, +48 502 757 975** · **biuro@stylfront.pl** · **dominik.wagner@stylfront.pl**
**Trzy numery komórkowe i adres z ulicą to nowe dane — w liście partnerów ich nie było.**
Wersja angielska strony: https://stylfront.pl/en/ [VP]
Aktywni na targach: „Stylfront wyróżniony podczas **Warsaw Home Kitchen 2026**" (23.10.2026), nowość: „fronty akrylowe o strukturze metalu z efektem LAPPATO" (24.02.2026) [VP]
Gronowo Górne → granica niemiecka: **~480 km** [EST]. Do Hagi **~1 200 km** [EST]. **Najdalej, razem z KAM — ale to ten sam region, więc jeden kurs busa mógłby obsłużyć KAM + Stylfront.**

### 7.8 Minimum, rabaty — **NIE USTALONO** [VP]

---

## 8. LACPOL — Siepraw (fronty lakierowane)

Strona: https://lacpol.net/ [VP]

### 8.1 Czy robi na wymiar — **MODEL (c)**
[VP — https://lacpol.net/oferta/]:
> „Podstawowym asortymentem (**oprócz realizacji zamówień nietypowych**) jest produkcja frontów lakierowanych (jedno- lub dwustronnie) wykonanych z płyty MDF (także o podwyższonej odporności na wilgoć oraz ognioodpornej) w grubościach: **3, 10, 12, 16, 18, 22, 25, 28, 30, 32, 38, 44, 50 oraz 60 mm**. Dostępne wykończenie powierzchni lakierowanej: **połysk, mat, brokat oraz metalik**. Do wyboru klient otrzymuje **kilkadziesiąt wzorów, każdy w ponad 2 500 odcieni według standardów RAL, NCS, iCA**."
Formularza zamówienia ani instrukcji wymiarowania **nie mają publicznie** — tylko telefon i mail. **Do zapytania, czy przyjmą listę w Excelu.**

### 8.2 Park maszynowy
[VP — strona główna]: cięcie na pile panelowej · **frezowanie CNC** · szlifowanie wielostopniowe · polerowanie automatyczne · **lakierowanie w komorach lakierniczych**.
Argument, który dla nas ma znaczenie: „Dzięki posiadaniu **na miejscu** tych procesów technologicznych, nie jesteśmy zależni od firm zewnętrznych, a tym samym możemy sobie pozwolić na **skrócone terminy** wykonywania powierzonych zleceń." Konkretnego terminu nie podają [VP].

### 8.3 Ceny — **NIE, zero cen** [VP]

### 8.4 Oferta — **26 wzorów frontów + wykończenia**
Wzory [VP — https://lacpol.net/fronty-lakierowane/]:
ALCAMO · CAMARO · LUPO · MYDŁO · POLO · QUATRO K · SOHO · BOLONIA · COMO · MAJA · NEAPOL · POLO B · SARA · TESS · BORA · FINO · MAJA B · PALEO · PRIMA · SAVA · BERU · LONDYN · MODERN · PIKO · QUATRO · SKANIA (**26 wzorów**)
Kategorie asortymentu: **fronty lakierowane · fronty surowe z MDF · witryny · kapliczki · uchwyty frezowane (podchwyt) · listwy · pilastry · cokoły** [VP]
Fronty surowe: „gotowe do własnej obróbki i idealne jako baza pod dalsze lakierowanie" [VP]
**Fornir, akryl, laminat, fenix — nie robią. Tylko lakier na MDF.**

### 8.5 Mechanizmy, okucia — **NIE, to producent frontów i detali lakierowanych** [VP]

### 8.6 Pliki do pobrania — **TAK**
- **Katalog PDF:** http://lacpol.net/download/katalog_LACPOL.pdf [VP]
- **Katalog online (flipbook):** http://online.fliphtml5.com/nzyd/tdjq/ [VP]
- **Warunki gwarancji i informacja techniczna:** https://lacpol.net/download/LACPOL-warunki-gwarancji-informacja-techniczna.pdf [VP]
**Cennika nie ma. CAD/DXF nie ma.**

### 8.7 Zdjęcia — **nie ustalono** (brak regulaminu i strefy partnera) [VP]

### 8.8 Lokalizacja — **KOREKTA LISTY PARTNERÓW**
Lista partnerów podaje „LACPOL, Kraków". **Faktyczny adres: 32-447 Siepraw** (gmina Siepraw, ~25 km na południe od Krakowa) [VP — stopka wszystkich podstron]. Kraków jest tylko w SEO-opisie strony.
tel. **+48 695 023 029** · fax +48 12 391 74 90 · **lacpol@lacpol.net** · siedziba otwarta pon–pt **07:00–15:00** [VP]
Siepraw → granica niemiecka: **~520 km** [EST]. Do Hagi **~1 300 km** [EST]. **Najdalej z całej listy.** Do granicy czeskiej (Cieszyn) ~90 km, ale to nam nic nie daje.

### 8.9 „Lacpol w liczbach" — liczby są na stronie, ale bez wartości
Strona ma sekcję „Lacpol w liczbach" z etykietami: „POWIERZCHNIA HALI PRODUKCYJNEJ", „TYLE LAT NA RYNKU", „TYSIĘCY M² FRONTÓW", „W TYLU PAŃSTWACH DZIAŁAMY". **Same liczby ładują się JavaScriptem (licznik) i jedyna, która się odczytała, to „100"** — nie wiadomo, do której etykiety należy [VP]. To tłumaczy „jedyną liczbą na stronie było 80" z wcześniejszego raportu o KAM — to ten sam typ widgetu. **Nie opieraj się na tych liczbach.**

### 8.10 Minimum, rabaty — **NIE USTALONO** [VP]

---

## 9. TABELA PORÓWNAWCZA

| Nazwa | Miasto | Na wymiar? | Sklep z cenami? | Liczba pozycji | Fronty | Okucia | Funkcje fabryczne | Pliki do pobrania | Zdjęcia dozwolone? |
|---|---|---|---|---|---|---|---|---|---|
| **4stol** | Stargard (73-110) | **(b) mocny** — konfigurator zmienia wysokość, szerokość, głębokość, liczbę półek i szuflad, cena liczona dynamicznie [VP] | **TAK**, PrestaShop, **zł / € / £**, brutto detal | **~125** (61 kuchnia) | brak wzornika online; w bazie marek Aqua Akryl, Aqua Front; fronty 16/18/19 mm+ | **Blum, Hettich, GTV, Rejs, Gamet, Nomet, Sevroll, Marcoplast, Timbex, DESIGN LIGTH (LED)** [VP] — ale wybór w konfiguratorze nieodczytany | AVENTOS HF (Blum), cargo mini/MIDI/MAXI, szuflady 2–4, narożniki 4 typy, klapowe, podnośniki, TipOn, LED, zabudowa AGD | **brak** (ceny tylko w sklepie) | **nie ustalono** — brak zapisu w regulaminie |
| **Stolkar** | Brodnica (87-300) | **(b) bardzo mocny „co do centymetra" + (c) deklaratywnie** („realizacje na zamówienie", „meble projektowe", marka własna) [VP] | **NIE** (portal stolkarb2b.pl zablokowany w tej sesji) | **6 linii**: Trend Line **100+ brył**, Classic **30+**, Exclusive 12 wzorów frontów / ~60 dekorów, Modern, Eco, Cosmo | **5 technologii**: MDF lakier 19/22 mm, MDF folia 19 mm, **akryl FORNER**, laminat 18 mm (19 dekorów), witryny ALU 3 ramki × 3 szkła (w tym ryflowane). Korpus 18 mm, 4 kolory std / **18 na zamówienie**. **21 blatów** 28 i 38 mm | **Blum** (szuflady, podnośniki, zawiasy — Exclusive Line) **+ Peka + Rejs** [VP]. W Trend/Classic tylko „cichy domyk" bez marki | **NAJLEPSZE: Le Mans II ARENA, TANDEM III ARENA, Corner Comfort Maxima PURO, Cargo mini boczne, Cargo maxi, DRP Maxima SILVA, DISPENSA Libell, podnośnik Blum HK-XS z TIP-ON w standardzie, szuflady wewnętrzne, cargo szufladowe, SEGREGO 60/80, BE ECO 3×14,5 L, QUATRO LED 1–4 pkt, taśma LED w profilu ALU, fronty zmywarek, witryny** | **NAJWIĘCEJ: 8 katalogów PDF**, URL-e w pkt 2.7. Dla partnerów: **biblioteka mebli w Pro100** | **TAK, wprost**: „Profesjonalne zdjęcia i filmy", „Katalogi i wzorniki dekorów" w pakiecie wsparcia sprzedaży [VP] |
| **KAM (KAMMONO)** | Milejewo k. Elbląga | **KAMMONO = (a)** stałe wymiary, w paczkach, montaż po stronie klienta. **KAM Premium Plus / Pro-Line = (c)** na wymiar, ale z ich projektantem i ekipą [VP]. Dosztukowanie elementu pod wymiar: „tak, o ile technologia pozwala" | **NIE ma sklepu, ale ma PEŁNY CENNIK PDF** — detaliczny brutto zł, 9 grup cenowych, kwiecień 2026. **Tylko złote** | **ponad 170 modeli szafek** | **ponad 220 wzorów i kolorów**. K2/KAMMONO BLACK (obrzeże ABS **3 mm**, wzór zastrzeżony w UE), KC2, KC4 anti-fingerprint, MDF lakier, MDF folia frezowana, laminat akrylowy SUPERMAT, witryny (bezbarwne, grafit, **ryflowane**). **Korpus 16 mm**, 5 kolorów. Blaty 18 dekorów | **BLUM Tandembox Antaro** (30–65 kg, nowość) [VP]; zawias puszkowy fi 35 z cichym domykiem, regulowany w 3 płaszczyznach (bez marki); podnośniki gazowe; sortowniki **PRAKTIKO** (Rejs) | cargo 15/20/30 cm, segregacja (szafka DCSS60/WE2, sortowniki 12 l / 3×14 l / 2×15 l / PRAKTIKO), **półka ERGO OPTIMA** do narożników, **półka obrotowa DRP90**, przegrody szuflad, BOXSIDE szklany, **LED (4 serie: BELIZE, LENA, ROUND, OL14)**, okapy, zlewozmywaki, wyspy liczone na mb | **7 PDF**, w tym **CENNIK** i katalog techniczny (URL-e w pkt 3.9). Katalog techniczny i VIKAM są bez warstwy tekstowej — do przejrzenia wzrokiem | **TAK, w Strefie kontrahenta, za loginem**, z „warunkami korzystania z materiałów graficznych". Login po podaniu numeru Klienta KAM → **paszej@meblekam.pl** |
| **Dagana** | Nowy Tomyśl (64-300) | **(c), wprost**: „produkujemy zgodnie z Waszymi wymaganiami", „montujemy w każdym zakątku Polski **oraz poza jej granicami**", „możliwość wysłania mebli wraz z instrukcją do samodzielnego montażu" [VP] | **NIE** (jedyna liczba: promocja 10%) | **nie ustalono** — strona nie pokazuje ani jednej bryły | **nie ustalono** — „bogatą kolekcję deseni i faktur można obejrzeć w naszym salonie" | **nie ustalono** — mówią, że śledzą rynek okuć, nie podają marki | **nie ustalono** — „wiele nowoczesnych rozwiązań i sprzętów" | **BRAK** | **nie ustalono** — brak regulaminu i strefy partnera |
| **MAGUBO** | Gubin (66-620), 0 km od granicy | **(c), ale tylko z ICH pomiarem** — mają sekcję „Kein Online-Konfigurator": „Sie konfigurieren nichts selbst" [VP] | **NIE** — tylko „od 4 500 €" (kuchnia) i „od 2 000 €" (szafa), **euro, detal z VAT, z montażem** | n/d (usługa, nie katalog) | **EGGER, ponad 100 dekorów**, feuchtraumgeeignet, kratzfest. Fronty: melamina (najtaniej) / lakier / fornir | **BLUM** (Vollauszüge, Dämpfung, **TIP-ON**) + **HETTICH** (zawiasy, systemy szaf). **„Beschläge von Blum und Hettich sind in jeder Preisklasse dieselben; daran sparen wir nicht"** [VP] | TIP-ON Blum, drzwi przesuwne/uchylne, listwy uchwytowe dębowe, przelotowe wgłębienia, **profile LED w półkach i na drążkach z kontaktronem albo czujnikiem**, wysuwany schowek na buty, ławka z siedziskiem. Montaż z podłączeniem AGD | **BRAK** | **brak strefy partnera, brak oferty B2B** — to firma skierowana do klienta końcowego |
| **Euro-Stol** (fronty) | Poznań (61-324) | **(c) NAJCZYSTSZY**: „Nie posiadamy programu STANDARD. Każdy element realizowany jest w praktycznie dowolnych wymiarach". Max: fornir 2490×1290, lakier 2780×1300 mm [VP] | **NIE ma sklepu, ale ma CENNIK PDF** — **netto zł/m²**, 4 strony, od 01.02.2026. **„Dla stałych klientów udzielamy rabatu"** | ~45 gatunków forniru + fronty lakierowane we wszystkich frezach + listwy, pilastry, wstawki | **lakier MDF** (ICA/RAL/NCS, połysk/półmat/mat/metalik/perła, UltraMAT Anti Finger), **fornir modyfikowany** (~30 gatunków), **fornir naturalny** (~16 gatunków), ryflowany T (nowość), witryny, wstawki szklane | **n/d** (sam front) | **n/d**, ale: frezy pod uchwyt krawędziowy (45°, UKR, KR), frez pod uchwyt wpuszczany, frez pod szybę i uszczelkę, nuta pod uchwyt ZOBAL UKW | **CENNIK PDF** (URL w 6.3) + **FORMULARZE ZAMÓWIENIA XLS** (fornir i lakier, z automatycznym liczeniem m² i zakładką WYCENA) | **nie ustalono** |
| **Stylfront** (fronty) | Gronowo Górne (82-300) | **(c)** — formularz z kolumnami Wysokość/Szerokość/Ilość na 25 pozycji + **system zamówień online dla stałych partnerów** [VP] | **NIE**, zero cen | **~240 pozycji frontów** w 8 kategoriach | **NAJSZERZEJ**: akryl **REHAU** (8 kolekcji) i **NIEMANN** (10 kolekcji) ~53 poz. · lakier ~46 wzorów (ICA, RAL, **Renner**, NCS) · surowe ~35 (CNC 4- i 5-osiowe) · drewniane ~40 (dąb, olcha, brzoza, jesion, czereśnia, sosna) · fornirowane ~25 (California Trading, Veneer Classic, **ALPI**) · **ekologiczne ~15 (100% recykling, włoskie płyty)** · ryflowane ~12 · lamelowe ~11 · oklejane laserowo (PMMA bez spoin) | **n/d** | **n/d** | **Katalog 2025 flipbook (124+ str.) + 3 katalogi PDF + FORMULARZ XLSX + 3 pliki warunków gwarancji** (URL-e w 7.5) | **nie ustalono**, ale strona ma gotowe zdjęcia ~240 frontów |
| **LACPOL** (fronty) | **Siepraw (32-447)**, nie Kraków | **(c)** — „oprócz realizacji zamówień nietypowych"; grubości 3–60 mm [VP]. Formularza zamówienia nie ma publicznie | **NIE**, zero cen | **26 wzorów frontów** + witryny, kapliczki, uchwyty frezowane, listwy, pilastry, cokoły | **tylko lakier na MDF** (także wilgocioodpornym i ognioodpornym), wykończenia: połysk, mat, **brokat**, metalik, **ponad 2 500 odcieni RAL/NCS/iCA**. Plus fronty surowe MDF | **n/d** | **n/d**, ale: uchwyty frezowane (podchwyt), pełna gama wzorów frezowanych | **Katalog PDF + flipbook + warunki gwarancji** (URL-e w 8.6) | **nie ustalono** |

---

## 10. RANKING z uzasadnieniem

### 10.1 NAJTAŃSZA — **4stol**, i to z dużą przewagą

Jedyne porównanie oparte na publicznych cenach, nie na przypuszczeniach. Weźmy tę samą szafkę:

| Pozycja | 4stol (brutto, pełna szafka z frontem) | KAM (brutto, kompletna szafka z frontem, zawiasami, uchwytem, nóżkami) |
|---|---|---|
| Szafka dolna 60 cm z szufladami | 426,56 zł (3 szuflady) | 596–967 zł (DS60/3), 971–1 341 zł (DSS60/3) |
| Szafka pod zlew 60 cm | 244,84–434,42 zł | 282–663 zł (DZ60.1) |
| Szafka dolna, 1 front | 232,32 zł | 288–668 zł (D60.1) |
| Blat | 243,31 zł (prosty, za sztukę) | 268 zł/mb (60 cm, R3) |

**4stol jest tańszy o około 30–60% na pozycję.** Z zastrzeżeniem, którego nie wolno pominąć: **nie wiemy, co 4stol daje w cenie podstawowej**, a KAM pisze to wprost w nagłówku cennika („korpusy z półkami, fronty, zawiasy puszkowe, szuflady, podnośniki gazowe, uchwyty oraz nóżki"). Jeśli u 4stol w cenie podstawowej nie ma uchwytów i nóżek, część tej przewagi zniknie. **Ale nie cała** — różnica jest za duża.

Do tego 4stol ma:
- ceny **od razu w euro** (przełącznik walut), czyli można je wkleić do oferty dla Holendra bez przeliczania
- **formatki na wymiar od 12 zł** i cokoły od 10 zł — czyli dorabianie blend i wypełnień na budowie wychodzi groszowo
- **korpus 18 mm** wobec 16 mm u KAM, czyli taniej i grubiej jednocześnie
- **~50 km od granicy** — najkrótszy dojazd po MAGUBO

Drugie miejsce: **KAM**, bo przy 300 sklepach w Polsce i eksporcie do 28 krajów rabat partnerski ma realne szanse być spory, a cennik jest „sugerowany detaliczny", czyli jawnie do zbijania.

Czego nie wiemy: **cen Stolkara i Dagany w ogóle.** Nie da się ich umieścić w tym rankingu.

### 10.2 NAJSZERSZY WACHLARZ — **KAM na liczbach, Stolkar na możliwościach**

**KAM wygrywa liczbowo:**
- **ponad 170 modeli szafek** (4stol: 61 kuchennych; Stolkar Trend Line: 100+)
- **ponad 220 wzorów i kolorów frontów** (Stolkar Exclusive: ~60 dekorów; Stylfront ~240, ale to tylko fronty, bez korpusów)
- 6 wysokości × 3 głębokości szafek wiszących, 2 głębokości dolnych, szuflady w 3 rodzajach i 3 wysokościach, 18 dekorów blatów
- do tego własne zlewozmywaki, okapy, 4 serie oświetlenia LED, stoły VIKAM — czyli można kupić u nich prawie całą kuchnię jednym zamówieniem

**Ale Stolkar jest szerszy w tym, co da się zrobić:**
- sześć linii od Eco Line (zestaw 1,8 m od ręki) po Exclusive Line (dopasowanie co do centymetra) — czyli obsłużymy i klienta za 3 000 €, i za 12 000 €
- oprócz kuchni: meble łazienkowe, pokojowe, biurowe, hotele, deweloperzy
- **marka własna** — meble mogą wyjść pod naszą nazwą, nie pod obcą
- szerokości brył od 150 do 900 mm (dolne) i 200–750 mm (słupki), wysokości górnych 242–1155 mm
- **płyty kompaktowe** w produkcji — tego nie ma nikt inny z listy
- 21 dekorów blatów w dwóch grubościach

Jeśli pytanie jest „gdzie znajdę najwięcej gotowych pozycji" — KAM. Jeśli „kto zrobi mi najwięcej różnych rzeczy" — Stolkar.

**Osobno, dla frontów: Stylfront, bezkonkurencyjnie.** ~240 pozycji w ośmiu technologiach, w tym fronty ekologiczne ze 100% recyklingu (argument sprzedażowy w Holandii, gdzie to ma znaczenie), akryl Rehau i Niemann, lamele drewniane, fronty oklejane laserowo bez widocznej spoiny.

### 10.3 NAJLEPSZA DO PRODUKCJI NA WYMIAR Z NASZYCH RYSUNKÓW

**Dla FRONTÓW: Euro-Stol, Poznań. Bez dyskusji.**
Powody, wszystkie z ich własnej strony:
1. „**Nie posiadamy programu STANDARD. Każdy element realizowany jest na podstawie zamówienia w praktycznie dowolnych wymiarach.**" Żadna inna firma nie napisała tego tak jasno.
2. **Formularz XLS, który sam liczy powierzchnię i ma zakładkę WYCENA** — wypełniamy, sami sobie wyceniamy, wysyłamy mailem. To jest gotowy proces B2B, a nie obietnica.
3. **Cennik publiczny, netto, z jawnymi dopłatami** — wiemy z góry, ile będzie kosztować każda decyzja (grubość, frez, połysk, express).
4. **Minimum tylko 0,2 m² na kolor** — można zrobić próbne zlecenie na jedną kuchnię bez zobowiązań.
5. Frezy pod uchwyt krawędziowy (45°, UKR, KR) z jawną dopłatą +15/20/25% — a **fronty bezuchwytowe to dokładnie to, co chcemy sprzedawać**.
6. **180 km od Świecka**, przy A2, czyli po drodze z Hagi.
7. Nazwisko, mail i komórka właściciela w cenniku: Karol Chudziak, Karol@euro-stol.eu, 507-193-420.
Minusy, które trzeba zaakceptować: **tylko odbiór własny** (nam nie przeszkadza), **gwarancja 12 miesięcy i reklamacja tylko do 5 dni od odbioru, przed obróbką** (to nam przeszkadza — przy montażu w Hadze trzy tygodnie później jesteśmy formalnie po terminie, **to pierwszy punkt do negocjacji**), **korekta po 1–2 dniach = nowe zamówienie**.

**Drugie miejsce na fronty: Stylfront** — bo ma system zamówień online i formularz XLSX, a wachlarz jest trzykrotnie szerszy. Przegrywa na dwóch rzeczach: **brak jakiegokolwiek cennika** (czyli nie wiemy, czy ich akryl Rehau nas nie zabije cenowo) i **480 km do granicy**.

**Dla KORPUSÓW I CAŁYCH ZABUDÓW: 4stol, Stargard.**
Nie jest to pełny model (c), ale jest najbliżej tego, co nam potrzebne, przy najniższym ryzyku:
1. Konfigurator zmienia **wysokość, szerokość, głębokość, liczbę półek i szuflad** z ceną liczoną na bieżąco — czyli praktycznie dowolny wymiar z katalogu brył.
2. **Mają opublikowaną instrukcję, jak liczą wymiary** (nóżki, grubość frontu, HDF 20 mm, cofnięcie półki, zapas 3 mm na TipOn). To znaczy, że są przyzwyczajeni do klientów podających wymiary, a nie tylko do wybierania z półki.
3. **Formatki na wymiar w sprzedaży** — dorabianie blend i dopasowań do krzywych holenderskich ścian za grosze.
4. **Ceny publiczne w euro** — można wyceniać zlecenie od razu, bez czekania na mail.
5. **Nie robią pomiaru ani montażu** — nie są naszym konkurentem, co przy MAGUBO i Daganie nie jest oczywiste.
6. **Najbliżej granicy** z fabryk kuchennych (~50 km od Kołbaskowa).
7. Marki okuć w bazie: Blum, Hettich, GTV, Rejs — czyli lepsze okucia da się dobrać.

**Trzecie miejsce, ale z największym potencjałem: Stolkar.**
Ma najlepsze mechanizmy (Le Mans II, Corner Comfort, cargo Maxima, Blum HK-XS z TIP-ON w standardzie, SEGREGO, LED QUATRO), najlepsze wsparcie partnera (zdjęcia, wzorniki, Pro100, opiekun handlowy), markę własną, FSC, eksport do pięciu krajów Europy i katalog techniczny z pełnym typoszeregiem brył do pobrania. **Jeśli ich ceny okażą się rozsądne, to jest docelowy dostawca.** Ale: zero cen publicznych, 450 km do granicy i portal B2B, do którego nie ma wejścia bez konta.

**Dagana — potencjalnie najlepsza na wymiar, ale nie da się tego ocenić.** Jedna strona, jedno zdanie, zero danych. Jest jedyną firmą, która wprost pisze, że produkuje według wymagań klienta i wysyła meble z instrukcją montażu, a leży 90 km od Świecka przy A2. Jeśli odpiszą sensownie, mogą wyprzedzić wszystkich. Dopóki nie odpiszą — to loteria.

**MAGUBO wypada z rankingu dostawców.** Nie dlatego, że są źli — dlatego że mają sekcję „Kein Online-Konfigurator" i proces zbudowany na tym, że mierzą sami. Ich model wymaga, żebyśmy oddali im pomiar, a wtedy nie jesteśmy firmą montażową, tylko ich przedstawicielem w Holandii. To może być dobry biznes, ale to inna rozmowa i mail A1 słusznie jest napisany inaczej.

---

## 11. CZEGO NIE DAŁO SIĘ USTALIĆ BEZ KONTAKTU MAILOWEGO

Piszę to wprost, żeby nikt nie uznał tych punktów za ustalone.

**Dotyczy wszystkich firm:**
1. **Cennik hurtowy i wysokość rabatu dealerskiego.** Żadna firma nie publikuje. 4stol ma stronę `/pl/rabaty` za loginem, Euro-Stol pisze „udzielamy rabatu" bez liczby, KAM pisze „atrakcyjne warunki współpracy" bez liczby, Stolkar „przejrzyste warunki współpracy" bez liczby. To nadal **główna luka całego projektu.**
2. **Minimum zamówienia.** Podaje je tylko Euro-Stol (0,2 m² na kolor). Reszta: nie ustalono.
3. **Terminy płatności, zaliczka, limit kupiecki.** Nikt nie podaje. Jedyna liczba w całym badaniu to MAGUBO: 30% zaliczki — ale to warunek dla klienta końcowego, nie dla partnera.
4. **Faktura ze stawką 0% dla nabywcy z VAT-UE.** Nikt nie wspomina. Pytanie nr 10 z gotowego maila zostaje aktualne dla wszystkich.
5. **Czy przyjmą plik CSV / Excel / DXF z listą wymiarów.** Potwierdzone tylko u Euro-Stol (XLS) i Stylfront (XLSX, PDF 25 pozycji). U 4stol konfigurator jest webowy, pozycja po pozycji — czy przyjmą plik, nie wiadomo. U Stolkara, KAM, Dagany i Lacpolu: nie ustalono.
6. **Formalne prawo do używania zdjęć.** Stolkar obiecuje zdjęcia partnerom, KAM ma je w strefie kontrahenta z „warunkami korzystania z materiałów graficznych" — ale **tych warunków nie da się przeczytać bez konta.** U pozostałych pięciu firm: zero informacji. **Dopóki nie mamy tego na piśmie, nie wolno wziąć zdjęcia ze strony fabryki i wstawić na naszą stronę.**
7. **Jakie dokładnie okucie jest w cenie podstawowej i ile kosztuje zamiana na Blum.** To jest nasze najważniejsze pytanie handlowe i **nie odpowiada na nie ani jedna strona ani ani jeden cennik.** Poszlaki: u 4stol AVENTOS HF jest o 178 zł droższy od zwykłej klapowej; u KAM cennik ma 9 grup cenowych, ale nie mówi, która zawiera Blum; u Stolkara Blum jest w Exclusive Line, a w Trend/Classic tylko „cichy domyk" bez marki; u MAGUBO Blum i Hettich są w każdej klasie w standardzie.

**Dotyczy konkretnych firm:**
8. **Stolkar: portal stolkarb2b.pl jest zablokowany w ustawieniach sieci tej sesji.** Jeśli chcesz, żebym go sprawdził, trzeba dopuścić ten host. Najpewniej i tak wymaga loginu. To samo dotyczy magubo.com (działa tylko magubo.de).
9. **4stol: opcje konfiguratora na kartach produktów nie dały się odczytać** (ładują się JavaScriptem). Żeby zobaczyć, jakie są okucia, fronty i dopłaty, **trzeba wejść przeglądarką na kartę produktu i otworzyć konfigurator ręcznie.** To jest zadanie na 15 minut dla człowieka i warto je zrobić przed wysłaniem maila.
10. **KAM: cennik szafek wiszących i słupków ma układ tabel, którego nie dało się bezpiecznie sparsować.** Mam cały PDF, ale ceny szafki górnej 60 cm z dwoma frontami i słupka pod piekarnik podam dopiero po ręcznym przejrzeniu stron 679–1660 cennika. **Nie wyciągam ich na zgadywanie.**
11. **KAM: katalog techniczny KAMMONO i katalog VIKAM są bez warstwy tekstowej** (skany/grafiki). Rysunki brył i wymiary są w nich na pewno, ale trzeba je przejrzeć wzrokowo.
12. **Dagana: nie ustalono NICZEGO poza modelem produkcji i adresem.** Brak cen, brak liczby pozycji, brak marek frontów, brak marek okuć, brak mechanizmów, brak plików. Ta firma istnieje w internecie na trzech podstronach.
13. **Euro-Stol: formularzy XLS nie udało się pobrać** — linki są w rozwijanych blokach, których nie dało się odczytać z HTML. Trzeba wejść na https://www.euro-stol.eu/wspolpraca przeglądarką i kliknąć „Fronty fornirowane – Formularz Zamówienia (XLS)". **To jest najbardziej wartościowy plik w całym badaniu i warto go mieć.**
14. **Euro-Stol: podstrona „Fronty lakierowane" jest oznaczona jako „strona w budowie"** — wzornika lakierów online nie ma. Trzeba poprosić o próbnik.
15. **Lacpol: liczby w sekcji „Lacpol w liczbach" ładują się JavaScriptem i nie dały się odczytać.** Nie wiadomo, ile mają lat na rynku, jaką halę i w ilu państwach działają. **Jedyna odczytana wartość „100" nie wiadomo, do której etykiety należy — nie używaj jej.**
16. **Odległości do granicy i do Hagi to moje szacunki [EST]**, policzone z geografii, nie z nawigacji. Przed planowaniem trasy busa trzeba je sprawdzić w mapach.
17. **Kurs € przyjęty u 4stol (4,245 zł/€) wynika z ich własnego przeliczenia w sklepie**, nie z kursu NBP. Do oferty trzeba brać kurs z dnia.

---

## 12. Co od razu zmienić w dotychczasowych raportach

| Gdzie | Co było | Co jest naprawdę |
|---|---|---|
| R7, pkt 2 | „4stol ma przełącznik na wersję angielską, ale **ceny zostają w złotych** — nie ma u nich cennika w euro" | **Nieprawda.** Przełącznik WALUTY działa osobno od języka. Są złote, euro i funty. 117,38 zł = 27,65 € [VP] |
| R7, tabela „Co kto publikuje" | „Euro-Stol: do sprawdzenia, mają PDF-y, jeszcze nie pobrane" | **Cennik pobrany i przeczytany.** Pełne ceny netto zł/m² w pkt 6.4 |
| R7, tabela | „Meble KAM: Nie publikują cen" | **Nieprawda. KAM ma publiczny cennik detaliczny brutto PDF**, 2 841 wierszy, wersja V4/2026 z 13 kwietnia 2026 |
| R7, pkt 4 „Czego nie wiem" | „Nie wiem, jakie okucia są w cenie [4stol]" | Nadal nie wiem, **ale wiem, jakie marki mają w ofercie**: Blum, Hettich, GTV, Rejs, Gamet, Nomet, Sevroll, Marcoplast, Timbex, DESIGN LIGTH |
| Lista partnerów, B1 Euro-Stol | „+48 61 871 99 04 · +48 501 752 054", brak maila. „Euro-Stol telefonicznie, bo nie podają maila" | **Mail jest: Karol@euro-stol.eu.** Właściciel: Karol Chudziak, komórka 507-193-420, adres ul. Dobrepole 9, 61-324 Poznań |
| Lista partnerów, B3 LACPOL | „LACPOL, Kraków" | **32-447 Siepraw.** Kraków jest tylko w SEO. tel. +48 695 023 029 |
| Lista partnerów, B2 Stylfront | „Gronowo Górne k. Elbląga" | **ul. Brylantowa 8, 82-300 Gronowo Górne.** Dodatkowe komórki: 502 502 714, 502 449 591, 502 757 975 |
| Lista partnerów, A3 Dagana | „ul. Ogrodowa 28, Nowy Tomyśl" | **64-300 Nowy Tomyśl.** Dodatkowe telefony: 606 917 086, (61) 44 28 584 |
| Lista partnerów, A5 KAM | „Elbląg, centrala +48 55 239 61 81, formularz" | Zakład w **Milejewie, ul. Elbląska 63**. **Kontakt do materiałów graficznych i konta kontrahenta: paszej@meblekam.pl** |
| Lista partnerów, A1 MAGUBO | „66-620 Gubin, 2 km od granicy" | **Kresowa 286, 66-620 Gubin.** Przejście Gubin/Guben jest w mieście |
| Mail A2–A5, pytanie 12 | „Czy macie katalog, cennik i wzorniki kolorów do pobrania" | **Stolkar i KAM już mają — pobrane. Nie pytaj o to, co już masz.** Zamiast tego pytaj o cennik HURTOWY i o katalog akcesoriów dodatkowych Stolkara, którego nie ma publicznie |

---

*Badanie: 29 listopada 2026. Strony otwierane bezpośrednio (curl + parsowanie HTML, pdftotext na PDF-ach). Wszystkie pobrane PDF-y są w katalogu tymczasowym sesji i nie zostały zapisane w repozytorium — URL-e do nich są w punktach 2.7, 3.9, 6.3, 7.5, 8.6 i można je pobrać ponownie. Hosty stolkarb2b.pl i magubo.com nie są dopuszczone w ustawieniach sieci tej sesji.*
