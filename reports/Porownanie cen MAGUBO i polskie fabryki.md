# Porównanie cen: MAGUBO a polskie fabryki

**Raport R7 · 29.11.2026 · status: SKORYGOWANY 29.11.2026 — patrz sekcja 0**

Odpowiedź na pytanie: *czy MAGUBO ma wyższe ceny, bo podaje je w euro? Jakie ceny mają inne nasze fabryki — takie same, czy jest różnica?*

---

## 0. SPROSTOWANIE — dwa błędy w pierwotnej wersji tego raportu

Dalsza część raportu została napisana na niepełnych danych. Dwie rzeczy napisałem **błędnie**. Sprawdziłem je ponownie i potwierdzam poprawki:

### Błąd 1 — „4stol nie ma cen w euro". **Ma.**

Testowałem przełącznik **języka** (`/gb/`) i stwierdziłem, że ceny zostają w złotych. To była zła metoda: u 4stol waluta przełącza się **niezależnie od języka**, osobnym parametrem. Po właściwym przełączeniu:

| | zł | € |
|---|---|---|
| szafka z szufladą i 1 frontem | 297,52 | **70,10** |
| szafka z szufladą i 2 frontami | 369,94 | **87,16** |

Kurs, którego używa 4stol: **~4,245 zł/€** — czyli korzystniejszy niż 4,40, które przyjąłem w przeliczeniach w sekcji 5. Wszystkie kwoty w euro w dalszej części raportu są z tego powodu **nieco zawyżone** (o ok. 3,5%). Kierunek wniosków się nie zmienia, ale przy realnej wycenie bierz 4,245.

Dla nas to dobra wiadomość: **4stol poda nam cenę w euro od razu**, bez przeliczania i bez ryzyka kursowego po naszej stronie.

### Błąd 2 — „KAM nie publikuje żadnych cen". **Publikuje pełny cennik.**

Szukałem cen w kodzie strony głównej i nic nie znalazłem. Cennik jest w osobnym PDF-ie, do którego nie ma linku tam, gdzie szukałem:

**`https://www.meblekam.pl/assets/pdf/nowy%20cennik%20kammono_pln_v4_kwiecie%C5%84_2026.pdf`**
— 65 stron, 4,2 MB, wersja V4/2026, ważny od 13.04.2026. Pobrałem i przeczytałem.

I najważniejsze — **nagłówek cennika, cytat dosłowny**:

> „Ceny szafek obejmują: korpusy z półkami, fronty, zawiasy puszkowe, szuflady, podnośniki gazowe, uchwyty oraz nóżki."

To jest **inna baza ceny niż u 4stol** i dlatego porównanie wprost jest mylące. KAM podaje cenę **kompletnej szafki** — z frontem, zawiasami, szufladami, podnośnikami gazowymi, **uchwytami i nóżkami**. Cennik ma **9 grup cenowych** (różne wykończenia frontu); poniżej grupa najtańsza:

| KAM, grupa I | zł brutto | zawiera |
|---|---|---|
| D60 — szafka dolna 60 cm | **305** | korpus, front, zawiasy, uchwyty, nóżki |
| D70 | **341** | to samo |
| D80 | **341** | to samo |

Dla porównania 4stol: szafka dolna z jednym frontem 232 zł, z dwoma frontami 272 zł.

Czyli **KAM w najtańszej grupie jest ok. 15–30% droższy od 4stol, ale ma w cenie uchwyty i nóżki**, których u 4stol prawdopodobnie nie ma (nie udało się tego potwierdzić, patrz niżej). W wyższych grupach cenowych KAM idzie na 440–531 zł i wtedy różnica rośnie wyraźnie.

### Co z tego wynika dla wniosków raportu

