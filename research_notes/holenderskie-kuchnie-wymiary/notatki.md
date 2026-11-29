# Holenderskie kuchnie — wymiary, układy, typy budynków

Badanie na potrzeby: polska firma montująca kuchnie i szafy na wymiar w Hadze.
Data badania: 2026-11-29.

## ⚠️ WAŻNE OGRANICZENIE METODOLOGICZNE — przeczytaj przed użyciem liczb

**W tym badaniu NIE MA ANI JEDNEGO faktu [VP].** Sesja, w której pracowałem, ma
ograniczony dostęp do sieci (whitelist hostów). Próby bezpośredniego otwarcia stron
zakończyły się błędem DNS dla: `www.keukenconcurrent.nl`, `www.clo.nl`,
`longreads.cbs.nl`. Poprosiłem o dodanie do whitelisty hostów `cbs.nl`, `clo.nl`,
`rijksoverheid.nl` oraz holenderskich serwisów kuchennych — **prośba została odrzucona
przez użytkownika**, więc nie ponawiałem.

Skutek: **wszystkie fakty poniżej są oznaczone [SE]** — pochodzą z treści wyników
wyszukiwarki (fragmenty i cytaty ze stron), a nie z osobiście przeczytanych stron.
Cytaty są dosłowne z wyników wyszukiwania, ale **nie zweryfikowałem ich u źródła**.

**Rekomendacja:** przed podjęciem decyzji produkcyjnych (zwłaszcza pkt 4 — wysokość
blatu i cokołu) ktoś musi otworzyć wskazane URL-e i potwierdzić liczby. Lista URL-i
do weryfikacji jest w sekcji „CO WYMAGA WERYFIKACJI".

Legenda: [VP] = przeczytałem stronę bezpośrednio (BRAK w tym dokumencie) ·
[SE] = z wyniku wyszukiwania · [EST] = moje oszacowanie

---

## 1. Typy budynków mieszkalnych w NL i ich udział

### Podział podstawowy: jedno- vs wielorodzinne

- [SE] Na 1 stycznia 2025 w NL było **blisko 8,3 mln mieszkań**; **63% to
  eengezinswoningen** (jednorodzinne), **37% meergezinswoningen** (wielorodzinne,
  w tym appartementen i galerijwoningen).
  — https://www.clo.nl/indicatoren/nl216606-woningvoorraad-naar-bouwjaar-en-woningtype-2025
  oraz https://longreads.cbs.nl/nederland-in-cijfers-2025/hoeveel-woningen-zijn-er-in-nederland/
- [SE] Liczba bezwzględna eengezinswoningen w tabeli CBS 82550NED: **5 211 312**
  (stan początkowy 2025).
  — https://www.cbs.nl/nl-nl/cijfers/detail/82550NED
- [SE] Źródło wtórne podaje: total **8 274 478**, z czego **3 063 166 meergezinswoningen**
  i **5 211 312 eengezinswoningen**. Liczba meergezinswoningen pochodzi TYLKO z tego
  źródła wtórnego — wymaga sprawdzenia w StatLine.
  — https://www.exclusievedakterrassen.nl/inspiratie/woningverdeling-in-nederland:-appartement-of-eengezinswoning
- [SE] Definicja CBS: meergezinswoning = mieszkanie, które razem z innymi lokalami
  mieszkalnymi lub użytkowymi tworzy jeden budynek. **Rijtjeshuis liczy się jako
  eengezinswoning.**
  — https://www.cbs.nl/nl-nl/cijfers/detail/82550NED

### Podział szczegółowy po typie

- [SE] CBS, stan 1 stycznia 2021 (na ~8 mln mieszkań):
  - **rijtjeshuis (szeregowiec, łącznie tussen- i hoekwoning): 42%**
  - **vrijstaand (wolnostojący): 13%**
  - **twee-onder-een-kap (bliźniak): 9%** (tabela ~8,8%)
  - **meergezinswoningen (w tym apartamenty): 36%**
  — https://www.cbs.nl/nl-nl/nieuws/2022/31/42-procent-van-alle-woningen-is-een-rijtjeshuis
- [SE] CBS Woonbase, stan 1 stycznia 2020 — **podział wewnątrz ~5 mln
  eengezinswoningen** (UWAGA: to procent jednorodzinnych, NIE całego zasobu):
  - **tussenwoning (szeregowiec środkowy): 46%**
  - **hoekwoning (szeregowiec skrajny): 20%**
  - **vrijstaand: 20%**
  - **twee-onder-één-kap: 14%**
  — https://www.cbs.nl/-/media/innovatie/woonbase_samenvattingtyperingeengezinswoningen.pdf
- [SE] Udział apartamentów rośnie: **z 34% w 2012 do 37% w 2025**.
  — https://overijsselsewoonaanpak.nl/nieuws/appartementen-winnen-aan-populariteit-onder-woningzoekenden

**[EST] Przeliczenie na cały zasób** (46% i 20% z 63% jednorodzinnych): tussenwoning
≈ 29% całego zasobu, hoekwoning ≈ 13%. To moje mnożenie udziałów z dwóch różnych lat
(2020 i 2025) — traktować jako rząd wielkości, nie jako dane.

**NIE USTALONO:** osobnych udziałów dla `portiekwoning` i `galerijflat`. CBS nie wydziela
ich w znalezionych tabelach — są wliczone w `meergezinswoningen`. To istotna luka,
bo te dwa typy mają prawdopodobnie najbardziej powtarzalne kuchnie w NL.

### Własność: koop / sociale huur / particuliere huur — KLUCZOWE DLA MODELU SPRZEDAŻY

- [SE] CBS, 1 stycznia 2025, cała NL: **koopwoningen 57,5%**, **huurwoningen 42,4%**.
  Udział własnościowych wzrósł z 56,6% w 2012 do 57,5% w 2025.
  — https://www.cbs.nl/nl-nl/cijfers/detail/82900NED
- [SE] Struktura zasobu najmu (udział w najmie, nie w całości):
  - **woningcorporaties: 2 332 255 (66,4%)**
  - particuliere verhuurders / osoby fizyczne: 529 095 (15,1%)
  - BV / NV: 418 855 (11,9%)
  - pozostałe osoby prawne: 234 550 (6,7%)
  Źródło wtórne powołujące się na CBS — nie jest to sama tabela CBS.
  — https://www.cbs.nl/nl-nl/cijfers/detail/82900NED
