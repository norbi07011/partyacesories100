# Haagse Maatkeukens: plan strony, oferty dla klientów i zapytanie do stolarni

Stan na 28 listopada 2026 r. Ceny w tym dokumencie są wstępne: opierają się na założeniach z wcześniejszych wyliczeń, a nie na wycenach stolarni. Trzeba je podmienić po otrzymaniu ofert.

## 1. Oferty dla klientów (pakiety)

Ceny „od" za metr bieżący, z VAT 21%, z dowozem i montażem, bez AGD.

| Pakiet | Dla kogo | Kuchnia | Szafa / zabudowa |
|---|---|---|---|
| **Essential** | wynajem, pierwsze mieszkanie, szybka wymiana | od 1 100 € za metr | od 950 € za metr |
| **Signature** | dom własny, wyższy standard | od 2 500 € za metr | od 1 400 € za metr |
| **Atelier** | projekt indywidualny, nietypowe wnętrza | wycena indywidualna | wycena indywidualna |

Co wchodzi w pakiety:

| | Essential | Signature | Atelier |
|---|---|---|---|
| Korpusy | płyta laminowana 18 mm | płyta laminowana 18 mm, kolor do wyboru | dowolne |
| Fronty | laminat | lakier mat lub fornir | lakier, fornir, lite drewno |
| Blat | laminat | laminat premium; kamień za dopłatą | kamień, kompozyt, drewno |
| Okucia | cichy domyk | cichy domyk, szuflady pełnego wysuwu | według projektu |
| Pomiar u klienta | w cenie | w cenie | w cenie |
| Dowóz i montaż | w cenie | w cenie | w cenie |
| Demontaż starej kuchni | dopłata ok. 400 € | dopłata ok. 400 € | według wyceny |

Poza ceną we wszystkich pakietach: sprzęt AGD, blaty kamienne (poza Atelier), podłączenia wody, prądu i gazu. Gaz zawsze podłącza certyfikowany instalator.

Warunki płatności na stronie: zaliczka 15% przy zamówieniu, reszta po montażu. Termin realizacji podajemy jako cel: 4–6 tygodni.

Przykładowe ceny do rozmów z klientem:

| Zlecenie | Cena z VAT |
|---|---|
| Kuchnia Essential 3 m | ok. 3 300 € |
| Kuchnia Signature 4 m | ok. 10 000 € |
| Szafa Essential 3 m | ok. 2 850 € |
| Szafa Signature 3 m | ok. 4 200 € |

## 2. Plan budowy strony

Wzór stylu: repozytorium BETROUW-BOUW1 (ciepła czerń, akcent szampańsko-mosiężny, szeryfowy krój nagłówków, płynne przewijanie), w wersji bardziej premium: więcej światła, większa typografia, cienkie mosiężne linie, spokojniejsze animacje.

Technologia: ta sama co w BETROUW-BOUW1 (Vite, React, TypeScript, Tailwind, GSAP, Lenis), wdrożenie na Netlify.

### Etap 1: pierwsza wersja (w budowie)

| Strona | Zawartość |
|---|---|
| Start | hasło, trzy filary, co robimy, materiały, proces w 5 krokach, pakiety, FAQ, wezwanie do kontaktu |
| Keukens | co jest w cenie i co nie, materiały i fronty, pakiety |
| Kasten | to samo dla szaf i zabudów |
| Pakketten & prijzen | pakiety i prosty kalkulator orientacyjnej ceny (typ, pakiet, długość) |
| Werkwijze | proces krok po kroku, termin, płatności |
| Offerte / Contact | formularz zapytania o wycenę |
| FAQ | 8–10 pytań |
| Privacy, Algemene voorwaarden | wersje robocze do sprawdzenia przez prawnika |

Języki: holenderski (domyślny), polski, angielski.

Zasady treści: żadnych zmyślonych opinii, liczb realizacji ani zdjęć cudzych prac. Dopóki nie ma własnych zdjęć, strona używa grafik rysowanych w kodzie.

### Etap 2: po pierwszych zleceniach

