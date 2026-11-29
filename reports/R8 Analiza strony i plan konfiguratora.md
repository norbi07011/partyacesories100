# Analiza chirurgiczna strony + plan konfiguratora

**Raport R8 · 29.11.2026 · status: aktualny — to jest dokument roboczy, od niego zaczynaj**

Zawiera: (1) co jest na stronie dzisiaj i co w niej nie działa, (2) co trzeba dobudować, żeby produkty przeglądało się nowocześnie, (3) architekturę konfiguratora „wybierz kuchnię → dobierz funkcje → cena rośnie", (4) listę zadań dla Claude Code na komputerze, (5) listę skilli, których ma użyć, (6) co jeszcze trzeba zbadać.

---

## CZĘŚĆ 1 — Stan strony na dziś

### Co faktycznie jest

| | |
|---|---|
| Stron | 11 (+ 404) |
| Rozwiązań (kart funkcji) | **28** |
| Systemów okuć w bazie | **89** od 21 producentów |
| Diagramów SVG rysowanych w kodzie | **37** |
| Języki | NL / PL / EN — **klucze tłumaczeń zgodne w 100%, 211 kluczy, zero braków** |
| `tsc --noEmit` | **czysto, zero błędów** |
| `npm run build` | **przechodzi, 3,1 s** |

Techniczna podstawa jest zdrowa. Problemy są w trzech miejscach: waga, braki treści i braki SEO.

### Błędy i braki — posortowane po tym, co boli najbardziej

#### 🔴 KRYTYCZNE — blokuje uruchomienie

**1. Dane firmy to placeholdery.** W `src/content/company.ts` siedzi `info@example.com`, `+31 00 000 00 00`, KvK `00000000`, domena `https://www.example.com`. Formularz zapytania buduje `mailto:` z tego adresu — **czyli dzisiaj zapytanie od klienta nie dotarłoby nigdzie**. Strona sama się przed tym broni (w stopce pokazuje ostrzeżenie, a pola z placeholderem nie trafiają do danych strukturalnych Google), ale to trzeba wypełnić, zanim ktokolwiek zobaczy link.

**2. Nie ma domeny.** Występuje w trzech plikach: `company.ts`, `public/sitemap.xml`, `public/robots.txt`. Dopóki jej nie ma, maile do fabryk nie mogą wyjść, bo w każdym jest link do strony.

**3. Nie ma repozytorium na GitHubie.** Cały kod strony leży tylko w kontenerze tej sesji, plus kopia zapasowa w `reports/_backup-haagse-maatkeukens/`. Kontener jest tymczasowy. **To trzeba założyć w pierwszej kolejności**, inaczej praca Claude Code na komputerze nie ma od czego wystartować.

#### 🟠 WAŻNE — psuje wrażenie i pozycjonowanie

**4. Bundle 748 kB w jednym pliku (238 kB po gzip), zero code splittingu.** Sprawdziłem: w `src/` nie ma ani jednego `lazy()`, `Suspense` ani dynamicznego `import()`. Cała strona — wszystkie 11 podstron, 89 systemów, 37 diagramów SVG — ładuje się przy pierwszym wejściu. Na telefonie w 4G to kilka sekund pustego ekranu. Przy stronie premium to się widzi od razu.

**5. Dwie biblioteki animacji na raz.** Projekt ciągnie GSAP (6,4 MB w node_modules) **i** `motion` (804 kB). `motion` jest używany dokładnie w dwóch miejscach: menu mobilne w `Layout.tsx` i akordeon w `ui.tsx`. Oba da się zrobić GSAP-em, który już jest. To czysta nadwaga.

**6. `lucide-react` — 44 MB w node_modules, używanych 10 ikon.** Konkretnie: `ArrowUpRight, ArrowRight, Menu, X, Check, Minus, Plus, AlertTriangle, Mail, MessageCircle, Phone`. Przy poprawnym tree-shakingu Vite powinien wyciąć resztę, ale warto to zweryfikować w analizie bundla — i rozważyć wklejenie tych 10 ikon jako własne SVG, skoro reszta strony i tak jest rysowana w kodzie.

**7. Zero obrazów.** Katalog `public/media/` **nie istnieje**. Brakuje też `public/og.png` — czyli przy wklejeniu linku na WhatsAppa czy Facebooka nie pojawi się żadna miniatura. To pierwsza rzecz, którą zobaczy fabryka, do której wyślemy link.

**8. Brak `hreflang`.** Strona jest trójjęzyczna, ale Google nie dostaje informacji, że to są wersje tego samego. Przy trzech rynkach (NL, PL, EN) to realna strata w wyszukiwarce. `canonical` jest (3 wystąpienia), `hreflang` — zero.

