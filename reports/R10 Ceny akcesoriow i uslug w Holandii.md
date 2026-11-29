# Ceny akcesoriów i usług w Holandii — dane do kalkulatora

**Raport R10 · 29.11.2026 · status: aktualny — dane w większości [SE], patrz zastrzeżenie**

---

## ⚠️ Zastrzeżenie o jakości danych

Z 226 faktów w notatkach **225 jest oznaczonych [SE]** (z wyników wyszukiwania), **1 jako [VP]**. Nie udało się odczytać bezpośrednio żadnej strony z cenami, bo strony producentów (Blum, Hettich, Kesseböhmer, Häfele, Grass, Peka, Vauth-Sagel) cen nie publikują, a dystrybutorzy mają je za loginem.

Agent poprosił o dopuszczenie 20 hostów (werkspot.nl, denhaag.nl, belastingdienst.nl, polvo.nl, vanhoecke.nl, hornbach.nl, bol.com i in.) — **prośba została odrzucona.** Nie ponawiam jej.

**82 pozycje to uczciwe „nie ustalono". Nic nie zostało wymyślone.**

Szczegóły: `research_notes/ceny-akcesoria-uslugi-nl/notatki.md`, 824 linie.

---

## 1. 🔴 VAT — nasze założenie było BŁĘDNE

**W Holandii NIE MA obniżonego VAT na montaż kuchni. Obowiązuje 21%.**

Obniżone 9% dotyczy zamkniętej listy robót przy mieszkaniach starszych niż 2 lata: malowanie, tynkowanie, tapetowanie, izolacja (robocizna), sprzątanie. Źródła fachowe piszą wprost: *„keuken plaatsen valt niet onder 9%"* (Jongbloed Fiscaal Juristen, NOA, belastingonline).

### Ile to nas kosztuje

Zakładaliśmy polską logikę (8% na montaż w budownictwie mieszkaniowym). Przy kuchni za 12 000 € netto różnica między 8% a 21% to **1 560 € na jedno zlecenie.**

Przy czterech kuchniach miesięcznie to **~6 240 € miesięcznie**, czyli ~75 000 € rocznie różnicy w tym, ile zostaje nam w kieszeni przy tej samej cenie dla klienta. To nie jest drobna korekta — to przelicza cały biznesplan.

### Co z tym zrobić

1. **Na stronie nie ma błędu.** Sprawdziłem: strona nigdzie nie podaje stawki VAT, pisze tylko „inclusief btw" (w 8 miejscach). Czyli nie trzeba nic poprawiać w tekstach.
2. **Ale marża w naszych wyliczeniach jest zawyżona.** Trzeba przeliczyć cały rachunek opłacalności z R2 przy 21%.
3. **To wymaga weryfikacji na belastingdienst.nl** — hostu nie dopuszczono, więc to jest do sprawdzenia poza tą sesją. **Nie podejmuj decyzji cenowych, dopóki tego nie potwierdzisz u źródła albo u holenderskiego księgowego.** Uwaga: strony SEO sugerujące szerokie 9% „na renowacje" są nieaktualne i właśnie one wprowadziły mnie w błąd.

---

## 2. 🟠 Rynek holenderski nie wycenia montażu za metr bieżący

To uderza w nasz model cenowy. Dziś strona podaje ceny **za metr bieżący, z VAT i montażem** (Essential 1 100 €/mb, Signature 2 500 €/mb, szafy 950/1 400 €/mb).

Tymczasem w Holandii:
- montaż kuchni to **ryczałt**: 450–1 000 € sama robocizna, 700–2 500 € za montaż nowej kuchni (Werkspot)
- jedyne pozycje liczone **per metr** to blat kamienny i keukenachterwand (75–150 €/mb)
- sieciowe firmy publikują **ceny całkowite „vanaf"**: Mandemakers 7 500 €, Keukendeco 7 749 €, Duumaa 14 500 € z montażem

**Wniosek dla konfiguratora: nie budować go na „cenie za metr montażu".** Metr bieżący może zostać jako jednostka dla samej zabudowy, ale montaż, demontaż i wywóz muszą być pozycjami ryczałtowymi. Inaczej nasza oferta będzie wyglądać dziwnie dla Holendra, który porównuje ją z konkurencją.

---

## 3. Grofvuil w Hadze — nie rozwiązuje problemu wywozu

Sprawdzałem to, bo liczyłem na darmowy odbiór i prawie czysty zysk na tej usłudze. **Nie wychodzi.**

