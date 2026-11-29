# Haagse Maatkeukens: gdzie jesteśmy i plan rozbudowy

Stan na 28 listopada 2026 r. Dokument zbiera wszystko, co ustaliliśmy w tej rozmowie, i rozpisuje dalsze kroki.

## 1. Co już ustaliliśmy

**Firma.** Czterech wspólników, wszyscy w Hadze, dzielimy się po równo. Ty ogarniasz całość. Trzech ludzi do montażu mebli. Jeden bus, w razie potrzeby drugi. Model: cały tydzień zbieramy zamówienia, w weekend jedziemy po towar do Polski, potem montujemy.

**Co sprzedajemy.** Kuchnie i szafy na wymiar z montażem, produkowane w polskich stolarniach, montowane własną ekipą w Hadze i okolicy.

**Dlaczego akurat to.** Z badań wyszło jednoznacznie: na gotowych meblach katalogowych (kanapy, łóżka, szafy z paczki) marża jest mała, bo ten sam model w Holandii kosztuje tylko 15–27% więcej niż w Polsce, a co najmniej sześć polskich sklepów już wozi je z darmową dostawą. Zarobek jest na zabudowie na wymiar z montażem: kuchnia kosztuje klienta w Polsce ok. 740–795 € za metr, a w Holandii 1 200–3 500 € za metr plus montaż.

**Pozycjonowanie na rynku.** Nowoczesne kuchnie z ukrytą przestrzenią: narożniki wysuwane, cargo, windy w szafkach górnych, szuflady w cokole, fronty bezuchwytowe. Twoja decyzja, i dobra: te mechanizmy mają widoczny ruch, więc same się nagrywają i łatwo je sprzedać w internecie.

**Skąd towar.** Stolarnie przy granicy niemieckiej, ok. 830–850 km od Hagi. Wschód Polski jest tańszy tylko o 1–7%, a dodatkowe paliwo to 260–285 € na kurs, więc się nie opłaca. Mam listę 57 firm od Szczecina po Zgorzelec.

**Ceny dla klienta (wstępne).** Kuchnia: Essential od 1 100 €/m, Signature od 2 500 €/m, Atelier na wycenę. Szafa: 950 / 1 400 € za metr. Wszystko z VAT, dowozem i montażem, bez AGD. Zaliczka 15%, reszta po montażu. Termin jako cel: 4–6 tygodni.

**Zarobek (model, nie pomiar).** Przy czterech kursach w miesiącu i czterech drogich kuchniach: ok. 12 500 € do podziału, czyli ok. 3 100 € na wspólnika przed podatkiem. Przy czterech tanich: ok. 250 € na wspólnika. Stąd zasada: tanich kuchni nie wozimy osobno, tylko jako dokładkę do drogiej.

**Strona.** Zbudowana: 11 podstron w trzech językach (holenderski, polski, angielski), kalkulator ceny, formularz zapytania, katalog 16 rozwiązań z 51 modelami okuć. Buduje się bez błędów, sprawdzona w przeglądarce.

## 2. Czego NIE ustaliliśmy, choć mogło się tak wydawać

To są trzy realne dziury. Żadnej nie da się zamknąć ode mnie.

**Nie wybraliśmy żadnej fabryki.** Mam 57 kandydatów i gotowy tekst zapytania ofertowego. Nikt go jeszcze nie wysłał, więc nie ma ani jednej wyceny. Dopóki jej nie ma, wszystkie ceny zakupu w moich wyliczeniach to moje założenia, nie fakty.

**Nie pobrałem żadnych plików z fabryk.** W tej sesji zablokowane jest otwieranie stron producentów i hurtowni (blum.com, kesseboehmer.com, strony stolarni, polskie hurtownie). Mam tylko nazwy firm, które katalogi w ogóle publikują: Elprim Kuchnie, Stolkar, Euro-Stol (Poznań, fronty), Stylfront, Lacpol. Pliki trzeba pobrać ręcznie albo odblokować te adresy w ustawieniach sesji.