#### 🟡 DO POPRAWY

**9. Formularz nie wysyła nic na serwer** — otwiera program pocztowy użytkownika. Jest to na stronie napisane wprost, więc nie jest to oszustwo, ale konwersja z `mailto:` na telefonie jest słaba. Docelowo: Netlify Forms albo funkcja serwerowa.

**10. Teksty prawne (`/privacy`, `/algemene-voorwaarden`) to wersje robocze** — oznaczone na stronie jako „concept" i wyłączone z indeksowania. Do sprawdzenia przez kogoś, kto zna holenderskie prawo.

**11. Brak jakiejkolwiek analityki.** Nie wiemy, ile osób wchodzi i gdzie wychodzą.

### Co jest zrobione DOBRZE i czego nie ruszać

Żeby nikt tego przypadkiem nie zepsuł przy przebudowie:

- **`prefers-reduced-motion` obsłużone w 11 miejscach** — animacje wyłączają się ludziom, którzy tego potrzebują. To jest zrobione porządnie.
- **Zero `<img>` bez `alt`.** 16 miejsc z atrybutami `aria-`.
- **`lang` na `<html>` zmienia się dynamicznie** z językiem.
- **Wszystkie ceny w jednym pliku** (`src/content/pricing.ts`), zero liczb zaszytych w tekstach. Zmiana cennika to zmiana jednego pliku.
- **Wszystkie dane firmy w jednym pliku** z mechanizmem `TODO_FIELDS`, który sam wyłącza niewypełnione pola z danych dla Google.
- **Zero zmyślonych opinii, ocen, lat doświadczenia i certyfikatów.** Termin 4–6 tygodni opisany jako cel, nie gwarancja. Podłączenie gazu wszędzie opisane jako praca certyfikowanego instalatora. **Tego trzeba się trzymać** — przy pierwszym zmyślonym „500 zrealizowanych kuchni" tracimy wiarygodność u fabryki, która zapyta o referencje.

---

## CZĘŚĆ 2 — Konfigurator: „wybierz kuchnię, dobierz funkcje"

To jest serce pomysłu i najważniejsza rzecz do zbudowania. Opisuję konkretnie, bo od tego zależy, jak ułożyć dane produktów.

### Dobra wiadomość: połowa struktury już istnieje

W kodzie są już dwa pliki, które się ze sobą łączą:

- `src/content/solutions.ts` — 28 rozwiązań, każde ma pole **`zone`** (`onder | hoog | boven | lade | front | werkblad`) i listę `hardware[]`
- `src/content/systems.ts` — 89 systemów okuć, każdy ma pole **`zone`** i pole **`solution`**

Czyli powiązanie „funkcja ↔ okucie ↔ strefa szafki" jest już w danych. Brakuje trzech rzeczy: modeli kuchni, cen jednostkowych i warstwy wyboru.

### Jak to ma działać — algorytm

```
KROK 1  Klient wybiera UKŁAD
        rechte 240 / 300 / 360 cm · L-vormig · U-vormig · parallel · met eiland
        (który układ jest w NL najczęstszy — ustala właśnie agent, patrz Część 5)

KROK 2  Strona rozkłada układ na SLOTY
        np. rechte 300 cm = [dolna 60] [dolna 60] [zlew 80] [słupek 60] [dolna 40]
                          + [górna 60] [górna 60] [okap 80] [górna 60]

KROK 3  Dla każdego slotu strona zna jego ZONE
        slot dolny → zone 'onder'  ·  slot górny → zone 'boven'
        slot szufladowy → zone 'lade'  ·  słupek → zone 'hoog'

KROK 4  ← TU DZIEJE SIĘ MAGIA
        filtr: solutions.filter(s => s.zone === slot.zone)
        klient widzi TYLKO te funkcje, które fizycznie pasują do tego slotu
        (do szafki górnej nie zaproponuje się cargo, do dolnej nie zaproponuje AVENTOS)

KROK 5  Klient klika funkcję → cena rośnie o priceDelta tej funkcji
        cena = (metry × stawka pakietu) + Σ(wybrane funkcje) + usługi dodatkowe

KROK 6  Podsumowanie → formularz zapytania z pełną specyfikacją
```

Kluczowa rzecz: **klient nigdy nie zobaczy funkcji, która do jego szafki nie pasuje.** To jest cała różnica między konfiguratorem, który działa, a listą opcji, z której klient wybiera bzdury, a potem monter przyjeżdża i mówi „tego się nie da".

### Czego brakuje w danych — do dopisania