HMS odbiera grofvuil bezpłatnie na afspraak (tel. 14070), **ale**:
- tylko dla zameldowanych mieszkańców
- **wyłączone: „bouwmateriaal, grond en chemisch afval"** — czyli gruz, płytki i stary blat to płatny bouwafval

Ceny kontenerów:

| | brutto |
|---|---|
| kontener 6 m³ bouwafval | 372 – 449 € |
| kontener puin (sam gruz) | 169 – 232 € |

**Segregacja daje oszczędność 150–250 € na zlecenie** — warto to robić i warto to klientowi powiedzieć. Ale koszt nie spada do zera.

Werkspot wycenia demontaż + wywóz na **450–850 €**, więc marża jest, tylko mniejsza, niż liczyłem.

---

## 4. 🔴 Gaz — bariera prawna, nie tylko techniczna

Od 1.04.2023 w NL obowiązuje certyfikacja CO: **BRL 6000-25 / BRL K25000**, roczna kontrola; monter musi mieć **Bewijs van Vakmanschap CO** (ważne 5 lat).

Praca bez certyfikatu jest karalna — **i właściciel, który zleci niecertyfikowanej firmie, też jest w naruszeniu.**

**Decyzja: gaz wyłączyć z oferty albo wyłącznie jako podzlecenie certyfikowanemu instalatorowi.**

Dobra wiadomość: strona **już to tak opisuje** — w czterech miejscach pisze, że przyłącze gazowe wykonuje zawsze `erkend installateur`, nie my. Czyli tu nic nie trzeba poprawiać, a teraz wiemy, że to nie była ostrożność, a wymóg prawny.

Zastrzeżenie: to nie jest porada prawna. Do potwierdzenia u Techniek Nederland / ACM.

---

## 5. Czego NIE da się sprzedać — pomiar i projekt 3D

**U wszystkich konkurentów pomiar i projekt 3D są darmowe.** Bemmel & Kroon, Keukenconcurrent, Mandemakers, Keukendeco — „inmeten is altijd gratis".

