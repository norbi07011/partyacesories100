# Spis raportów i notatek

Stan na 28 listopada 2026 r. Wszystko powstało tego samego dnia, w jednej sesji pracy.

## Gdzie to leży i dlaczego tego nie widać

Jest **jedno repozytorium**: `norbi07011/partyacesories100`. Nie ma żadnych innych.

Problem jest taki, że te pliki siedzą na **gałęzi `ccr-dfb788a5-wm7eqj`**, a nie na głównej gałęzi `main`. Na `main` jest stary projekt sklepu (App.tsx, components, supabase, Stripe). Dlatego otwierając repozytorium domyślnie, widzisz stary projekt i ani jednego raportu.

Żeby je zobaczyć, masz trzy drogi:

1. **Na GitHubie** przełącz gałąź z `main` na `ccr-dfb788a5-wm7eqj` (rozwijana lista nad listą plików). Wtedy pojawią się foldery `reports/`, `research_notes/` i `_backup-haagse-maatkeukens/`.
2. **Otwórz pull request #5** — tam są wszystkie zmiany: https://github.com/norbi07011/partyacesories100/pull/5
3. **Scal PR do `main`** — wtedy raporty wejdą do głównej gałęzi i będą widoczne od razu. Ale uwaga: do tego samego repozytorium, w którym leży stary sklep. Czystsze jest osobne repozytorium na firmę meblową.

## Raporty — to się czyta

| Nr | Data | Plik | O czym | Status |
|---|---|---|---|---|
| R1 | 28.11.2026 | `Holenderski rynek zleceń ZZP.md` | Rynek pracy w Holandii, platformy ze zleceniami dla samozatrudnionych, ich wady, bariery Polaków, przepisy, pomysł na aplikację | **ARCHIWUM** — inny temat niż meble |
| R2 | 28.11.2026 | `Polskie meble na rynek holenderski.md` | Rynek mebli w Holandii, konkurenci, tureckie sklepy, polskie fabryki, marże, transport, prawo, wyliczenie zarobków | **AKTUALNY** — podstawa biznesu |
| R3 | 28.11.2026 | `Haagse Maatkeukens plan strony i oferty.md` | Pakiety dla klientów, pierwszy plan strony, **gotowe zapytanie ofertowe do stolarni** | **AKTUALNY** — głównie dla zapytania |
| R4 | 28.11.2026 | `Mechanizmy kuchenne katalog.md` | 190 nazw systemów, wymiary i udźwigi, błędne nazwy, nowości 2025–2026, sprawa zdjęć | **AKTUALNY** |
| R5 | 28.11.2026 | `Plan rozbudowy strony i marketingu.md` | Stan projektu, czego nie ustaliliśmy, plan strony w 5 etapach, plan marketingowy, co blokuje start | **AKTUALNY** — zaczynaj od tego |
| R6 | 28.11.2026 | `Linki do systemow na stronie.md` | Linki do 69 systemów, które są na stronie, plus strony główne 21 producentów | **AKTUALNY** — do sprawdzenia przed użyciem |
| R7 | 29.11.2026 | `Porownanie cen MAGUBO i polskie fabryki.md` | Ceny MAGUBO (euro, detal) a ceny polskich fabryk (zł, korpusy); przeliczenie kuchni 4 m i szafy; kto w ogóle podaje ceny | **AKTUALNY** |
| R8 | 29.11.2026 | `R8 Analiza strony i plan konfiguratora.md` | Chirurgiczna analiza strony (błędy, braki, co jest dobre), architektura konfiguratora „wybierz kuchnię + funkcje", zadania dla Claude Code na komputerze, lista skilli | **AKTUALNY** — dokument roboczy, zaczynaj od tego |
| R9 | 29.11.2026 | `R9 Specyfikacja produkcji pod rynek holenderski.md` | Blat w NL 90–92 cm (nie 86 jak w PL) → cokoły 15 cm; wymiary szafek górnych, sufity, zasób mieszkaniowy Hagi, gaz, 8 modeli do konfiguratora, lista kontrolna do fabryki | **AKTUALNY** — ale wszystkie dane [SE], niezweryfikowane u źródła |
| R10 | 29.11.2026 | `R10 Ceny akcesoriow i uslug w Holandii.md` | **VAT na montaż kuchni w NL to 21%, nie 8/9%** — błąd w naszych wyliczeniach; rynek nie wycenia montażu za metr; grofvuil nie jest darmowy; gaz wymaga certyfikatu CO; luki rynkowe: gwarancja i wywóz; ceny mechanizmów | **AKTUALNY** — dane [SE] |
| R11 | 29.11.2026 | `R11 Ceny kuchni i dodatkow w Holandii dla klienta.md` | ceny **detaliczne** (dla klienta) całej kuchni w NL i 18 bajerów z naszej listy, z montażem i bez; salon ok. 25–40% drożej niż sklep internetowy; przykład kuchni 300 cm: bajery to 2,6–4,8 tys. € | **AKTUALNY** — dane głównie [SE], czasy montażu [EST] |

### Co czytać w jakiej kolejności

1. **R5** — gdzie jesteśmy i co dalej.
2. **R2** — czy ten biznes zarabia i ile.
3. **R3** — żeby wysłać zapytania do stolarni.
4. **R4 i R6** — przy rozmowie z dostawcą i przy uzupełnianiu strony.

### Co można usunąć