**A. Nowy plik `src/content/layouts.ts`** — modele kuchni:
```ts
type Layout = {
  id: string;              // 'rechte-300'
  shape: 'rechte' | 'l' | 'u' | 'parallel' | 'eiland';
  lengthCm: number;        // albo [number, number] dla L i U
  slots: Slot[];
  popularityNL: number;    // 1 = najczęstszy w Holandii
};
type Slot = {
  widthCm: number;
  zone: Zone;              // to samo Zone co w solutions.ts
  kind: 'dolna' | 'gorna' | 'slupek' | 'zlew' | 'okap' | 'blat';
  required?: boolean;      // zlew i okap są obowiązkowe
};
```

**B. Rozszerzenie `solutions.ts` o ceny** — do każdego z 28 rozwiązań dopisać:
```ts
cost: number | null;       // ile my płacimy za mechanizm (netto, €)
price: number | null;      // ile bierzemy od klienta (brutto, €)
fitsKinds: SlotKind[];     // dodatkowe zawężenie poza zone
maxWidthCm?: number;       // np. Magic Corner tylko w narożniku 90 cm
```
`null` znaczy „na zapytanie" — tak samo jak już działa w `pricing.ts`. **Nie wpisywać wymyślonych liczb** — dopóki nie ma danych z fabryk i od dystrybutorów, zostaje `null` i etykieta „na zapytanie".

**C. Nowy plik `src/content/services.ts`** — usługi dodatkowe:
- demontaż starej kuchni
- wywóz i utylizacja (sprawdzić, czy gmina Den Haag odbiera grofvuil darmowo — jeśli tak, to prawie czysty zysk)
- pomiar u klienta
- projekt 3D
- podłączenie wody / elektryki
- montaż blatu kamiennego
- podłączenie gazu — **osobno i zawsze jako podwykonawca z uprawnieniami**, nigdy jako nasza robota

**D. Rachunek** — rozbudowa istniejącego `src/lib/estimate.ts`. On już liczy widełki −10%/+15% i kwotę za demontaż, więc wystarczy dodać do niego sumowanie wybranych funkcji i usług.

### Jak to ma wyglądać — wymagania UI

Użytkownik powiedział wprost: ma być wygodne na komputerze **i na telefonie**, nowoczesne, łatwo dobierane, ładne. Konkretnie:

**Na telefonie** (zakładam, że tam przyjdzie większość ruchu z reklam):
- układ wybierany kartami z rysunkiem z góry, jedna pod drugą, duże pola dotykowe (min. 44 px)
- sloty jako pasek, który się przewija w poziomie — klikasz slot, od dołu wyjeżdża panel z pasującymi funkcjami
- **cena przyklejona na dole ekranu, zawsze widoczna, animowana przy zmianie** — to jest ten element, który sprzedaje
- zero rozwijanych list — wszystko na kartach i przełącznikach

**Na komputerze:**
- rysunek kuchni po lewej (SVG, ta sama technika, co już jest w `mechanisms.tsx`), panel wyboru po prawej
- najechanie na funkcję podświetla odpowiednią szafkę na rysunku
- przy każdej funkcji nazwa producenta i modelu z `systems.ts` — to buduje wiarygodność („Blum AVENTOS HF", nie „podnośnik")

**Wspólne:**
- każda zmiana ceny animowana, nie skokowa
- „co to jest?" przy każdej funkcji — krótki opis plus animowany diagram SVG (te 37 diagramów już są, wystarczy je podłączyć)
- stan konfiguracji w adresie URL, żeby klient mógł wysłać link znajomemu albo nam
- na końcu: podsumowanie, które wchodzi prosto do formularza zapytania

---

## CZĘŚĆ 3 — Co dobudować na stronie, poza konfiguratorem

Lista w kolejności, w jakiej to ma sens robić:

1. **Code splitting** — `lazy()` na każdej podstronie. Jedna zmiana, największy zysk na szybkości. Przy okazji wyrzucić `motion` i zostać przy GSAP.
2. **Repozytorium na GitHubie + Netlify** — bez tego nie ma linku, a bez linku nie ma maili do fabryk.
3. **`public/og.png`** 1200 × 630 px — żeby link wyglądał jak link firmy, nie jak surowy adres.
4. **`hreflang`** dla trzech języków.
5. **Strona pojedynczego produktu** — dzisiaj systemy i rozwiązania są tylko kartami na listach. Każdy powinien mieć własny adres, własny opis, animowany diagram i listę „pasuje do tych modeli". To jest też podstawa pod SEO: 89 systemów = 89 stron, na które ktoś może trafić z Google.
6. **Filtrowanie i porównywanie** — strony `/oplossingen` i `/systemen` mają już filtry po strefie i producencie. Dodać: szukanie tekstowe, porównanie dwóch systemów obok siebie, sortowanie po cenie (gdy będą ceny).
7. **Galeria realizacji** — puste miejsce, dopóki nie zrobimy pierwszej kuchni. **Nie wypełniać cudzymi zdjęciami.** Lepiej napisać „pierwsze realizacje wkrótce" niż wkleić zdjęcie z internetu, bo fabryka to rozpozna.
8. **Analityka** — Plausible albo Umami (lżejsze i czystsze pod RODO niż Google Analytics).
9. **Formularz na serwerze** — Netlify Forms, żeby zapytanie szło mailem bez udziału programu pocztowego klienta.

