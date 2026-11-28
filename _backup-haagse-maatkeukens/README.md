# Haagse Maatkeukens — strona internetowa

Strona firmy sprzedającej i montującej kuchnie, szafy wnękowe i zabudowy na wymiar w Hadze i okolicy. Trzy języki: holenderski (domyślny), polski, angielski.

Technologia: Vite, React 19, TypeScript, Tailwind CSS 4, GSAP, Lenis, react-router. Hosting: Netlify.

## Uruchomienie

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # wersja produkcyjna do dist/
npm run preview    # podgląd wersji produkcyjnej
npm run typecheck  # sprawdzenie typów
```

## Co trzeba uzupełnić (TODO)

Wszystkie dane firmy są w jednym pliku: **`src/content/company.ts`**. Dopóki pole jest na liście `TODO_FIELDS`, w stopce widnieje informacja „bedrijfsgegevens volgen", a pole nie trafia do danych strukturalnych dla Google.

| Pole | Co wpisać |
|---|---|
| `legalName` | pełna nazwa z rejestru, np. „Haagse Maatkeukens V.O.F." |
| `phone` | numer telefonu, używany też do WhatsAppa |
| `email` | adres e-mail, na niego idą zapytania z formularza |
| `street`, `postcode` | adres |
| `kvk` | numer KvK |
| `btw` | numer BTW |
| `siteUrl` | docelowa domena |

Po wpisaniu wartości **usuń nazwę pola z tablicy `TODO_FIELDS`** w tym samym pliku.

Oprócz tego:

1. **Domena** w trzech miejscach: `src/content/company.ts`, `public/sitemap.xml`, `public/robots.txt`.
2. **Obrazek do udostępniania** (Open Graph): wgraj `public/og.png`, 1200 × 630 px. Kod dołączy go automatycznie, gdy `siteUrl` przestanie być placeholderem.
3. **Teksty prawne**: `/privacy` i `/algemene-voorwaarden` to wersje robocze, oznaczone na stronie jako „concept" i wyłączone z indeksowania (`noindex`). Trzeba je dać do sprawdzenia prawnikowi.
4. **Ceny**: patrz niżej.

## Ceny i pakiety

Wszystkie kwoty i procenty są w **`src/content/pricing.ts`**. W tekstach nie ma żadnej zaszytej na sztywno liczby — strony, FAQ i kalkulator czytają stąd.

To są **ceny wstępne**, przyjęte na podstawie analizy rynku, a nie wycen od stolarni. Po otrzymaniu ofert podmień `fromPerMetre` i sprawdź, czy pakiety nadal mają sens.

| Klucz | Znaczenie |
|---|---|
| `fromPerMetre` | cena „od" za metr bieżący, z VAT i montażem. `null` = „na zapytanie" |
| `indicator` | ustawienia kalkulatora: zakres metrów, widełki −10% / +15%, kwota za demontaż |
| `payment` | zaliczka 15%, reszta 85% po montażu |
| `leadTimeWeeks` | termin podawany jako cel: 4–6 tygodni |

Sam rachunek kalkulatora jest w `src/lib/estimate.ts`.

## Teksty

Trzy słowniki: `src/i18n/nl.ts`, `pl.ts`, `en.ts`. Holenderski (`nl.ts`) wyznacza typ `Dictionary`, więc jeśli dodasz klucz, TypeScript wymusi dodanie go też w pozostałych dwóch.

W tytułach gwiazdki robią złoty, pochylony akcent: `'Keukens en kasten, *op maat gemaakt* voor uw huis.'`

Znaczniki `{weeksMin}`, `{deposit}`, `{demolition}` podstawiają się automatycznie z `pricing.ts`.

## Zdjęcia

**Na stronie nie ma ani jednego zdjęcia.** W miejscach, gdzie docelowo mają być, są rysunki techniczne robione w kodzie (SVG), podpisane „Illustratie — geen foto van opgeleverd werk".

Żeby wstawić prawdziwe zdjęcie:

1. Wrzuć plik do `public/media/`, najlepiej `.webp`, szerokość ok. 1600 px.
2. W `src/content/media.ts` wpisz przy odpowiednim slocie `src: '/media/nazwa.webp'`.
3. Popraw opis alternatywny w `src/i18n/{nl,pl,en}.ts` w sekcji `media`.

Zdjęcie samo zastąpi rysunek, a podpis „Illustratie" zniknie.

Używaj wyłącznie zdjęć **własnych realizacji**. Nie wstawiaj zdjęć z banków zdjęć ani cudzych prac jako swoich.

## Formularz zapytania

Strona nie ma jeszcze serwera. Formularz na `/offerte`:

1. sprawdza pola po stronie przeglądarki,
2. otwiera program pocztowy użytkownika z gotową treścią (`mailto:`),
3. pokazuje też przycisk WhatsApp.

Nic nie jest wysyłane na żaden serwer ani do firm trzecich. Użytkownik wysyła e-mail sam. Jest to napisane wprost pod formularzem.

Gdy formularz ma działać automatycznie, najprościej użyć Netlify Forms albo funkcji serwerowej z wysyłką e-maila. Trzeba wtedy zmienić obsługę `onSubmit` w `src/pages/Offerte.tsx` i dopisać to w polityce prywatności.

Karty pakietów i kalkulator podają wybór do formularza przez adres, np. `/offerte?type=keuken&pakket=signature&lengte=4.5`.

## Wdrożenie na Netlify

W repozytorium jest `netlify.toml` z komendą budowania, katalogiem `dist`, przekierowaniem dla SPA i nagłówkami bezpieczeństwa.

1. Połącz repozytorium z Netlify (Add new site → Import an existing project).
2. Netlify odczyta ustawienia z `netlify.toml`; nie trzeba nic wpisywać ręcznie.
3. Podłącz domenę i włącz HTTPS.
4. Po podpięciu domeny uzupełnij `siteUrl`, `sitemap.xml` i `robots.txt`.

## Zasady treści

Na stronie nie ma i nie powinno być: zmyślonych opinii klientów, ocen, liczby zrealizowanych projektów, lat doświadczenia, logo klientów, certyfikatów ani nagród. Termin 4–6 tygodni jest opisany jako cel, nie gwarancja. Gwarancja jest opisana ogólnie, jako gwarancja ustawowa, bez podawania liczby lat. Podłączenie gazu jest wszędzie opisane jako praca certyfikowanego instalatora, nie naszej ekipy.

Dopisuj tylko to, co jest prawdą i co da się pokazać.

## Struktura

```
src/
  content/      company.ts, pricing.ts, media.ts   ← tu się zmienia dane
  i18n/         nl.ts, pl.ts, en.ts, index.tsx     ← tu się zmienia teksty
  components/   Layout, ui, visuals, Packages, Process, PriceIndicator, Seo
  fx/           Engine (płynne przewijanie), Reveal (animacje wejścia)
  lib/          estimate.ts (rachunek kalkulatora)
  pages/        Home, Keukens, Kasten, Pakketten, Werkwijze, Offerte, Faq, Legal, NotFound
public/         favicon.svg, robots.txt, sitemap.xml, _redirects
```