- [SE] Przeliczone na cały zasób: **~28% sociale huur, ~14% particuliere huur**.
  — jak wyżej
- [SE] Definicja CBS: sociale huurwoning = najem poniżej `liberalisatiegrens`.
  — https://www.cbs.nl/nl-nl/cijfers/detail/82900NED

**WNIOSEK RYNKOWY:** rynek adresowalny bezpośrednio do konsumenta to ~57,5% (koop)
+ część particuliere huur = **ok. 60–70% zasobu**. W ~28% zasobu (sociale huur) kuchnię
wymienia korporacja w ramach `planmatig onderhoud` — to rynek B2B/przetargowy, inny
kanał sprzedaży, inne wymiary (patrz pkt 6).

### Haga (rynek lokalny firmy)

- [SE] Haga: **82 130 sociale huurwoningen, „net iets meer dan 30 procent"** zasobu.
  — https://www.denhaagfm.nl/dhfm/4927983/den-haag-bouwde-slechts-1760-sociale-huurwoningen-in-kleine-vijf-jaar-tijd
- [SE] Gmina Haga (pismo 2020): zasób korporacji **ok. 83 000 mieszkań, „ruim 31%"**
  wszystkich mieszkań w Hadze. Polityka miasta od 2020: minimum 30% sociale huur.
  — https://denhaag.raadsinformatie.nl/document/8974578/2/RIS305713+Programmabrief+betaalbare+woningbouw+Haags+samen+wonen
- [SE] Inne źródło podaje niżej: **ok. 76 000** sociale huurwoningen w 8 dzielnicach.
  — https://www.socialewoningruil.nl/woningruil-den-haag/
- [SE] Największe korporacje w Hadze: **Staedion (ruim 44 000 mieszkań)**,
  **Haag Wonen (ok. 22 200)**, **Hof Wonen (ok. 21 000)**.
  — https://www.socialewoningruil.nl/woningruil-haag-wonen/
- [SE] Plan 2026–2030 dla korporacji: 4 800 sociale huurwoningen, 1 200 mieszkań
  studenckich, 700 middenhuur.
  — https://www.denhaagcentraal.nl/centraal-station/woningbouw-in-den-haag/

**NIE USTALONO:** udziału apartamentów w samej Hadze. Haga jest miastem o wysokiej
zabudowie wielorodzinnej, więc udział 37% (średnia krajowa) jest tam prawdopodobnie
znacznie wyższy — ale nie znalazłem liczby. To warto domknąć, bo to nasz rynek.

---

## 2. Typowa powierzchnia kuchni i długość ściany kuchennej

**To najsłabiej udokumentowana część badania.** Nie istnieje (albo nie znalazłem)
oficjalnej statystyki CBS powierzchni kuchni per typ budynku. Wszystkie liczby poniżej
pochodzą z blogów i sklepów kuchennych.

### Powierzchnia w m²

- [SE] Przeciętna kuchnia: **ok. 10–15 m²**, częsta miara orientacyjna **ok. 2,5 × 4 m**;
  źródło wprost mówi, że „nie istnieje stały standardowy wymiar".
  — https://www.keukenconcurrent.nl/keukenblog/gemiddelde-afmetingen-keuken/
- [SE] Podział per typ (jedno źródło, komercyjne):
  - **małe kuchnie 6–9 m² — „często w apartamentach"**
  - **przeciętne 10–15 m² — „najczęściej w rijwoningen"** (szeregowcach)
  - **kuchnia w apartamencie ≈ 8 m²**
  — https://servimach.com/msb9299838q9w/Gemiddelde-grootte-keuken.html
- [SE] Dla kontekstu — powierzchnia całych mieszkań: apartamenty **50–85 m²**
  (inne źródło: średnio ~80 m²); rijtjeshuizen **90–140 m²** (średnio ~115 m²);
  średnia wszystkich mieszkań NL **ok. 119 m²**.
  — https://www.duurzaamstroom.nl/gemiddelde-woonoppervlakte-en-indeling-van-nederlandse-huizen/
  — https://gelderschewoningbouw.nl/blog/hoe-groot-is-een-gemiddeld-huis/

### Długość ściany / bloku kuchennego — NAJWAŻNIEJSZE DLA PRODUKCJI

- [SE] **240 cm = najczęściej podawana dolna granica funkcjonalnej kuchni prostej.**
  Cytat: „Een rechte keuken past al vanaf ongeveer 240 cm. Met die lengte heb je net
  genoeg ruimte voor een kookplaat, een spoelbak en een stukje werkblad ertussen."
  Oraz: „Onder de 240 cm wordt het krap voor een volwaardige keuken, maar onmogelijk
  is het niet."
  — https://www.kitchen4all.nl/keukens/rechte-keukens/klein/
- [SE] Inne źródło jest surowsze: **„Minimale maatvoering om een rechte keuken te
  kunnen plaatsen met alle benodigde keukenapparatuur er in is 2.70 meter."**
  — https://www.izaa.nl/keukenvormen-en-keukenmaten/
- [SE] Kolejne źródło: **minimum ok. 300 cm** dla kompletnej kuchni z całym
  podstawowym AGD; „vanaf 300 cm spreken we van een rechte keuken van 3 meter, met
  ruimte voor een extra kast, een vaatwasser of een langer aanrecht."
  — https://www.izaa.nl/kleine-keuken/
- [SE] **Kitchenette od 120 cm** — źródło wprost mówi, że to nie jest funkcjonalne:
  „Kitchenettes tellen wij niet mee, die beginnen al bij 1,20 meter – maar zijn
  daarmee niet functioneel."
  — https://www.izaa.nl/keukenvormen-en-keukenmaten/
- [SE] Kuchnia prosta „zwykle minimum 4 metry" (inne, wyższe stanowisko).
  — https://dievorm.nl/tag/l-vormig/
- [SE] Minimum ciągłego blatu roboczego: **min. 90 cm, najlepiej 120 cm**.
  — https://keukenwerkbladen-kopen.nl/hoeveel-werkblad-keuken/
- [SE] **W najmie socjalnym standardem jest blok 180 cm** — patrz pkt 6. To osobny,
  znacznie krótszy segment niż rynek komercyjny.

