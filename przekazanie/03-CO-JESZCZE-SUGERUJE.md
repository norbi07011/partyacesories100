# Co jeszcze sugeruję — do zapytania właściciela, nie do zrobienia z automatu

**Claude: to są pomysły, nie zadania.** Każdy z nich zapytaj osobno, w odpowiednim momencie, w formacie z punktu 2 instrukcji projektu (opcje + rekomendacja + pytanie). **Nie rób żadnego z nich bez zgody.** Przy każdym jest napisane, kiedy to ma sens poruszyć.

---

## A. Rzeczy, które mogą zarobić pieniądze

### A1. Jawna cena za „zabieramy starą kuchnię"
**Kiedy:** przy budowie konfiguratora.
Nie udało się potwierdzić, żeby którakolwiek z 8 sprawdzonych firm w Hadze reklamowała demontaż i wywóz z podaną ceną. A klient musi to jakoś rozwiązać — Werkspot wycenia na 450–850 €. Nasz koszt to kontener 169–449 € plus robocizna.
**Pytanie do właściciela:** wstawiamy to jako jawną pozycję w kalkulatorze, czy trzymamy „do wyceny indywidualnej"?

### A2. Dłuższa gwarancja jako broń
**Kiedy:** po otrzymaniu warunków od fabryki.
Konkurencja: Keukenconcurrent 6 miesięcy, IKEA METOD 5 lat, Bemmel & Kroon 10 lat. Koszt krańcowy prawie zerowy — okucia Blum i tak mają gwarancję producenta.
**Ostrzeżenie:** nie obiecywać nic, czego fabryka nam nie da na piśmie.
**Pytanie:** ile lat deklarujemy, gdy będziemy znać warunki dostawcy?

### A3. Korporacje mieszkaniowe jako klient hurtowy
**Kiedy:** nie teraz. Po pierwszych 10–20 realizacjach.
~30% Hagi to najem socjalny. Staedion ~44 tys. mieszkań, Haag Wonen ~22,2 tys., Hof Wonen ~21 tys. Tam kuchnie wymienia korporacja, nie lokator. Ich standard: blok 180 cm + 3 szafki górne. Inny model sprzedaży, inne terminy płatności, wymagania formalne (np. blat na sklejce wodoodpornej 40 mm).
**Pytanie:** chcemy w tę stronę iść, czy zostajemy przy klientach prywatnych?

### A4. Montaż bez sprzedaży mebli
**Kiedy:** jeśli pierwsze miesiące będą chude.
Trzech z nas składa meble. Montaż kuchni kupionej przez klienta w IKEA czy Keukenconcurrent to szybka gotówka bez transportu i bez ryzyka towaru. Stawka ZZP montera w NL: 45–55 €/godz. netto.
**Pytanie:** traktujemy to jako poduszkę finansową na start, czy to rozmywa nam markę?

---

## B. Rzeczy, które warto zbudować na stronie

### B1. Strona dla każdego systemu osobno
**Kiedy:** po konfiguratorze.
Mamy 89 systemów okuć. Dzisiaj są tylko kartami na liście. Każdy mógłby mieć własny adres, opis, animowany diagram i listę „pasuje do tych modeli" — **czyli 89 stron, na które ktoś może trafić z Google.** To najtańsze SEO, jakie mamy.
**Pytanie:** robimy to, i czy po holendersku od razu, czy najpierw jedna wersja?

### B2. Zapisywanie konfiguracji w adresie URL
**Kiedy:** razem z konfiguratorem.
Klient składa kuchnię, kopiuje link, wysyła żonie albo nam na WhatsApp. Zero kosztu, duża wygoda, i my dostajemy gotową specyfikację.
**Pytanie:** tylko URL, czy też zapis u nas z możliwością powrotu?

### B3. Pola pomiarowe do zbierania własnych danych
**Kiedy:** przed pierwszym montażem.
**To moja najmocniejsza sugestia z całej listy.** Nie udało się ustalić rzeczywistego rozkładu długości ścian kuchennych w Holandii ani udziału układów — tych danych nie ma publicznie. Ale **my je wygenerujemy sami**: jeśli przy każdym pomiarze zapiszemy typ budynku, rok, długość ściany, układ i wysokość sufitu, to po 50–100 montażach będziemy mieć dane lepsze niż ktokolwiek na rynku. **Tego konkurencja nie skopiuje.**
**Pytanie:** wpisujemy te pola do formularza pomiarowego od pierwszej kuchni?