- Zdjęcia własnych realizacji i strona „Projecten".
- Prawdziwe opinie klientów (Google).
- Formularz z wysyłką na serwer zamiast otwierania programu pocztowego.
- Profil firmy w Google i podstrony pod miasta (Den Haag, Rijswijk, Delft, Zoetermeer, Leiden).

### Etap 3: rozwój

- Konfigurator kuchni z wyborem frontów i podglądem.
- Rezerwacja terminu pomiaru w kalendarzu.
- Reklamy Google i Marktplaats kierowane na stronę z kalkulatorem.

### Czego potrzebuję od Ciebie

1. Nazwa nowego, pustego repozytorium na GitHubie (strona jest na razie budowana lokalnie).
2. Dane firmy: numer KvK, numer BTW, adres, telefon, e-mail.
3. Domena (np. haagsemaatkeukens.nl).
4. Zdjęcia, gdy tylko powstanie pierwsza realizacja.

## 3. Zapytanie do stolarni (do wysłania do 3–5 firm)

Temat: Zapytanie o stałą współpracę – kuchnie i szafy na wymiar na rynek holenderski

> Dzień dobry,
>
> prowadzimy w Hadze (Holandia) firmę sprzedającą i montującą kuchnie oraz szafy na wymiar. Szukamy stolarni do stałej współpracy: my zajmujemy się pomiarem, sprzedażą, odbiorem własnym busem i montażem u klienta, a od Państwa potrzebujemy wykonania mebli według naszych wymiarów. Docelowo planujemy 4–8 zleceń miesięcznie.
>
> Prosimy o wycenę netto dwóch przykładowych zleceń:
>
> **A. Kuchnia prosta 3,0 m, standard podstawowy**
> - korpusy: płyta laminowana 18 mm, biała
> - fronty: płyta laminowana, gładkie, z uchwytami
> - szafki dolne 3,0 m i górne 3,0 m (wysokość górnych 72 cm)
> - blat laminowany 38 mm, 3,0 m
> - zawiasy i prowadnice z cichym domykiem (prosimy podać markę)
> - cokół, listwa przyblatowa
>
> **B. Kuchnia prosta 4,0 m, standard wyższy**
> - korpusy: płyta laminowana 18 mm, kolor do wyboru
> - fronty: MDF lakierowany mat, bezuchwytowe (frezowane lub listwa)
> - szafki dolne 4,0 m, górne 4,0 m, w tym jeden słupek pod piekarnik
> - szuflady pełnego wysuwu z cichym domykiem (prosimy podać markę)
> - blat laminowany premium 38 mm, 4,0 m; osobno prosimy o cenę blatu z konglomeratu
>
> **C. Szafa wnękowa 3,0 m × 2,6 m, drzwi przesuwne** – w standardzie podstawowym (laminat) i wyższym (lakier mat lub lustro).
>
> Prosimy też o informacje:
> 1. Czy meble wydają Państwo w paczkach (do złożenia), czy jako złożone korpusy?
> 2. Jaki jest termin realizacji od zatwierdzenia rysunków?
> 3. Jakie są warunki płatności (zaliczka, termin)?
> 4. Czy wystawiają Państwo faktury ze stawką 0% dla nabywcy z numerem VAT-UE?
> 5. Jak wygląda gwarancja i tryb reklamacji (części zamienne, czas reakcji)?
> 6. Czy mają Państwo katalog lub cennik do pobrania oraz próbki frontów i kolorów?
> 7. Czy mają Państwo deklarację dotyczącą emisji formaldehydu dla stosowanych płyt?
> 8. Czy pracują już Państwo dla odbiorców z Niemiec lub Holandii?
>
> Z góry dziękujemy za odpowiedź.
>
> Z poważaniem
> [imię i nazwisko], Haagse Maatkeukens, Den Haag
> [telefon, e-mail]

Lista 57 firm przy granicy z Niemcami (z adresami stron i kontaktami) oraz tabele cen zachód–wschód są w pliku `research_notes/Stolarnie przy granicy i ceny regionalne/stolarnie_zachod_wschod.md`. Żadna z tych stron nie została otwarta bezpośrednio, więc przed wysyłką zapytania sprawdź, czy firma działa i czy jest producentem, a nie salonem.