**Nie ma repozytorium na GitHubie.** Strona leży lokalnie i w kopii zapasowej w folderze `_backup-haagse-maatkeukens`. Nie mogę sam założyć repozytorium.

## 3. Plan rozbudowy strony

### Etap 1 — gotowe

11 podstron, trzy języki, kalkulator orientacyjnej ceny, formularz zapytania, katalog rozwiązań z filtrem, teksty prawne w wersji roboczej, przygotowanie pod SEO (tytuły, opisy, dane strukturalne, mapa strony).

### Etap 2 — zanim ruszy sprzedaż (1–2 tygodnie)

| Zadanie | Kto | Dlaczego |
|---|---|---|
| Repozytorium i wrzucenie strony | Ty zakładasz, ja wrzucam | bez tego praca ginie |
| Domena — **przeniesiona na koniec, patrz sekcja 6** | Ty | potrzebna do Google i do e-maili |
| Dane firmy: KvK, BTW, adres, telefon, e-mail | Ty | strona ma zaślepki, w stopce widnieje „dane firmy wkrótce" |
| Publikacja na Netlify | ja | darmowy hosting, działa od ręki |
| Formularz wysyłający e-mail | ja | dziś otwiera program pocztowy klienta, co gubi część zapytań |
| Teksty prawne do prawnika | Ty | dziś są oznaczone jako wersje robocze |

### Etap 3 — po pierwszych wycenach ze stolarni (2–4 tygodnie)

- Podmiana cen zakupu w modelu na prawdziwe, przeliczenie pakietów.
- Strona „Beslag & prijzen" z konkretnymi dopłatami za mechanizmy: ile kosztuje cargo, winda, narożnik. To podnosi wartość zamówienia, bo klient sam dokłada.
- Katalog rozwiązań rozbudowany o modele, których jeszcze nie ma: szuflada wewnętrzna, szafka pod zlewem, oświetlenie.
- Strona z materiałami: prawdziwe kolory frontów od wybranej stolarni zamiast moich ilustracji.

### Etap 4 — po pierwszych trzech realizacjach (1–2 miesiące)

- Strona „Projecten" ze zdjęciami własnych kuchni. To najmocniejszy element, jakiego dziś brakuje.
- Prawdziwe opinie z Google.
- Podstrony pod miasta: Den Haag, Rijswijk, Delft, Zoetermeer, Leiden, Wassenaar. Każda z własnym tytułem i treścią, nie kopią.
- Strona po polsku skierowana do Polonii: „kuchnia na wymiar bez bariery językowej".

### Etap 5 — rozwój (3–6 miesięcy)

- Konfigurator: klient składa kuchnię z modułów i widzi cenę.
- Rezerwacja terminu pomiaru w kalendarzu.
- Panel klienta: status zamówienia, rysunki, terminy.
- Wersja dla firm: zabudowy dla wynajmujących mieszkania i deweloperów, z cennikiem za metr.

## 4. Plan marketingowy

### Oś przekazu

Jedno zdanie: **kuchnia na wymiar z ukrytą przestrzenią, zrobiona w Polsce, zmontowana przez naszą ekipę z Hagi, w cenie z montażem.**

Trzy argumenty, których konkurencja nie ma naraz:
1. Na wymiar, a nie z modułów, więc wchodzi w każdą wnękę i skos.
2. Termin 4–6 tygodni zamiast 8–12 u dużych sieci.
3. Jedna ekipa od pomiaru do montażu, cena z dowozem i montażem.

### Dlaczego mechanizmy są trzonem marketingu

Klient nie kupi „płyty 18 mm". Kupi to, że róg szafki wyjeżdża, a kosz zjeżdża z góry do ręki. Te mechanizmy mają widoczny ruch, więc nadają się na krótkie filmy pionowe. Z badań: iMove i VS TOP Down dają 340 mm widocznego zjazdu, AVENTOS HF najwięcej ruchu mechanicznego.

Jedna uwaga techniczna z badań, ważna przy nagrywaniu: sprzedawcy ostrzegają, że pustą windę do szafki górnej ciągnie się z wyraźnym oporem. Na filmie musi być widoczna ręka, która ją prowadzi, inaczej to wygląda nieprawdziwie.