Sekcja 2 („kto publikuje ceny") jest **nieaktualna**. Poprawiona wersja:

| Firma | Ceny publiczne? | Gdzie |
|---|---|---|
| MAGUBO | tak, € | poradniki na stronie |
| **4stol** | tak, **zł ORAZ €** | sklep online, przełącznik waluty |
| **KAM** | **tak, zł brutto** | PDF, 65 stron, 9 grup cenowych |
| **Euro-Stol** | **tak, zł netto za m²** | cennik frontów PDF |
| Stolkar | nie | — |
| Dagana | nie | — |

Czyli ceny publiczne mają **cztery firmy, nie jedna**. Główny wniosek raportu — że MAGUBO nie jest droższe z powodu euro, a dlatego, że podaje cenę detaliczną gotowego produktu — **pozostaje w mocy i nie zmienia się**.

### Czego nadal nie wiem

- **Czy u 4stol w cenie są uchwyty i nóżki.** Bez tego porównanie z KAM nie jest uczciwe w żadną stronę. Opcje na kartach produktów ładują się JavaScriptem — potrzebna przeglądarka.
- **Jakie okucie jest w cenie podstawowej u którejkolwiek firmy.** Jedyna poszlaka: u 4stol szafka z Blum AVENTOS HF kosztuje 498 zł przy 319 zł za zwykłą klapową, czyli Blum to dopłata ~178 zł.
- **Cen szafek górnych i słupków u KAM** — cennik ma je w tabelach wielokolumnowych, których nie odczytałem bezpiecznie. Nie wpisuję zgadniętych liczb. Wymaga wzrokowego przejrzenia PDF-a.
- **Cenników hurtowych i rabatów — u nikogo.** To nadal wymaga maili.


---

## 1. Krótka odpowiedź

**Nie, euro nie jest przyczyną.** MAGUBO jest droższe, bo podaje **ceny detaliczne gotowego, zmontowanego produktu** — z projektem, dowozem, montażem i swoją marżą. Nasze polskie fabryki podają (jeśli w ogóle) **ceny pojedynczych korpusów** z cennika hurtowego.

To są dwie różne rzeczy i nie da się ich postawić obok siebie bez przeliczenia. Po przeliczeniu różnica wynosi mniej więcej **3–4×**, i to jest dokładnie miejsce, gdzie siedzi nasza marża.

Druga rzecz, którą trzeba powiedzieć wprost: **tylko jedna z naszych fabryk podaje jakiekolwiek ceny publicznie.** Reszta ma cenniki wyłącznie po zapytaniu, czyli dopóki nie wyślemy maili, nie wiemy, czy się różnią.

---

## 2. Co kto publikuje

| Firma | Ceny publiczne? | Co udało się odczytać |
|---|---|---|
| **MAGUBO** (magubo.de) | **Tak**, w euro, w poradnikach | Pełne widełki detaliczne + konkretny przykład z montażem |
| **4stol** (4stol.pl) | **Tak**, w złotych, sklep online | Cennik ~60 korpusów, blatów, formatek, cokołów |
| **Dagana** | Nie | Zero cen na stronie, też na `/cennik/` |
| **Stolkar** | Nie | Zero cen |
| **Meble KAM** | ~~Nie~~ **TAK — patrz sekcja 0** | ~~Zero cen~~ **Pełny cennik PDF, 65 stron, 9 grup cenowych** |
| **Euro-Stol** | **TAK — patrz sekcja 0** | Cennik frontów netto zł/m², PDF z 01.02.2026 |

~~Uwaga techniczna: 4stol ma przełącznik na wersję angielską, ale ceny zostają w złotych.~~ **BŁĄD — poprawione w sekcji 0: 4stol MA ceny w euro, kurs ~4,245 zł/€.** Natomiast te same ceny w euro to prosty przelicznik, nie wyższy cennik — czyli „ta sama szafka drożej w euro" faktycznie u nich nie istnieje. Problem, o który pytałeś, dotyczy tylko MAGUBO, i to nie kwestia waluty.

---

## 3. MAGUBO — co dokładnie podają

Z ich własnych poradników (`/ratgeber/kuechen-nach-mass-kosten` i `/ratgeber/einbauschrank-kosten-preise`):

**Kuchnie na wymiar**
- rynek ogólnie: 5 000 – 30 000 €
- wejście: 5 000 – 10 000 € · średnia: 10 000 – 20 000 € · premium: od 20 000 €
- **ich własna oferta: od 4 500 €**

**Szafy wnękowe**
- 1 000 – 15 000 €; prosta 1 000–2 000 €, średnia 3 000–6 000 €, premium 7 000–15 000 €
- reguła: **250 – 750 € za metr bieżący**
- 200 cm → 2 500–4 000 € · 300 cm → 4 000–7 000 € · 400 cm+ → od 6 000 €
- dopłaty: front melaminowy od 80 €/m² powierzchni frontu; prawdziwy fornir +40–80%; drzwi przesuwne +200–500 €; drzwi lustrzane +150–400 €/szt.; szklane +100–300 €/szt.
- **konkretny przykład: szafa 180 × 220 × 60 cm = ok. 2 860 € z VAT, plus montaż 300–500 €**

**Ważne zastrzeżenie:** te dwie liczby MAGUBO same sobie przeczą. 2 860 € za 180 cm to **1 589 €/mb**, a nie 250–750 €/mb. Reguła 250–750 € musi dotyczyć czegoś prostszego (sam korpus, bez frontów premium i bez montażu), a przykład 2 860 € — pełnej zabudowy. Nie podają, co dokładnie wchodzi w którą liczbę. Przy rozmowie z nimi to jest pierwsze pytanie do zadania.

---

## 4. 4stol — co faktycznie kosztują korpusy

Ceny brutto w złotych, ze sklepu, listopad 2026. Wybrane, pełna lista jest dłuższa.

**Szafki dolne**
| Element | zł brutto |
|---|---|
| otwarta | 117 |
| cargo | 123 |
| z jednym frontem | 232 |
| pod zlew, 1 front | 245 |
| dwa fronty | 272 |
| z szufladą i 1 frontem | 298 |
| pod piekarnik z szufladą | 302 |
| narożnik łamany | 311 |
| z szufladą i 2 frontami | 370 |
| narożnik ukośny | 418 |
| narożnik prosty | 421 |
| z trzema szufladami | 427 |
| pod zlew, 2 fronty | 434 |

**Szafki górne**
| Element | zł brutto |
|---|---|
| narożnik zewnętrzny | 85 |
| otwarta | 110 |
| 1 front | 161 |
| klapowe, 2 fronty | 206 |
| 2 fronty | 227 |
| pod ociekarkę | 233 |
| narożnik skośny | 265 |
| do zabudowy okapu | 272 |
| narożnik łamany | 277 |
| klapowa | 319 |
| **front AVENTOS HF (Blum)** | **498** |
| nablatowa 2 fronty + szuflada | 634 |

**Słupki**
| Element | zł brutto |
|---|---|
| z półkami | 326 |
| cargo MIDI | 427 |
| zabudowa piekarnika, średni, 2 szuflady | 436 |
| cargo MAXI | 555 |
| piekarnik + mikrofala, średni | 588–590 |
| zabudowa lodówki | 678 |
| piekarnik + 2 szuflady | 698 |
| zabudowa piekarnika | 872 |
| piekarnik + mikrofala z klapą | 961 |
| piekarnik + 3 szuflady | 1 117 |
| z półkami z nadstawką | 1 118 |

**Pozostałe:** blat prosty 243 · cokoły od 10 · formatki od 12 · szafa 1 drzwi 360–467 · **szafa 2 drzwi 1 104**

### Czego w tych cenach NIE WIEM

Mówię wprost, żeby nikt się później nie zdziwił:

1. **Nie wiem, jakie okucia są w cenie.** Opcje na kartach produktów ładują się JavaScriptem, więc nie dało się ich odczytać. To, że szafka z trzema szufladami kosztuje 427 zł, a sama szafka klapowa z Blum AVENTOS HF 498 zł, sugeruje, że **podstawowa cena to okucia najtańsze**, a Blum/Hettich to dopłata. Tu może siedzieć 30–50% różnicy w finalnej cenie.
2. **Część odczytanych wartości to błędy parsowania, nie ceny.** Nie wolno ich używać: wszystkie pozycje „0,00 zł" (szafka pod piekarnik z klapką, dolny słupek z półkami z 4 frontami, kilka wariantów piekarnikowych, front uzupełniający, szafa 1 drzwi i regał) oraz nierealne „szafka z dwoma szufladami — 7,88 zł" i „szafka z czterema szufladami — 210,51 zł" (niższa od trzyszufladowej, co nie ma sensu). To prawdopodobnie pozycje, których cena zależy od konfiguracji.
3. **To są ceny ze sklepu detalicznego, nie hurtowe.** Przy współpracy B2B powinny zjechać. Ile — pokaże dopiero odpowiedź na mail.

---

## 5. Przeliczenie: ta sama kuchnia, dwie strony

Kurs przyjęty: **4,40 zł/€**. Trzeba go sprawdzić przed użyciem w ofercie — na dzień pisania nie weryfikowałem bieżącego kursu NBP.

### Kuchnia 4 m z korpusów 4stol

| Pozycja | zł |
|---|---|
| 2× szafka dolna dwa fronty | 544 |
| 1× szafka pod zlew, 2 fronty | 434 |
| 1× szafka z trzema szufladami | 427 |
| 1× słupek pod piekarnik, 2 szuflady | 436 |
| 1× szafka z szufladą i 2 frontami | 370 |
| 3× szafka górna 2 fronty | 682 |
| 1× górna do zabudowy okapu | 272 |
| 1× górna klapowa | 319 |
| 2× blat prosty | 487 |
| cokoły + formatki | ~150 |
| **Razem korpusy + fronty** | **~4 120 zł ≈ 936 €** |

Bez: sprzętu AGD, zlewu, baterii, blatu kamiennego, lepszych okuć, transportu, montażu.

### To samo u MAGUBO
**od 4 500 €** — gotowe, zaprojektowane, dowiezione, zmontowane.

### Różnica
936 € materiału → 4 500 € u klienta. **Mnożnik ~4,8×.**

Z tego my pokrywamy: dopłatę za porządne okucia (Blum/Hettich — przy AVENTOS widać, że to ok. +180 zł na szafkę, czyli przy kuchni realnie +800–1 500 zł), AGD i blat (to zwykle klient albo osobna pozycja), transport (810 € za kurs, przy 2 kuchniach = 405 €/kuchnia), robociznę 3 ludzi, gwarancję, VAT holenderski 21% i marżę.

### Szafa — porównanie czystsze
| | |
|---|---|
| 4stol, szafa 2 drzwi (korpus) | 1 104 zł ≈ **251 €** |
| MAGUBO, szafa 180×220×60 z VAT | **2 860 €** |
| MAGUBO, montaż | +300–500 € |
| **MAGUBO razem** | **3 160 – 3 360 €** |

Mnożnik **12,6×**. Ale to nie to samo: 4stol daje pudło o jednej, standardowej szerokości, MAGUBO — zabudowę na wymiar wnęki 180 cm z frontami, wypełnieniem i montażem. Różnica wymiarów sama robi tu dużą część mnożnika.

---

## 6. Co to znaczy dla naszych cen

Nasze założone ceny ze strony (`pricing.ts`): kuchnia Essential 1 100 €/mb, Signature 2 500 €/mb; szafa 950 / 1 400 €/mb.

- **Szafa 180 cm u nas:** 1,8 × 950 = **1 710 €**. MAGUBO za to samo bierze **3 160–3 360 €**. Jesteśmy o połowę taniej — i to przy niemieckim konkurencie, który już to robi i ma cenniki w euro. Marża jest.
- **Kuchnia 4 m u nas, Essential:** 4 × 1 100 = **4 400 €**. MAGUBO: od 4 500 €. Siedzimy tuż pod nimi, czyli nasza cena jest realna, nie wyssana z palca.
- **Uwaga w drugą stronę:** reguła MAGUBO „250–750 €/mb" dla szaf jest **poniżej** naszych 950 €/mb. Jeśli ta liczba oznacza to, co napisali, to niemiecki konkurent może nas podciąć o połowę na prostych szafach. Dopóki nie wiemy, co ta liczba obejmuje, traktuję ją jako ryzyko, nie fakt — bo ich własny przykład (1 589 €/mb) mówi coś zupełnie innego.

---

## 7. Odpowiedź na pytanie „czy u innych są takie same ceny"

**Nie wiadomo, i to jest teraz główna luka.** Trzy z pięciu polskich firm (Dagana, Stolkar, KAM) nie publikują ani jednej ceny. Jedna (4stol) publikuje ceny detaliczne pojedynczych korpusów. Jedna (Euro-Stol) ma PDF-y, których jeszcze nie pobrałem.

Czyli: **nie da się porównać cen między naszymi fabrykami, dopóki nie pójdą maile z zapytaniem o cennik hurtowy.** Te maile są już napisane — leżą w `reports/Partnerzy i gotowe maile.md`. Blokuje je jedna rzecz: w każdym z nich jest link do naszej strony, a strona nie jest jeszcze nigdzie postawiona.

### Do dopisania w tych mailach — pytania cenowe

Przy wysyłce warto do każdego dodać trzy konkretne pytania, bo bez nich odpowiedzi nie będą porównywalne:

1. Cennik hurtowy — korpus + front, w rozbiciu na okucia podstawowe i okucia Blum/Hettich.
2. Czy cena jest za element, czy za metr bieżący, i co dokładnie wchodzi (plecy, fronty, okucia, blat).
3. Rabat przy jakiej wartości zamówienia i czy jest cena za komplet (kuchnia 4 m) zamiast za sztuki.

---

## 8. Co dalej

| Krok | Kto | Blokada |
|---|---|---|
| Pobrać cennik PDF Euro-Stol | ja | brak, do zrobienia |
| Potwierdzić kurs € na dzień ofertowania | ja/Ty | brak |
| Wysłać maile z zapytaniem o cennik hurtowy | Ty | **strona musi być online** |
| Zapytać MAGUBO wprost, co obejmuje ich 250–750 €/mb | Ty | strona |
| Sprawdzić, jakie okucia są w podstawowej cenie 4stol | ja | trzeba wejść na kartę produktu przez przeglądarkę |

---

*Źródła: magubo.de (poradniki, czytane bezpośrednio 29.11.2026), 4stol.pl (sklep, pełny zrzut kategorii), dagana.pl, stolkar.pl, meblekam.pl (sprawdzone — brak cen). Ceny 4stol brutto w zł, detaliczne. Przeliczenia własne przy 4,40 zł/€.*