Czyli to nie jest pozycja w kalkulatorze, tylko **hook**: coś, co dajemy darmo, żeby wejść do domu klienta. Strona już tak to opisuje („gratis inmeten") — zgodnie z rynkiem.

---

## 6. 🟢 Dwie realne luki rynkowe

To są miejsca, w których możemy wygrać.

### A. Gwarancja — zerowy koszt krańcowy

Rozrzut u konkurencji jest ogromny:

| Firma | Gwarancja |
|---|---|
| Keukenconcurrent | **6 miesięcy** |
| IKEA METOD | 5 lat |
| Bemmel & Kroon | **10 lat** |

**To najtańszy sposób na przebicie oferty.** Dając 5 lat na zabudowę, nie ponosimy prawie żadnego kosztu (okucia Blum i tak mają gwarancję producenta), a w ofercie wyglądamy lepiej od sieciówki, która daje 6 miesięcy.

Dziś strona mówi tylko o „gwarancji ustawowej", bez liczby. **To jest do zmiany — ale dopiero gdy będziemy pewni, że fabryka da nam swoją gwarancję na tyle lat.** Nie obiecujmy 5 lat, nie mając tego od dostawcy na piśmie.

### B. Demontaż + wywóz — nikt tego nie reklamuje z ceną

Nie udało się potwierdzić, żeby którakolwiek z 8 sprawdzonych firm reklamowała demontaż i wywóz z podaną ceną. A klient musi to jakoś rozwiązać, i Werkspot wycenia to na 450–850 €.

**To nasza pozycja: jawna cena za „zabieramy starą kuchnię".** Nasz koszt to kontener 169–449 € plus robocizna, czyli jest z czego brać marżę, a klient dostaje rzecz, której konkurencja mu nie oferuje wprost.

### C. Sam kalkulator też jest luką

Firmy sieciowe publikują „vanaf", ale **wszyscy lokalni gracze w Hadze — Bemmel & Kroon, bulthaup, Made By Merlin, Eke Meubels, Nederhout — nie publikują ŻADNYCH cen.**

Czyli kalkulator z konkretną liczbą na stronie byłby w Hadze wyróżnikiem. To potwierdza, że warto go zbudować.

---

## 7. Ceny ustalone twardo — do kalkulatora

Uwaga: ceny z demos-trade.eu to **B2B czeskie/UE, nie holenderskie** — traktować jako rząd wielkości, nie jako naszą cenę zakupu.

| Pozycja | Cena | Uwaga |
|---|---|---|
| **Kesseböhmer LeMans II 450 mm** | 424,87 € netto / 514,09 € brutto | najdroższa pozycja → najlepszy kandydat na płatną opcję premium |
| **Hettich ArciTech szuflada 94/450/40 kg** | 62,33 € netto | realna tańsza alternatywa dla LEGRABOX → wariant „standard" vs Blum „premium" |
| **Blum AVENTOS HF top (22F2500)** | 61,55 € netto | |
| Kosz segregacyjny 3-komorowy | 120–160 € brutto | BLANCO Flexon II 80/3 = 158 € |
| **LED z czujnikiem ruchu** | **20–70 € brutto** | **najtańsza pozycja „wow"** — duży efekt, mały koszt |
| Blum ORGA-LINE wkład | 129 € brutto | |
| Blum AMBIA-LINE ramka | 59,18 € brutto | |
| Apothekerskast 30 cm gotowa | 219–269 € brutto | benchmark: tyle klient zapłaci sam w sklepie |

### Stawki usługowe

| | netto / godz. |
|---|---|
| keukenmonteur ZZP | **45–55 €** (senior do 95) |
| loodgieter (hydraulik) | 45–85 € |
| elektricien | 40–85 € |

**Ostrzeżenie:** w wynikach pojawiła się stawka 17,82 €/godz. z portalu pracy — **to płaca pracownicza, nie stawka usługowa.** Nie wolno jej użyć do kalkulacji ceny dla klienta.

### Blaty

| | |
|---|---|
| montaż samego blatu | 150–350 € netto |
| all-in kompozyt | 150–600 €/mb |
| all-in granit | 470–840 €/mb brutto |
| wycięcie pod zlew | 50–120 € |

---

## 8. Czego nie ustalono — i dlaczego to blokuje kalkulator

**Brak ceny zakupu dla:** Blum LEGRABOX, TANDEMBOX, AVENTOS HK/HL, CLIP top BLUMOTION, SERVO-DRIVE jako zestawu, TIP-ON; Kesseböhmer Magic Corner, DISPENSA; Hettich Quadro, Sensys, Wingline, TopLine; OrgaTray; podnoszone blaty i mechanizmy stołów.

Powód jest systemowy, nie techniczny: **Van Hoecke, Polvo, beslag.nl, kastenman.nl, gotveco.nl, Dekker Zevenhuizen i beschlaege.net to dystrybutorzy B2B z cenami za loginem.** Nie publikują ich nigdzie publicznie i żadne wyszukiwanie tego nie obejdzie.

### Co to znaczy

**Kolumna „koszt naszego zakupu" w kalkulatorze wymaga otwarcia kont B2B u dystrybutorów.** To nie jest zadanie dla agenta ani dla przeglądarki — to telefon i rejestracja firmy. Priorytet:

1. **Van Hoecke** (Zaltbommel) — dystrybutor Blum w Beneluksie, czyli nasz główny dostawca „wow"
2. **Polvo B.V.** — Hettich
3. jeden lokalny hurtownik na drobnicę (uchwyty, LED, kosze)

Do rejestracji potrzebny będzie **KvK i numer BTW** — czyli to kolejna rzecz, która czeka na założenie firmy.

---

## 9. Co z tego wchodzi do konfiguratora od razu

Pozycje, przy których mamy wystarczające dane, żeby pokazać cenę już teraz (z etykietą „indicatief"):

- LED z czujnikiem ruchu
- kosz segregacyjny
- wkłady i przegrody do szuflad
- demontaż starej kuchni (ryczałt)
- wywóz i utylizacja (ryczałt, z segregacją)
- blat kompozytowy / granit (za metr)
- wycięcie pod zlew

Pozycje, które zostają jako **„op aanvraag"** do otwarcia kont B2B: cała reszta mechanizmów Blum, Hettich i Kesseböhmer — czyli niestety dokładnie te, na których chcemy budować przekaz marketingowy.

**To jest w porządku i tak to zostawiamy.** Mechanizm `null` → „na zapytanie" już w kodzie działa (`pricing.ts`). Lepiej napisać „na zapytanie" niż wstawić wymyśloną cenę, której potem nie dowieziemy.

---

*Źródło: `research_notes/ceny-akcesoria-uslugi-nl/notatki.md`. Stan prawny (VAT, certyfikacja CO, gwarancja) opisany jako stan rynkowy i wymaga potwierdzenia u źródła — to nie jest porada prawna.*