**[EST] Synteza dla produkcji** (moja interpretacja rozrzutu 180 / 240 / 270 / 300 / 400):
rozkład długości ściany kuchennej w NL jest prawdopodobnie dwumodalny —
osobny pik ~180–240 cm (apartamenty, portiekwoningen, najem socjalny) i osobny
~300–400 cm (szeregowce własnościowe, kuchnie otwarte). To oszacowanie, nie dane.

**NIE USTALONO:** rzeczywistego rozkładu statystycznego długości ścian kuchennych
w NL. Żadne znalezione źródło nie podaje danych pomiarowych — tylko zalecenia
projektowe sprzedawców kuchni. **Jeśli ta liczba ma sterować produkcją, trzeba ją
zdobyć inaczej** (patrz rekomendacje na końcu).

---

## 3. Najczęstszy UKŁAD kuchni w NL

- [SE] **Nie znaleziono żadnego wiarygodnego ogólnokrajowego procentu** dla układów
  kuchennych. Wszystkie znalezione źródła to dostawcy kuchni; zgodnie nazywają
  **L-keuken (hoekkeuken) najpopularniejszym układem, ale bez liczb.**
- [SE] Producent: hoekkeuken / L-keuken to układ, który holenderskie gospodarstwa
  domowe wybierają najczęściej.
  — https://www.eigenhuiskeukens.nl/blog/alles-wat-je-moet-weten-over-de-meest-gekozen-keukenopstelling/
- [SE] L-keuken = najczęściej występujący układ; **rechte keuken też występuje
  często, szczególnie w mniejszych kuchniach**.
  — https://dievorm.nl/tag/l-vormig/
- [SE] **Keukenbranche Marktmonitor 2025 — ale to WOLUMEN WYSZUKIWAŃ, nie stan
  w mieszkaniach:** wyspa ~70% wolumenu wyszukiwań, L-keuken 13,3%,
  hoekkeuken 5,9%. **Nie używać tego jako udziału w zasobie mieszkaniowym** —
  mierzy aspiracje/zainteresowanie, nie rzeczywistość.
  — https://www.marktdata.nl/nieuws/Het-eiland-nog-steeds-de-populairste-keukenopstelling

### Open vs gesloten keuken

- [SE] Brak wiarygodnego procentu. Źródła są sprzeczne:
  - **Linia „open dominuje":** „Twintig jaar geleden had de meerderheid van de
    Nederlandse woningen een gesloten keuken (...) Sinds de jaren 2000 is de open
    keuken dominant geworden." Open keuken jest dominującym układem w nowym
    budownictwie i w remontowanych domach z lat 60.–80.
    — https://boumandesign.nl/wat-maakt-een-open-keuken-zo-populair-in-moderne-huizen/
    — https://woondecoratie.nl/blog/specifieke-kamers-en-situaties/open-keuken-vs-gesloten-keuken/
  - **Linia „powrót zamkniętej" (2025–2026):** rośnie wybór kuchni półotwartych
    i zamkniętych, z elastycznymi elementami oddzielającymi; pandemia jako
    akcelerator. Bez liczb; częściowo marketingowe framowanie.
    — https://www.maartenshens.nl/de-gesloten-keuken-maakt-een-comeback-het-tijdperk-van-open-keukens-loopt-af/
- [SE] Pośrednik z regionu Westland/Haga/Delft: domy z kuchnią otwartą sprzedają się
  średnio szybciej niż porównywalne z zamkniętą. To jedno doświadczenie regionalne,
  nie badanie.
  — https://www.olsthoornmakelaars.nl/kennisbank/open-of-gesloten-keuken-wat-werkt-beter-in-westland/

**NIE USTALONO:** udziału układów (rechte / L / U / parallel / wyspa) w podziale na
typ budynku. To była jedna z głównych rzeczy do ustalenia i **nie udało się** —
nie ma publicznych danych, są tylko opinie sprzedawców.

---

## 4. Standardowe wymiary holenderskiej zabudowy kuchennej

### Wysokość blatu roboczego — SPRAWDZONE, POTWIERDZA HIPOTEZĘ

**Tak, w NL blat jest wyżej niż typowe polskie 86 cm.** Źródła są zgodne co do
zakresu, różnią się co do punktowej wartości:

- [SE] Zakres ogólny podawany przez wiele źródeł: **90–95 cm**. Standardowy blat
  ma 60 cm głębokości i zwykle 90–95 cm wysokości.
  — https://www.bobex.nl/nl-nl/keuken/indeling/plaatsen/afmetingen/
- [SE] **„De standaardhoogte van een keukenblad in Nederland is 92 cm."**
  — https://www.kitchen4all.nl/tips-trends/hoogte-keukenblad/
- [SE] **„Standaard heeft een werkblad een hoogte van 91 cm."**
  — https://bakker-postma.nl/inspiratie/wat-zijn-de-standaard-afmetingen-van-een-keuken/
- [SE] Dokumenty korporacji mieszkaniowych również podają **ok. 92 cm**.
  — https://www.woonveste.nl/ik-huur/woning-aanpassen/zelf-klussen/kluswijzers/kluswijzer-keuken/
  — https://www.woonopmaat.nl/kluswijzer-6-keuken
- [SE] Odstające źródło: „Standaard onderkasthoogte, inclusief werkblad: 85 cm" —
  odbiega od reszty, prawdopodobnie błąd lub własny system producenta.
  — https://www.invormboekel.nl/blog/standaardmaten-van-keukenkastjes-wat-past-echt/
- [SE] Reguła ergonomiczna: między dłońmi a blatem 10–15 cm przy zgiętych rękach.
  — https://www.kitchen4all.nl/tips-trends/hoogte-keukenblad/

### Jak się składa 90–92 cm (KLUCZOWE DLA COKOŁU)

- [SE] **Korpus 72 cm + blat 4 cm + cokół ok. 15 cm ≈ 90 cm.** Cytat wprost:
  „de hoogte van onderkastjes doorgaans 72 centimeter is, zodat er met een werkblad
  van 4 centimeter en een eventuele plint van ongeveer 15 centimeter een totale
  hoogte van ongeveer 90 centimeter ontstaat."
  — https://www.bemmelenkroon.nl/keukens/keukenkasten/afmetingen-keukenkastjes/