---

## CZĘŚĆ 4 — Zadania dla Claude Code na komputerze

Użytkownik włączy Claude Code lokalnie, gdzie będzie miał więcej narzędzi. To są zadania do przekazania, w kolejności.

### Zadanie 1 — przenieść projekt (najpierw!)
Kod strony leży w `reports/_backup-haagse-maatkeukens/` w repo `partyacesories100`, gałąź `ccr-dfb788a5-wm7eqj`. Założyć osobne repozytorium na stronę, przenieść tam kod, podłączyć Netlify. **Dopóki to nie jest zrobione, reszta nie ma sensu.**

### Zadanie 2 — dokończyć porównanie fabryk
Agent w tej sesji zebrał, co da się zebrać ze stron publicznych (trafi do `research_notes/fabryki-porownanie/`). Na komputerze, z przeglądarką i lepszym dostępem, dokończyć:
- **wejść na karty produktów 4stol przez przeglądarkę** i odczytać opcje okuć, które ładują się JavaScriptem — to jedyny sposób, żeby ustalić, czy Blum jest w cenie czy za dopłatę
- pobrać cenniki PDF (Euro-Stol i każdy inny, u kogo są)
- zbudować **jedną tabelę w arkuszu**: fabryka × pozycja × cena netto × cena brutto × co w cenie
- policzyć tę samą kuchnię 300 cm u każdej fabryki po kolei i ustawić ranking
- zapisać wynik do `reports/`

### Zadanie 3 — zbudować konfigurator
Według Części 2 tego dokumentu. Kolejność: najpierw `layouts.ts` z danymi (bez UI), potem rachunek w `estimate.ts`, potem UI mobilne, na końcu wersja na komputer.

### Zadanie 4 — naprawić to, co w Części 1
Od 🔴 w dół.

### Zadanie 5 — zdjęcia i grafika
Nie mamy zdjęć i nie wolno nam używać zdjęć producentów (z jednym wyjątkiem — Stolkar udostępnia materiały partnerom, szczegóły w R4). Opcje, w kolejności uczciwości:
1. własne zdjęcia pierwszych realizacji — najlepsze, ale musi być pierwsza realizacja
2. rysunki i animacje w kodzie — **to już robimy i działa dobrze**, 37 diagramów
3. render 3D modeli, które sami zbudujemy — da się zrobić lokalnie
4. zdjęcia od fabryki za pisemną zgodą — zapytać w mailu

---

## CZĘŚĆ 5 — Jakich skilli użyć

Ważna uwaga: **te narzędzia są już w koncie, nie trzeba ich szukać na GitHubie.** Część z nich w tej sesji nie wstała (serwery MCP odrzuciły połączenie przez proxy), ale na komputerze powinny działać normalnie.

### Do wyglądu i animacji
| Skill | Do czego |
|---|---|
| `animatedwebs:hero`, `animatedwebs:background`, `animatedwebs:gradient`, `animatedwebs:component` | gotowe animowane tła, sekcje hero i komponenty — dokładnie to, czego potrzebuje konfigurator |
| `animatedwebs:design`, `animatedwebs:style` | spójny styl całości |
| `website-design:design-system` | system kolorów, typografii i odstępów — przyda się, bo dziś to jest rozsiane po plikach |
| `website-design:landing-page` | przebudowa strony głównej |
| `website-design:review-page` | **przegląd strony pod kątem wyglądu** — puścić na konfiguratorze, gdy będzie gotowy |
| `superdesign:superdesign` | projektowanie interfejsu |

⚠️ W tej sesji serwer `animatedwebs` nie połączył się (proxy odrzuciło host). Jeśli na komputerze też nie wstanie, zostają `website-design:*` i `superdesign`, które są samodzielne.