### B4. Dwa poziomy okuć w konfiguratorze
**Kiedy:** przy wycenie konfiguratora.
Hettich ArciTech szuflada 62,33 € netto vs Blum LEGRABOX (cena nieznana, wyraźnie wyżej). To naturalny podział „standard" / „premium" — klient sam wybiera, a my mamy dwa poziomy marży zamiast jednego.
**Pytanie:** dwa poziomy, trzy, czy jeden z dopłatami za pojedyncze pozycje?

### B5. LED z czujnikiem ruchu jako efekt „wow" za małe pieniądze
**Kiedy:** przy ustalaniu pakietów.
20–70 € brutto zakupu. Najtańsza rzecz, która robi na kliencie duże wrażenie przy prezentacji.
**Pytanie:** wrzucamy to w standard każdego pakietu jako wyróżnik, czy sprzedajemy jako dopłatę?

---

## C. Rzeczy techniczne, o które warto zapytać

### C1. Formularz na serwerze zamiast `mailto:`
**Kiedy:** przy stawianiu strony.
Dziś formularz otwiera program pocztowy klienta. Na telefonie to gubi część zapytań. Netlify Forms załatwia to prawie bez pracy.
**Pytanie:** włączamy od razu, czy zostaje `mailto:` do pierwszych klientów?

### C2. Analityka
**Kiedy:** przy stawianiu strony.
Dziś nie wiemy nic o ruchu. Plausible albo Umami są lżejsze i czystsze pod RODO niż Google Analytics.
**Pytanie:** która, i czy w ogóle teraz?

### C3. Render 3D modeli zamiast zdjęć
**Kiedy:** jeśli brak zdjęć zacznie przeszkadzać przed pierwszą realizacją.
Nie mamy zdjęć i nie wolno nam używać cudzych. Alternatywa: zbudować modele 3D i wyrenderować. Robota, ale materiał jest wtedy nasz i można go używać wszędzie.
**Pytanie:** warto w to wchodzić, czy czekamy na zdjęcia pierwszej realizacji?

### C4. Teksty prawne do sprawdzenia
**Kiedy:** przed uruchomieniem strony dla klientów.
`/privacy` i `/algemene-voorwaarden` są wersjami roboczymi, oznaczonymi na stronie jako „concept" i wyłączonymi z indeksowania. Przed pierwszym klientem powinien je zobaczyć ktoś, kto zna holenderskie prawo.
**Pytanie:** szukamy kogoś, czy zostawiamy jako „concept" do czasu rejestracji firmy?

---

## D. Pytania, których nie da się rozstrzygnąć bez właściciela

Te zadaj wprost, bo blokują pracę:

1. **Nazwa repozytorium dla strony** i czy prywatne.
2. **Domena** — jaka, i czy już kupiona.
3. **Nazwa firmy do rejestracji**, forma prawna (V.O.F. przy czterech wspólnikach? B.V.?), i kiedy rejestracja.
4. **Czy podłączamy konektor Gmail**, żeby wysyłać maile do fabryk.
5. **Która fabryka na start** — po dokończeniu porównania. Moja wstępna rekomendacja: **4stol na korpusy** (najtaniej, ceny w euro, nie jest konkurentem) + **Euro-Stol na fronty** (prawdziwa produkcja na wymiar), a **Stolkar jako cel docelowy**, jeśli ich ceny okażą się rozsądne — bo mają najlepsze mechanizmy i jako jedyni obiecują partnerom zdjęcia.
6. **Czy wchodzimy w gaz** — w NL wymaga certyfikatu CO i praca bez niego jest karalna, też dla zlecającego. Rekomendacja: wyłączyć z oferty albo tylko jako podzlecenie.

---

## E. Czego NIE sugeruję, i dlaczego

Żeby nikt nie tracił na to czasu:

- **Szukania hurtowych cen Blum/Hettich w internecie.** Nie ma ich nigdzie publicznie. Van Hoecke, Polvo, beslag.nl i reszta to dystrybutorzy z cenami za loginem. Jedyna droga: KvK + BTW → konto B2B. Żadne narzędzie tego nie obejdzie.
- **Reklam przed uruchomieniem strony.** Nie ma czego reklamować.
- **Galerii realizacji z cudzymi zdjęciami.** Lepiej napisać „pierwsze realizacje wkrótce".
- **Katalogowych mebli jako głównego produktu.** Sprawdzone, marża 11–30% jest za cienka.
- **Fabryk ze wschodu Polski.** 1–7% taniej, ale 260–285 € więcej paliwa na kurs.