- [SE] Alternatywny system: **korpus 78–80 cm** bez blatu.
  — https://www.bobex.nl/nl-nl/keuken/indeling/plaatsen/afmetingen/
- [SE] Inny producent: korpus dolny **78 cm**, głębokość **56 cm**.
  — https://www.thuiskeukens.nl/kenniscentrum/afmetingen-keukenkasten/
- [SE] Wysokość cokołu (plint): **ok. 10–20 cm**, typowo **ok. 15 cm**.
  — https://www.annotatie.nl/keukenjargon-uitgelegd-van-plint-tot-bovenkast-en-wat-al-die-maten-betekenen/
  — https://www.kitchen4all.nl/tips-trends/wat-zijn-de-gemiddelde-afmetingen-van-een-keuken/

**WNIOSEK PRODUKCYJNY:** istnieją w NL co najmniej dwa systemy złożenia tej samej
wysokości ~90 cm: **(A) korpus 72 + cokół 15** i **(B) korpus 78–80 + cokół 6–10**.
Jeśli polska fabryka robi korpus 72 cm (typowe PL), to **trzeba zamawiać wyższe
nogi/cokoły: ~15 cm zamiast polskich ~10 cm**, żeby wyjść na 90–92 cm.
To jest ta różnica, o którą pytało zlecenie — **i ona się potwierdza.**

### Szerokości korpusów (moduły)

- [SE] Stosowane szerokości: **30, 40, 45, 50, 60, 80, 90, 100, 120 cm**.
  Czyli moduły **zgodne z polskimi** — 60/80/100 występują normalnie.
  — https://www.bobex.nl/nl-nl/keuken/indeling/plaatsen/afmetingen/
- [SE] Korporacje/dostawcy dla najmu: „Keukenblokken zijn opgebouwd uit modules van
  60 cm breed, zodat de totale lengte eenvoudig te berekenen is."
  — https://uwkeukenkast.nl/2026/06/30/technische-tekening-keuken-maatvoering-en-afmetingen-van-onze-keukenblokken/

### Głębokości

- [SE] **Szafki dolne / blat: 60 cm** głębokości (jeden producent: korpus 56 cm).
  — https://www.bobex.nl/nl-nl/keuken/indeling/plaatsen/afmetingen/
  — https://www.thuiskeukens.nl/kenniscentrum/afmetingen-keukenkasten/
- [SE] **Szafki górne: 32–35 cm.** Mniejsza głębokość, żeby nie uderzać głową przy
  pracy na blacie. Jeden producent stosuje na stałe 35 cm.
  — https://www.kitchen4all.nl/tips-trends/wat-zijn-de-gemiddelde-afmetingen-van-een-keuken/
  — https://www.grando.nl/blog/wat-is-de-normale-diepte-van-een-keuken
  — https://www.thuiskeukens.nl/kenniscentrum/afmetingen-keukenkasten/

### Wysokości szafek górnych

- [SE] **58, 72 lub 90 cm** — zależnie od potrzeby.
  — https://www.kitchen4all.nl/tips-trends/wat-zijn-de-gemiddelde-afmetingen-van-een-keuken/
- [SE] Inne źródło: **40, 60 lub 70 cm**.
  — https://www.o-z.nl/wonen/welke-hoogte-bovenkasten-keuken/

### Przestrzeń blat → szafka górna

- [SE] Najczęściej **50–60 cm**; **najbardziej typowa wartość: 55 cm**.
  — https://keukenwerkbladen-kopen.nl/keuken-afstand-werkblad-bovenkast/
- [SE] Inne źródło: min. 55 cm wolnego, komfortowo 60–65 cm.
  — https://www.o-z.nl/wonen/hoe-hoog-zijn-bovenkastjes-keuken/
- [SE] Przy blacie 90 cm szafki górne wiszą zwykle **150–155 cm od podłogi**.
  — https://keukenwerkbladen-kopen.nl/keuken-afstand-werkblad-bovenkast/
- [SE] Spójna wskazówka z dokumentów korporacji: **glazura nad blatem, płytą i
  lodówką musi sięgać do 1,50 m od podłogi** — co potwierdza linię 150 cm jako
  faktyczny punkt zawieszenia szafek górnych w zasobie najmu.
  — https://www.woonopmaat.nl/kluswijzer-6-keuken

---

## 5. Standardy AGD w NL

### Zmywarka

- [SE] **Standardowa nisza: 60 cm szerokości**; istnieją też węższe **45 cm**.
  — https://www.mediamarkt.nl/nl/content/keuken/nismaten-inbouwapparaten
- [SE] Wysokość mniej jednolita: jedno źródło podaje standard 60 cm szer. ×
  **81,5–87,5 cm wys.**; inne **80–85 cm**; modele XXL **86,5–92,5 cm**.
  — https://www.mediamarkt.nl/nl/content/keuken/vaatwassers/nismaat-inbouwvaatwasser-meten
  — https://adoswitgoed.nl/pages/inbouw-vaatwassers-inbouwmaten-nismaten

**UWAGA PRODUKCYJNA:** nisza zmywarki do 87,5 cm (a XXL do 92,5 cm) przy blacie
92 cm jest spójna — ale przy polskim układzie 86 cm **może nie wejść**. To drugi
powód, dla którego wysokość 90–92 cm jest dla nas wiążąca, nie opcjonalna.

### Piekarnik