**R1** dotyczy zupełnie innego pomysłu: aplikacji do szukania zleceń dla samozatrudnionych w Holandii. Z meblami nie ma wspólnego nic poza tym, że powstał w tej samej rozmowie. Jeśli nie wracasz do tego pomysłu, usuń R1 razem z jego sześcioma notatkami (N1–N6). To jedyna rzecz tutaj, która jest naprawdę zbędna.

**R3** w części dotyczącej planu strony jest zastąpiony przez **R5**. Nie usuwaj go jednak, dopóki nie wyślesz zapytań do stolarni — treść zapytania jest tylko tam.

## Notatki źródłowe — to się sprawdza, gdy coś trzeba zweryfikować

Notatki są surowe: każda pozycja ma oznaczenie, czy jest potwierdzona, czy to tylko wyciąg z wyszukiwarki, czy szacunek badacza. Raporty wyżej są z nich zrobione.

### Temat: rynek zleceń ZZP (do usunięcia razem z R1)

| Nr | Plik | O czym |
|---|---|---|
| N1 | `Holenderski rynek zleceń ZZP/rynek_pracy_popyt.md` | wakaty, zawody deficytowe, liczba ZZP, stawki |
| N2 | `Holenderski rynek zleceń ZZP/platformy_inwentarz.md` | przegląd platform ze zleceniami |
| N3 | `Holenderski rynek zleceń ZZP/platformy_wady_skargi.md` | skargi i wady platform |
| N4 | `Holenderski rynek zleceń ZZP/migranci_bariery.md` | bariery Polaków i innych migrantów |
| N5 | `Holenderski rynek zleceń ZZP/regulacje.md` | Wet DBA, wyrok Temper, Wtta, dyrektywa platformowa |
| N6 | `Holenderski rynek zleceń ZZP/wzorce_produktowe.md` | jak budować marketplace |

### Temat: meble z Polski do Holandii (zostaje)

| Nr | Plik | O czym |
|---|---|---|
| N7 | `Polskie meble na rynek holenderski/rynek_nl.md` | wielkość rynku, ceny kuchni i szaf w Holandii |
| N8 | `Polskie meble na rynek holenderski/konkurenci_polskie_meble.md` | sklepy z polskimi meblami w Holandii, ich ceny |
| N9 | `Polskie meble na rynek holenderski/tureckie_luksusowe.md` | tureckie sklepy, İnegöl, Bułgaria |
| N10 | `Polskie meble na rynek holenderski/fabryki_ceny_pl.md` | polskie fabryki i ceny |
| N11 | `Polskie meble na rynek holenderski/ekonomika_transport_montaz.md` | bus, paliwo, stawki montażu, koszt ekipy |
| N12 | `Polskie meble na rynek holenderski/prawo_podatki.md` | VAT, prawo konsumenckie, przepisy transportowe, strefy zeroemisyjne |

### Temat: stolarnie i ceny regionalne (zostaje)

| Nr | Plik | O czym |
|---|---|---|
| N13 | `Stolarnie przy granicy i ceny regionalne/stolarnie_zachod_wschod.md` | 57 firm przy granicy, tabele cen zachód–wschód |
| N14 | `Stolarnie przy granicy i ceny regionalne/weryfikacja_stolarni.md` | **zweryfikowana lista 13 firm, top 5 do kontaktu** |
| N15 | `Stolarnie przy granicy i ceny regionalne/producenci_pliki_i_linie.md` | siedem firm z plikami do pobrania, kto jest producentem, a kto salonem |

N14 zastępuje N13 jako lista do kontaktu. N13 zostaw dla tabel cenowych zachód–wschód.

### Temat: mechanizmy kuchenne (zostaje)

| Nr | Plik | O czym |
|---|---|---|
| N16 | `Mechanizmy kuchenne/narozniki_i_dolne.md` | narożniki i szafki dolne, 55 pozycji |
| N17 | `Mechanizmy kuchenne/slupki_i_ukryte_kuchnie.md` | cargo, słupki, drzwi chowane, ukryte kuchnie |
| N18 | `Mechanizmy kuchenne/gorne_i_podnosniki.md` | szafki górne, podnośniki, windy, 62 pozycje |
| N19 | `Mechanizmy kuchenne/szuflady_wyspa_akcesoria.md` | szuflady, organizacja, odpady, wyspa, 45 pozycji |
| N20 | `Mechanizmy kuchenne/nowosci_2025_2026.md` | nowości z interzum 2025 i 2026, ok. 70 pozycji, warunki użycia zdjęć |

## Pozostałe foldery na tej gałęzi

| Folder | Co to | Status |
|---|---|---|
| `_backup-haagse-maatkeukens/` | kopia źródeł strony internetowej | **TYMCZASOWE** — usuń, gdy strona trafi do własnego repozytorium |

## Ważne o wiarygodności danych

We wszystkich raportach i notatkach obowiązuje jedna zasada: **nic nie zostało potwierdzone przez otwarcie strony producenta ani urzędu**. W tej sesji zablokowane były m.in. cbs.nl, uwv.nl, rijksoverheid.nl, blum.com, kesseboehmer.com, hettich.com, vauth-sagel.com oraz strony wszystkich polskich stolarni i hurtowni. Dane pochodzą ze streszczeń wyników wyszukiwania.

Dlatego przed decyzją finansową albo przed pokazaniem czegoś klientowi trzeba sprawdzić u źródła. W raportach są osobne sekcje „czego nie udało się sprawdzić" i tam jest napisane, co dokładnie.