### Do jakości kodu
| Skill | Do czego |
|---|---|
| `code-review` | przegląd po każdej większej zmianie |
| `simplify` | sprzątanie — przyda się przy wyrzucaniu `motion` |
| `agent-protocols:frontend-ui-engineering` | zasady budowy interfejsu |
| `agent-protocols:performance-optimization` | **tu jest code splitting i waga bundla** |
| `agent-protocols:accessibility-review` / `design:accessibility-review` | dostępność — strona już to robi dobrze, warto nie zepsuć |
| `agent-protocols:internationalization-and-localization` | trzy języki + `hreflang` |
| `run` | uruchomienie i zrzuty ekranu z działającej strony |

### Do grafiki
| Skill | Do czego |
|---|---|
| `image-generation:image-generation` | grafiki poglądowe, `og.png` |
| `blueprint-studio:asset-generator` | zestawy ikon i ilustracji |
| `dataviz` | gdyby trzeba było pokazać porównanie cen na wykresie |

### Do wdrożenia
`vercel:deploy` / `vercel:bootstrap` — alternatywa dla Netlify. W repo jest już `netlify.toml`, więc Netlify jest prostsze, ale Vercel ma tu gotowe skille.

### Do analizy rynku
`marketing:competitive-brief`, `marketing:seo-audit`, `pmm-positioning:ideal-customer-profile`, `brightdata-plugin:price-comparison` i `brightdata-plugin:scrape` — to ostatnie byłoby najlepsze do zbierania cen z fabryk, ale **wymaga działającego serwera Bright Data** (w tej sesji nie wstał).

---

## CZĘŚĆ 6 — Co jest w trakcie badania

Trzy agenci pracują w tle. Wyniki trafią do `research_notes/`:

| Katalog | Co ustala | Po co nam to |
|---|---|---|
| `holenderskie-kuchnie-wymiary/` | typy budynków w NL i ich udział (dane CBS), powierzchnia kuchni, **najczęstszy układ** (rechte / L / U / parallel / z wyspą), standardowe wymiary zabudowy w NL, wysokość blatu (w NL bywa 90–92 cm, w PL 86 — jeśli się potwierdzi, polskie fabryki muszą nam robić inne cokoły), standardy AGD, stan przepisów o odejściu od gazu, wnęki i skosy w domach szeregowych | **Bez tego nie wiemy, jakie modele wstawić do konfiguratora.** To jest fundament Części 2 |
| `fabryki-porownanie/` | dla każdej fabryki: czy robi na wymiar z naszych rysunków, czy ma sklep z cenami, wachlarz produktów, fronty, jakie okucia stosuje, jakie funkcje montuje fabrycznie, pliki do pobrania, czy wolno używać zdjęć, odległość od granicy, warunki B2B. Na końcu tabela i ranking w trzech kategoriach | **Odpowiedź na „kto najtańszy, kto najlepszy, z kim współpracować"** |
| `ceny-akcesoria-uslugi-nl/` | ceny zakupu mechanizmów u dystrybutorów w Beneluksie (Van Hoecke dla Blum, Polvo dla Hettich), stawki za montaż kuchni w NL, stawka godzinowa montera, demontaż, wywóz i utylizacja, czy Den Haag odbiera grofvuil darmowo, podłączenia, **czy w NL jest obniżony VAT na robociznę przy renowacji**, co obiecują konkurenci i jakie usługi dodatkowe sprzedają | **Ceny do konfiguratora** — bez nich wszystkie `priceDelta` zostają `null` |

### Czego nadal nie wiemy i co to blokuje

| Nie wiemy | Blokuje | Odblokuje to |
|---|---|---|
| Czy w cenie 4stol jest Blum, czy dopłata | wycenę konfiguratora | przeglądarka na komputerze |
| Cenników hurtowych Dagany, Stolkara, KAM | **wybór fabryki** | wysłanie maili |
| Co obejmuje reguła MAGUBO „250–750 €/mb" | ocenę, czy nas podetną | pytanie w mailu |
| Nazwy firmy, KvK, BTW, telefonu, maila | uruchomienie strony | **Ty** |
| Nazwy domeny | maile do fabryk | **Ty** |

---

## Następne trzy kroki

1. **Ty:** podaj nazwę dla repozytorium i — jeśli już wiesz — domenę. Bez tego stoimy.
2. **Ja:** jak wrócą agenci, składam z ich wyników ranking fabryk i listę modeli kuchni pod rynek holenderski, i dopisuję ceny do danych konfiguratora.
3. **Claude Code na komputerze:** Zadanie 1 i 2 z Części 4.

---

*Analiza strony: `tsc --noEmit`, `npm run build`, pomiary bundla, parzystość kluczy i18n i przeszukanie kodu — wykonane na kodzie z 29.11.2026. Wszystkie liczby w Części 1 są zmierzone, nie szacowane.*