- [SE] **Szerokość standardowa 60 cm.** Wysokości: **45 lub 60 cm**
  („Inbouwovens zijn er over het algemeen in 2 hoogtes: 45 en 60 centimeter").
  Wysokość 45 cm wiąże się z piekarnikami kombi.
  — https://www.mediamarkt.nl/nl/content/keuken/nismaten-inbouwapparaten
- [SE] Źródła ostrzegają, żeby nie zakładać, że piekarnik ma dokładnie standardową
  wysokość — mierzyć niszę.
  — https://www.bylder.com/kennisbank/keukenapparatuur-inbouwmaten/

**WNIOSEK:** nisze AGD w NL są **takie same jak w PL (60 cm)**. To dobra wiadomość —
nie trzeba przeprojektowywać modułów AGD, tylko wysokość całości.

**NIE USTALONO:** czy Holendrzy częściej montują piekarnik w słupku czy pod blatem,
oraz jaki procent kuchni ma zmywarkę w zabudowie. Nie znalazłem żadnych danych
ilościowych na ten temat.

### Gaz vs indukcja — stan przepisów `aardgasvrij`

To było źródłem największego zamieszania w wynikach — **wiele blogów myli przepisy
holenderskie z flamandzkimi (belgijskimi)**. Rozdzielam:

- [SE] **NIDERLANDY: obowiązek przyłącza gazowego dla nowego budownictwa zniesiony
  już od 2018** (`Wet voortgang energietransitie`). Od 1 stycznia 2026 przepisy są
  w `Energiewet`; `Gaswet` został uchylony z dniem 1 stycznia 2026.
  — https://deteo.nl/gasloos-bouwen-renoveren-wet-2026/
- [SE] **NIE MA w NL ogólnego zakazu gazu ani zakazu kotła CO.** Dla istniejących
  budynków w umowie koalicyjnej wspomniana jest norma dla hybrydowych pomp ciepła
  od 2029.
  — https://deteo.nl/gasloos-bouwen-renoveren-wet-2026/
- [SE] Gminy decydują **dzielnica po dzielnicy**, jaka alternatywa dla gazu pasuje
  i kiedy budynki przestają być ogrzewane gazem.
  — https://warmtepompplaatsen.nl/blog/gasverbod-nieuwbouw/
- [SE] **Nie ma w NL twardej krajowej daty zakazu płyt gazowych w istniejących
  mieszkaniach.**
  — https://stekkertest.nl/blog/energiezuinig-koken-inductie-vs-gas/
- [SE] **FLANDRIA / BELGIA (NIE NASZ RYNEK, ale zaśmieca wyniki):** od 1 stycznia
  2025 brak nowych przyłączy gazowych dla nowego budownictwa oraz rozbiórki
  z odbudową. Pierwotnie planowano 2026, przyspieszono w 2022 do 2025.
  — https://www.prevebo.be/kenniscentrum/aardgasverbod-en-epb
  — https://www.geotherma.be/geen-aardgasaansluiting-nieuwbouw-2025/

**WNIOSEK PRODUKCYJNY:** kierunek jest jednoznacznie w stronę indukcji (nowe
budownictwo bez gazu od 2018, stopniowa dzielnicowa transformacja istniejącego
zasobu), ale **w istniejących mieszkaniach gaz nadal legalny i obecny**. Zabudowa
musi obsługiwać oba warianty; indukcja wymaga przewidzenia miejsca i zasilania.

**UWAGA:** jedno ze znalezionych źródeł (carcleaningtwente.nl) twierdzi, że gaz wraca
i indukcja jest wycofywana w 2026. **To nie jest wiarygodne źródło** (serwis
czyszczenia samochodów piszący o polityce energetycznej) — ignorować.

---

## 6. Co instalują woningcorporaties — WYMIARY POWTARZALNE W TYSIĄCACH MIESZKAŃ

To najbardziej wartościowa część dla produkcji seryjnej, bo te wymiary powtarzają się
masowo. Udało się znaleźć konkretne specyfikacje.

- [SE] **Standard korporacyjny: blok 180 cm + 3 szafki górne + bateria
  jednouchwytowa.** Cytat: „Standaard krijgt u een keukenblokje met een lengte van
  180 cm, 3 bovenkastjes en een mengkraan." Rozszerzenie za dopłatą.
  — https://www.wswageningen.nl/1/Veelgesteldevragen/FAQ-Veelgestelde-vragen-Planmatig-onderhoud/Ik-krijg-een-nieuwe-keuken,-maar-zou-ook-graag-een-uitbreiding-van-de-keuken-willen-Kan-dat.html
- [SE] Inne podmioty również podają **180 cm jako standard w wielu projektach
  mieszkaniowych**.
  — https://www.keuken-actie.nl/c-6994925/keukens-voor-huurwoningen/

### Warunki Mitros dla własnego bloku kuchennego lokatora (wersja maj 2019)

Te warunki są de facto specyfikacją techniczną, której musimy dotrzymać, jeśli
montujemy u lokatora w najmie socjalnym:

- [SE] Nowy blok musi być **co najmniej tak długi jak stary**.
- [SE] Musi zostać **minimum 65 cm miejsca na urządzenie do gotowania**.
- [SE] Blat z **stali nierdzewnej lub tworzywa, na wodoodpornej sklejce 40 mm**.
- [SE] **Liczba szafek górnych nie może się zmniejszyć**; blok od uznanej,
  dobrej jakościowo marki.
- [SE] Przy wyprowadzce / końcu najmu inspektor może nakazać usunięcie bloku
  i naprawę szkód.
  — https://www.woonin.nl/download/fa22d5d6-2f72-e911-80ef-00155d162514
  (dokument Mitros, wersja: maj 2019 — **może być nieaktualny**)

### Pozostałe wymiary z dokumentów korporacji

- [SE] Blat zwykle **60 cm głęboki**, wysokość blatu **ok. 92 cm**.
  — https://www.woonveste.nl/ik-huur/woning-aanpassen/zelf-klussen/kluswijzers/kluswijzer-keuken/
- [SE] **Glazura nad blatem, płytą i lodówką do 1,50 m od podłogi.**
  — https://www.woonopmaat.nl/kluswijzer-6-keuken
- [SE] Konserwacja kuchni jest po stronie lokatora; zaleca się zapas płytek
  minimum 10% powierzchni.
  — https://www.woonveste.nl/ik-huur/woning-aanpassen/zelf-klussen/kluswijzers/kluswijzer-keuken/
- [SE] Istnieją formalne listy wyboru produktów przy renowacji, z rozdziałem
  **sociale huur (DAEB) vs vrije sector (niet-DAEB)** — czyli dwa różne poziomy
  wykończenia w tym samym zasobie.
  — https://zigbukcpproduction.blob.core.windows.net/wonenmiddendelfland-ksp-web-hupo-portal-p-pub/user_upload/Productkeuze%20bij%20BKT-renovatie.pdf
- [SE] Alternatywa do pełnej wymiany: wymiana samych uchwytów i szuflad.
  — https://www.woonveste.nl/ik-huur/woning-aanpassen/zelf-klussen/kluswijzers/kluswijzer-keuken/

**NIE USTALONO:** aktualnych specyfikacji przetargowych Staedion, Haag Wonen
i Hof Wonen — czyli trzech korporacji, które realnie kontrolują ~87 000 mieszkań
w Hadze. **To jest najcenniejsza brakująca informacja w całym badaniu.** Znalezione
specyfikacje dotyczą korporacji z innych miast (Mitros/Utrecht, Woonveste,
Woonopmaat, Wonen Midden-Delfland).

---

## 7. Wysokość pomieszczeń i sufitów — czy warto robić szafki do sufitu

- [SE] **Nowe budownictwo (Bbl, dawny Bouwbesluit): verblijfsgebied musi mieć min.
  5 m² powierzchni, 1,80 m szerokości i wysokość 2,60 m.** Bbl zastąpił Bouwbesluit
  w 2024.
  — https://iplo.nl/publish/pages/245968/infoblad-besluit-bouwwerken-leefomgeving-en-woning_200223-februari-2026-2-.pdf
- [SE] **Budynki istniejące: minimum 2,10 m** — i ten wymóg obowiązuje też przy
  przebudowie, np. przy adaptacji strychu na sypialnię.
  — https://simplehouseplanner.com/nl/kennisbank/plafondhoogte/
- [SE] Jedno źródło (blog) twierdzi, że wymóg 2,60 m dotyczy min. 70% powierzchni
  verblijfsruimte, z minimum 2,40 m dla reszty. **Ten procent nie pojawia się
  w innych źródłach — niepewny.**
  — https://purperinterior.nl/blog/post/39528/plafondhoogte-in-de-woonkamer-een-overzicht-van-de-wettelijke-normen-volgens-het-bouwbesluit-2012/
- [SE] W mieszkaniach młodszych niż 50 lat typowa wysokość sufitu **2,20–2,40 m**.
  — https://fabsfurniture.nl/blog/Wat%20is%20de%20minimale%20plafondhoogte/
- [SE] W domach z lat 30. sufity bywały **nawet 3 m** — ale źródło samo zaznacza,
  że to obraz skrajny, nietypowy dla całej epoki.
  — https://webwoordenboek.nl/kenniscentrum/hoe-hoog-moet-een-verdieping-zijn-bouwbesluit

**WNIOSEK PRODUKCYJNY:** rozrzut wysokości sufitu w NL (2,10 / 2,20–2,40 / 2,60 /
~3,00 m) jest zbyt duży, żeby robić szafki „do sufitu" jako produkt katalogowy
o stałej wysokości. **Właściwe rozwiązanie: korpus standardowy + oddzielny
nadstawek (opzetkast) docinany na miejscu**, albo listwa maskująca. Przy 2,40 m
szafka 90 cm górna + 150 cm linia zawieszenia = 240 cm, czyli dokładnie do sufitu —
**to się ładnie składa i jest dobrym domyślnym modelem.** [EST] — to moje
przeliczenie z liczb powyżej, nie dane źródłowe.

---

## 8. Zabudowy wnękowe i skosy (drugi produkt — szafy na wymiar)

Wszystkie źródła to strony sprzedawców szaf na wymiar; podają wymiary orientacyjne,
nie statystykę zasobu. Źródła **nie zgadzają się** co do wysokości knieschot.

- [SE] **`Knieschot` (ścianka kolankowa na poddaszu) to kluczowy wymiar** —
  determinuje, ile użytecznej przestrzeni zostaje. Źródło zaznacza, że **każdy
  strych jest zwykle unikalny, więc gotowe szafy rzadko pasują.**
  — https://www.jouwmaatkast.nl/blog/knieschotkast-ideal-voor-schuine-wanden.php
- [SE] Zalecana wysokość knieschot: jeden sprzedawca radzi **min. 130 cm** dla
  komfortu.
  — https://www.kasten-op-maat.nl/knieschotten-zolder
- [SE] Inny sprzedawca opisuje jako w pełni użyteczne knieschotten o **60 cm
  oraz 80–120 cm**. **Te liczby są sprzeczne z 130 cm powyżej.**
  — https://maatkastdeal.nl/zolderkast-op-maat
- [SE] **Cztery wymiary konieczne do wyceny szafy pod skos:** szerokość wzdłuż
  ściany, wysokość knieschot, wysokość w kalenicy, odległość pozioma między tymi
  dwoma punktami wysokości. Dodatkowo: mierzyć szerokość na **trzech wysokościach**
  i brać najmniejszą wartość.
  — https://maatkastdeal.nl/zolderkast-op-maat
- [SE] Mierzyć też nachylenie dachu, listwy przypodłogowe i rury.
  — https://www.kastengigant.nl/kasten/knieschotten-zolder/
- [SE] **Sekcje do wieszania ubrań: ok. 60 cm głębokości wewnętrznej.**
  — https://www.kastengigant.nl/kasten/knieschotten-zolder/
- [SE] Kompromis produktowy: zabudowa wnękowa daje najwięcej miejsca, ale zwykle
  kosztuje najwięcej; szafa w knieschot jest tańsza i dobra na rzeczy sezonowe,
  ale ma ograniczoną wysokość i **słabo nadaje się do wieszania ubrań**.
  — https://huelsta.nl/kast-schuine-wand/
- [SE] Istnieje osobna, rozpoznawalna kategoria produktowa **`trapkast`**
  (szafa pod schodami) i `knieschotkast` — czyli są to powtarzalne, nazwane
  sytuacje w holenderskich domach, a nie przypadki jednostkowe.
  — https://www.jouwmaatkast.nl/inbouwkast-schuine-wand.php

**WNIOSEK:** potwierdza się, że **skos poddasza (zolder) i wnęka pod schodami
(trapkast) to powtarzalne, nazwane typy w holenderskim szeregowcu** — na tyle
powtarzalne, że mają własne kategorie produktowe u konkurencji. To dobra wiadomość
dla drugiego produktu: jest popyt i jest ustalone słownictwo do SEO.

**NIE USTALONO:** typowego nachylenia dachu w holenderskim szeregowcu ani
rozkładu wysokości knieschot. Bez tego nie da się zrobić „gotowych" modeli pod
skos — **ten produkt zostaje z konieczności w 100% na wymiar.**
Nie znalazłem też nic o typowych wnękach w sypialniach.

---

# WNIOSKI DLA PRODUKCJI

Uszeregowane od najczęstszego / najpewniejszego. **Pewność oznaczona, bo podstawa
dowodowa jest nierówna.**

## A. Decyzje wymiarowe — podejmować od razu (podstawa dowodowa mocna)

1. **Wysokość blatu 90–92 cm, NIE 86 cm.** Pewność: wysoka — zgodne u 5+ źródeł,
   w tym w dokumentach korporacji mieszkaniowych. **To jest najważniejszy wniosek
   całego badania.** Celować w **92 cm** jako domyślne (dwa źródła podają wprost
   92 cm jako standard NL, w tym korporacje).
2. **Cokoły/nogi ~15 cm, nie polskie ~10 cm.** Pewność: średnio-wysoka.
   Przy korpusie 72 cm + blat 4 cm trzeba 15 cm cokołu, żeby wyjść na 90–92 cm.
   **To trzeba zamówić w polskiej fabryce jako odrębną pozycję** — dokładnie to,
   o co pytało zlecenie.
3. **Moduły szerokości: bez zmian wobec PL** — 30/40/45/50/60/80/90/100/120 cm.
   Pewność: średnio-wysoka. Nie wymaga przeprojektowania.
4. **Nisze AGD: 60 cm jak w PL.** Piekarnik 60 cm szer., wys. 45 lub 60 cm;
   zmywarka 60 cm (wariant 45 cm). Pewność: wysoka.
   **ALE:** nisza zmywarki potrzebuje 81,5–87,5 cm wysokości (XXL do 92,5 cm) —
   co domyka argument za blatem 92 cm.
5. **Głębokość górnych szafek 32–35 cm** (nie 30 cm). Pewność: średnio-wysoka,
   trzy niezależne źródła.
6. **Linia zawieszenia szafek górnych: 150–155 cm od podłogi**, przestrzeń
   blat–szafka **55 cm** jako domyślna. Pewność: średnio-wysoka; dodatkowo
   potwierdzone pośrednio przez wymóg glazury do 150 cm w zasobie najmu.
7. **Wysokości szafek górnych do oferty: 58, 72, 90 cm.** Pewność: średnia
   (drugie źródło podaje 40/60/70 — dwa konkurencyjne systemy).

## B. Gotowe modele na stronę — kolejność wdrożenia

Uwaga: ta kolejność opiera się częściowo na [EST], bo **nie ma danych o rozkładzie
rzeczywistych długości ścian** (patrz pkt 2). Uzasadnienie przy każdym.

1. **Kuchnia prosta 240 cm** — najczęściej podawana dolna granica funkcjonalnej
   kuchni; pasuje do segmentu apartamentów (~37% zasobu, w Hadze prawdopodobnie
   więcej) i kuchni 6–9 m².
2. **Kuchnia prosta 300 cm** — próg „pełnej" kuchni z całym AGD według dwóch źródeł;
   segment szeregowca (kuchnie 10–15 m²).
3. **Kuchnia w kształcie L (hoekkeuken)** — zgodnie wskazywana przez dostawców jako
   najpopularniejszy układ w NL. **Brak liczby, ale zbieżność opinii jest wyraźna.**
   Zrobić w dwóch rozmiarach ramion.
4. **Kuchnia prosta 180 cm** — standard korporacji mieszkaniowych; powtarza się
   w tysiącach mieszkań w najmie socjalnym (~28% zasobu NL, ~30% Hagi).
   Niski margines, ale wolumen i powtarzalność.
5. **Kuchnia prosta 270 cm** — wartość pośrednia podawana jako minimum przez
   część źródeł; domyka lukę między 240 a 300.
6. **Kuchnia prosta 400 cm** — górny segment, wspomniana jako typowa długość
   kuchni prostej przez jedno źródło.
7. **Kuchnia z wyspą** — wysoki popyt w wyszukiwaniach (~70% wolumenu
   w Marktmonitor 2025), ale **to aspiracje, nie stan zasobu.** Trzymać jako
   produkt marżowy/wystawowy, nie jako wolumenowy.
8. **Kuchnia U-ksztaltna i dwurzędowa (parallel/galley)** — brak jakichkolwiek
   danych o częstości. Dodać później, gdy będą własne dane ze zapytań.

## C. Szafy na wymiar (drugi produkt)

1. **Szafa pod skos poddasza (`knieschotkast` / `zolderkast`)** — potwierdzona,
   nazwana kategoria u konkurencji. **Musi być w 100% na wymiar** — nie ma danych
   o typowym nachyleniu dachu ani wysokości knieschot, a źródła wprost mówią, że
   każdy strych jest unikalny.
2. **Szafa pod schodami (`trapkast`)** — osobna rozpoznawalna kategoria.
3. **Formularz wyceny na stronie musi zbierać 4 wymiary** dla skosu: szerokość
   wzdłuż ściany, wysokość knieschot, wysokość w kalenicy, odległość pozioma
   między punktami wysokości. Plus instrukcja: mierzyć szerokość na 3 wysokościach
   i podać najmniejszą. **To bezpośrednio z praktyki konkurencji — przepisać.**
4. **Głębokość sekcji wieszakowej: 60 cm.**
5. Komunikacja: knieschotkast słabo nadaje się do wieszania ubrań — oferować ją
   jako schowek sezonowy, a nie garderobę. (Ustawia prawidłowe oczekiwania
   i zmniejsza reklamacje.)

## D. Decyzje nie-wymiarowe

1. **Przewidzieć oba warianty płyty: gaz i indukcja.** Nowe budownictwo bez gazu
   od 2018, ale w istniejącym zasobie gaz jest legalny i obecny, bez krajowej daty
   zakazu. Transformacja idzie dzielnica po dzielnicy.
2. **Szafki do sufitu: NIE jako produkt o stałej wysokości.** Rozrzut sufitów
   2,10–3,00 m. Robić korpus + dociąny nadstawek lub listwę maskującą.
   [EST] Dobra wartość domyślna: 2,40 m sufit = 150 cm linia + 90 cm szafka.
3. **Kanał B2B do korporacji to osobny produkt, nie wariant detalicznego.**
   Specyfikacje korporacji są sztywne (min. 65 cm na płytę, blat na sklejce
   wodoodpornej 40 mm, liczba szafek górnych nie może zmaleć, obowiązek
   przywrócenia stanu przy wyprowadzce).

---

# CZEGO NIE UDAŁO SIĘ USTALIĆ — napisane wprost

**Braki krytyczne (blokują decyzje produkcyjne):**

1. **Rzeczywisty rozkład długości ścian kuchennych w NL.** Mamy tylko zalecenia
   sprzedawców (180/240/270/300/400 cm), zero danych pomiarowych. **To było
   oznaczone w zleceniu jako NAJWAŻNIEJSZE i nie zostało ustalone.**
2. **Udział układów kuchni (rechte / L / U / parallel / wyspa) w zasobie
   mieszkaniowym**, ani ogólnie, ani per typ budynku. Istnieje tylko zgodna opinia
   dostawców, że L dominuje, oraz dane o wyszukiwaniach (które mierzą aspiracje).
3. **Aktualne specyfikacje przetargowe Staedion, Haag Wonen, Hof Wonen** — trzech
   korporacji kontrolujących ~87 000 mieszkań w Hadze. Znalazłem tylko specyfikacje
   korporacji z innych miast, w tym jedną z 2019 (Mitros).

**Braki istotne:**

4. Osobne udziały `portiekwoning` i `galerijflat` — CBS ich nie wydziela, są
   w zbiorczym „meergezinswoningen". Prawdopodobnie najbardziej powtarzalne kuchnie
   w NL, a nie wiemy ile ich jest.
5. Udział apartamentów w samej Hadze (średnia krajowa 37%, w Hadze z pewnością
   wyżej, ale brak liczby).
6. Oficjalna statystyka powierzchni kuchni per typ budynku — nie istnieje w CBS
   albo jej nie znalazłem. Liczby 6–9 / 8 / 10–15 m² pochodzą z blogów.
7. Udział kuchni otwartych vs zamkniętych — źródła wzajemnie sprzeczne, zero liczb.
8. Czy piekarnik częściej w słupku czy pod blatem; jaki % kuchni ma zmywarkę.
9. Typowe nachylenie dachu i rozkład wysokości knieschot w szeregowcu — bez tego
   produkt „pod skos" nie może mieć gotowych modeli.
10. Typowe wnęki w sypialniach — nic nie znalazłem.

**Brak metodologiczny (dotyczy całości):**

11. **Zero faktów [VP].** Nie mogłem otworzyć ani jednej strony — dostęp sieciowy
    sesji jest ograniczony, a prośba o rozszerzenie whitelisty została odrzucona.
    Wszystko jest [SE] i **wymaga weryfikacji u źródła.**

---

# CO WYMAGA WERYFIKACJI — lista URL-i do otwarcia ręcznie

Priorytet 1 — wysokość blatu (decyzja o cokołach w fabryce):
- https://www.kitchen4all.nl/tips-trends/hoogte-keukenblad/ (twierdzi: 92 cm standard NL)
- https://bakker-postma.nl/inspiratie/wat-zijn-de-standaard-afmetingen-van-een-keuken/ (91 cm)
- https://www.bemmelenkroon.nl/keukens/keukenkasten/afmetingen-keukenkastjes/ (rozkład 72+4+15)
- https://www.woonveste.nl/ik-huur/woning-aanpassen/zelf-klussen/kluswijzers/kluswijzer-keuken/ (92 cm, korporacja)

Priorytet 2 — dane o zasobie mieszkaniowym (CBS, źródła pierwotne):
- https://www.cbs.nl/nl-nl/cijfers/detail/82550NED (powierzchnia + typ)
- https://www.cbs.nl/nl-nl/cijfers/detail/82900NED (własność, koop/huur/corporatie)
- https://www.cbs.nl/nl-nl/nieuws/2022/31/42-procent-van-alle-woningen-is-een-rijtjeshuis
- https://www.cbs.nl/-/media/innovatie/woonbase_samenvattingtyperingeengezinswoningen.pdf (tussen/hoek/vrijstaand)
- https://opendata.cbs.nl/#/CBS/nl/dataset/83704NED/table — tabela „Voorraad woningen;
  woningtype, oppervlakteklasse, regio" — **tu prawdopodobnie da się odfiltrować Hagę
  i klasy powierzchni; najlepsza szansa na domknięcie luki nr 5**

Priorytet 3 — standardy korporacji (kanał B2B):
- https://www.woonin.nl/download/fa22d5d6-2f72-e911-80ef-00155d162514 (Mitros, 2019)
- https://www.woonopmaat.nl/kluswijzer-6-keuken (glazura do 150 cm)
- https://zigbukcpproduction.blob.core.windows.net/wonenmiddendelfland-ksp-web-hupo-portal-p-pub/user_upload/Productkeuze%20bij%20BKT-renovatie.pdf
- **Do znalezienia osobno:** strony `zelf klussen` / `kluswijzer` / `keuken` na
  staedion.nl, haagwonen.nl, hofwonen.nl

Priorytet 4 — przepisy i AGD:
- https://iplo.nl/publish/pages/245968/infoblad-besluit-bouwwerken-leefomgeving-en-woning_200223-februari-2026-2-.pdf (Bbl, wysokości)
- https://www.mediamarkt.nl/nl/content/keuken/nismaten-inbouwapparaten (nisze AGD)
- https://deteo.nl/gasloos-bouwen-renoveren-wet-2026/ (Energiewet / aardgasvrij)

## Rekomendacja, jak domknąć lukę nr 1 i 2 (rozkład długości i układów)

Tych danych **prawdopodobnie nie ma publicznie** — dlatego nie udało się ich znaleźć.
Trzy realne drogi:
1. **Własne dane z pomiarów.** Firma montuje kuchnie — każdy pomiar u klienta to
   punkt danych. Zacząć logować: typ budynku, rok budowy, długość ściany, układ,
   wysokość sufitu. Po 50–100 montażach to będzie lepsze dane niż cokolwiek
   publicznego.
2. **Zapytać hurtownika/dostawcę korpusów w NL** o rozkład sprzedaży szerokości
   i długości blatów — oni to wiedzą.
3. **RVO `Voorbeeldwoningen 2022`** (https://www.rvo.nl/sites/default/files/2023-01/brochure-voorbeeldwoningen-bestaande-bouw-2022.pdf)
   — pojawiło się w wynikach; to referencyjne typy budynków NL z rzutami. **Może
   zawierać rzuty z wymiarami kuchni dla typowych szeregowców i portiekwoningen.**
   Niesprawdzone, ale to najbardziej obiecujący trop na realne wymiary.