### Kanały, w kolejności uruchamiania

| Kolejność | Kanał | Co robimy | Koszt |
|---|---|---|---|
| 1 | Google Business Profile | wizytówka firmy z Hagi, zdjęcia, godziny, prośba o opinię po każdej realizacji | 0 € |
| 2 | Marktplaats | ogłoszenia „keuken op maat" i „inbouwkast op maat" z linkiem do kalkulatora | kilkadziesiąt € miesięcznie |
| 3 | Grupy polonijne na Facebooku | nie reklama, tylko odpowiadanie na pytania o kuchnie i remonty | 0 € |
| 4 | Instagram i TikTok | jeden film tygodniowo: jeden mechanizm, 15–20 sekund, bez gadania | 0 € |
| 5 | Google Ads | dopiero gdy strona ma opinie i zdjęcia; hasła typu „keuken op maat Den Haag" | 300–500 € miesięcznie |
| 6 | Polecenia | rabat dla klienta, który przyprowadzi następnego | z marży |

### Pierwsze trzy miesiące

**Miesiąc 1.** Wyceny z 3–5 stolarni. Strona w internecie z prawdziwymi danymi. Wizytówka Google. Pierwsza realizacja u kogoś znajomego, choćby po kosztach, żeby mieć zdjęcia i opinię.

**Miesiąc 2.** Zdjęcia i film z pierwszej realizacji na stronę i do mediów. Ogłoszenia na Marktplaats. Cel: 2–3 zlecenia.

**Miesiąc 3.** Trzy opinie w Google. Podstrony pod miasta. Start reklam Google. Cel: 4–5 zleceń, czyli próg rentowności.

### Czego nie robimy

- Nie wrzucamy cudzych zdjęć jako swoich realizacji. Strona jest zbudowana tak, że dopóki nie ma własnych zdjęć, pokazuje rysunki techniczne z podpisem, że to ilustracje.
- Nie piszemy „20 lat doświadczenia" ani „500 kuchni". Nie mamy tego.
- Nie obiecujemy terminu jako gwarancji, tylko jako cel.
- Nie reklamujemy się jako dealer Blum czy Kesseböhmer. Nazwy okuć podajemy jako opis zastosowanych mechanizmów, nic więcej.

## 5. Co blokuje start, w kolejności ważności

1. **Wyceny ze stolarni.** Bez nich nie wiemy, czy ten biznes zarabia 250 €, czy 3 100 € na wspólnika. Tekst zapytania jest gotowy w `reports/Haagse Maatkeukens plan strony i oferty.md`, lista 57 firm w `research_notes/Stolarnie przy granicy i ceny regionalne/`.
2. **Repozytorium i domena.** Bez tego strona nie istnieje w internecie.
3. **Dane firmy.** KvK, BTW, telefon, e-mail, adres.
4. **Pierwsza realizacja.** Bez zdjęć i opinii reklama nie ma czego pokazać.
5. **Rozmowa z doradcą podatkowym.** VAT przy sprzedaży z montażem w Holandii, forma firmy dla czterech wspólników.

## 6. Domena — na sam koniec (decyzja z 29.11.2026)

**Decyzja właściciela:** domenę kupujemy dopiero wtedy, gdy strona będzie skończona. Do tego czasu rozbudowujemy stronę i pokazujemy ją jako podgląd w przeglądarce, bez własnego adresu.

Co to oznacza w praktyce:
- Domena nie blokuje rozbudowy strony ani konfiguratora.
- **Domena blokuje maile do fabryk**, bo w każdym jest link do strony. Jeśli maile mają wyjść wcześniej, trzeba wrócić do tej decyzji albo wysłać je z linkiem do podglądu.
- Przy zakupie podmienić `example.com` w trzech miejscach: `src/content/company.ts` (`siteUrl`), `public/sitemap.xml`, `public/robots.txt`, a także sprawdzić `index.html`.
- Kandydat roboczy: `haagsemaatkeukens.nl` — **dostępność nie sprawdzona**, a nazwa firmy też nie jest jeszcze ustalona.

