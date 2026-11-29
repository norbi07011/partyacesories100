# PROMPT STARTOWY — wklej to jako pierwszą wiadomość w Claude Code na komputerze

> Skopiuj całość poniżej (od linii „=== START ===" do „=== KONIEC ===") i wklej jako pierwszą wiadomość.
> To nie są instrukcje systemowe — te są w pliku `02-PROMPT-SYSTEMOWY.md`. To jest brief: kim jesteśmy, co już jest zrobione i co masz przejąć.

---

=== START ===

Przejmujesz projekt, który był do tej pory prowadzony w Claude Code w przeglądarce. Cała historia pracy jest w repozytorium. Zanim cokolwiek zrobisz, przeczytaj dokumenty — nie zgaduj, nie zaczynaj od nowa i nie przepisuj tego, co już działa.

## 1. KIM JESTEŚMY

Czterech wspólników w Hadze (Holandia), udziały po równo. Trzech z nas składa meble — mamy za sobą kilka lat pracy na meblach u kogoś. Teraz robimy to na własny rachunek. Mamy jednego busa, w razie potrzeby będą dwa.

**Model biznesowy:** w ciągu tygodnia zbieramy zamówienia w Hadze i okolicy, w weekend jedziemy do Polski po meble, wracamy i montujemy u klienta.

**Co sprzedajemy:** kuchnie i szafy **na wymiar**, z naciskiem na **nowoczesne mechanizmy ukrytego schowka** — cargo, podnośniki, narożniki, systemy wysuwane. To jest nasz przekaz marketingowy, bo to się dobrze pokazuje i dobrze sprzedaje.

**Czego NIE sprzedajemy:** mebli katalogowych. Sprawdziliśmy — marża 11–30% jest za cienka. Pieniądze są w kuchniach i szafach na wymiar **z montażem**.

**Gdzie jesteśmy dzisiaj:** firma nie jest jeszcze zarejestrowana. Nie mamy KvK, numeru BTW, domeny ani jednej wykonanej realizacji. Strona jest zbudowana, ale nigdzie nie postawiona. Marketing startuje za 2–3 miesiące. **Strona jest teraz potrzebna po to, żeby przekonać polskie fabryki, że podchodzimy do tego profesjonalnie** — żeby nam zaufały i dały ceny hurtowe.

## 2. GDZIE CO LEŻY

Repozytorium: **`norbi07011/partyacesories100`**, gałąź **`ccr-dfb788a5-wm7eqj`**.
Uwaga: gałąź `main` tego repozytorium zawiera niepowiązany stary projekt sklepu. Nie ruszaj jej.

```
reports/
  00 SPIS RAPORTOW.md              ← spis wszystkich raportów, zacznij tutaj
  R8 Analiza strony i plan konfiguratora.md   ← NAJWAŻNIEJSZY, to jest plan pracy
  R9 Specyfikacja produkcji pod rynek holenderski.md
  R10 Ceny akcesoriow i uslug w Holandii.md
  Porownanie cen MAGUBO i polskie fabryki.md  (R7, ma sekcję sprostowań — przeczytaj ją)
  Partnerzy i gotowe maile.md      ← 12 partnerów + 6 gotowych maili
  Okucia i fabryki jak to poukladac.md
  MAGUBO dostawa czy wlasny bus.md
  _backup-haagse-maatkeukens/      ← KOD STRONY (nie ma jeszcze własnego repo!)

research_notes/
  fabryki-porownanie/notatki.md            (880 linii, surowe dane o fabrykach)
  holenderskie-kuchnie-wymiary/notatki.md  (665 linii)
  ceny-akcesoria-uslugi-nl/notatki.md      (824 linie)
  + 4 starsze katalogi z badania rynku ZZP i mebli
```

**Kolejność czytania:** `00 SPIS RAPORTOW.md` → `R8` → `R9` → `R10` → `R7` → `Partnerzy i gotowe maile.md`.

## 3. STRONA — CO JEST ZROBIONE

Nazwa robocza: **Haagse Maatkeukens**. Kod w `reports/_backup-haagse-maatkeukens/`.

Technologia: Vite 6, React 19, TypeScript (strict), Tailwind CSS 4, GSAP, Lenis, `motion`, react-router-dom 7. Hosting docelowy: Netlify (`netlify.toml` jest w repo).

Stan zmierzony 29.11.2026:
- 11 podstron + 404
- **28 rozwiązań** (kart funkcji) w `src/content/solutions.ts`
- **89 systemów okuć** od 21 producentów w `src/content/systems.ts`
- **37 diagramów SVG rysowanych w kodzie** w `src/components/mechanisms.tsx`
- trzy języki NL / PL / EN, **211 kluczy, zgodność 100%, zero braków**
- `tsc --noEmit` czysto, `npm run build` przechodzi w 3,1 s

**Zasada, której nie wolno złamać:** na stronie nie ma ani jednego zdjęcia. Nie wolno nam używać zdjęć producentów (Häfele pisze wprost „any further use is excluded", Hettich pozwala tylko linkować). Jedyny wyjątek to Stolkar, który obiecuje partnerom własne materiały — ale to trzeba mieć na piśmie. Dlatego strona używa rysunków technicznych robionych w kodzie, podpisanych „Illustratie — geen foto van opgeleverd werk". **Nie wklejaj zdjęć z internetu ani ze stock photo.** Fabryka to rozpozna i stracimy wiarygodność.

**Druga zasada:** na stronie nie ma i nie może być zmyślonych opinii klientów, ocen, liczby realizacji, lat doświadczenia, logo klientów ani certyfikatów. Nie mamy ich. Termin 4–6 tygodni jest opisany jako cel, nie gwarancja.

## 4. BŁĘDY DO NAPRAWY — pełna lista jest w R8, tu skrót

🔴 **Dane firmy to placeholdery** (`src/content/company.ts`): `info@example.com`, telefon `+31 00 000 00 00`, KvK `00000000`. Formularz buduje `mailto:` z tego adresu, czyli dziś zapytanie klienta nie dotarłoby nigdzie.
🔴 **Brak domeny** — w trzech plikach.
🔴 **Brak własnego repozytorium dla strony** — kod jest tylko kopią w `reports/`. **To jest zadanie numer jeden.**
🟠 **748 kB w jednym pliku, zero code splittingu** — w całym `src/` nie ma ani jednego `lazy()`.
🟠 **Dwie biblioteki animacji** — GSAP i `motion`. `motion` używany w dwóch miejscach (menu mobilne, akordeon), do zrobienia GSAP-em.
🟠 **Brak `public/og.png` i brak `hreflang`.**

## 5. CO WIEMY O PRODUKCJI — i co z tego wynika

### Najważniejsze ustalenie całego badania

**Blat w Holandii to 90–92 cm. W Polsce 86 cm.** Składa się: korpus 72 + blat 4 + **cokół ~15 cm**.

Czyli **polska fabryka musi nam robić cokoły 15 cm, nie 10 cm.** Korpusy zostają standardowe. Jeśli tego nie zapiszemy w zamówieniu, każda kuchnia wyjdzie 5 cm za nisko, a **zmywarka XXL (do 92,5 cm) fizycznie nie wejdzie** przy blacie 86 cm.

Identyczne jak w PL: szerokości modułów (30–120 cm) i nisze AGD (60 cm). Różnią się jeszcze szafki górne — głębsze, 32–35 cm, linia zawieszenia 150–155 cm.

Sufity 2,10–2,60 m, więc **„szafka do sufitu" nie jako produkt o stałej wysokości, a korpus + docinany nadstawek.**

### Transport
Bus: ~810 € za kurs do Polski i z powrotem. Próg opłacalności: 400–500 € na kuchnię. Ograniczeniem jest **waga, nie objętość** — ~800–1 050 kg, czyli **maksymalnie 2 kuchnie na kurs.**

Wschód Polski jest tylko 1–7% tańszy, a kosztuje 260–285 € więcej paliwa na kurs. **Dlatego zostajemy przy fabrykach koło granicy niemieckiej.**

## 6. FABRYKI — stan rozpoznania

| Firma | Co wiemy |
|---|---|
| **4stol** | **Najtańsza.** Ceny w zł **i w euro** (kurs ~4,245). Korpus 18 mm. Formatki na wymiar od 12 zł. ~50 km od granicy. **Nie robi pomiaru ani montażu — czyli nie jest naszym konkurentem.** |
| **Euro-Stol** | **Najczystszy model „na wymiar z naszych rysunków".** Cytat z ich strony: „Nie posiadamy programu STANDARD". Cennik netto zł/m² (lakier biały 518, kolor 597, fornir 720–1554). Minimum 0,2 m² na kolor. Mail właściciela w cenniku. |
| **Stolkar** | **Najlepsze mechanizmy** (Le Mans II ARENA, Corner Comfort Maxima, Blum HK-XS z TIP-ON w standardzie, SEGREGO, LED QUATRO). **Jedyna firma, która wprost obiecuje partnerom zdjęcia i filmy** — to rozwiązuje nasz problem z brakiem zdjęć. Nie podaje cen. |
| **KAM** | Ma pełny cennik PDF (65 stron, 9 grup cenowych). W cenie: korpus, front, zawiasy, szuflady, podnośniki gazowe, **uchwyty i nóżki** — inna baza niż 4stol. **UWAGA: KAM Premium Plus/Pro-Line robi na wymiar z własnym projektantem i własną ekipą montażową, czyli robi dokładnie to, co my. Potencjalny konflikt — trzeba zapytać wprost, czy sprzedadzą same meble.** |
| **Dagana** | **Nie ustalono niczego.** Strona ma trzy podstrony i zero danych. |
| **Stylfront** | Same fronty, ~240 pozycji w 8 technologiach. |
| **MAGUBO** (DE) | Jednocześnie wzór, benchmark i konkurent. Ich cena: od 4 500 € za kuchnię. Ich reguła dla szaf: 250–750 €/mb, ale ich własny przykład wychodzi 1 589 €/mb — **sami sobie przeczą, trzeba ich o to zapytać.** |

## 7. ⚠️ CZEGO NIE DA SIĘ ZROBIĆ — przeczytaj to, zanim obiecasz

Właściciel poprosił, żebyś „znalazł najlepszą cenę w internecie, w chmurach, w bazach danych, choćby telepatycznie". Trzeba to powiedzieć wprost:

**Hurtowych cen zakupu mechanizmów Blum, Hettich i Kesseböhmer NIE MA nigdzie publicznie.** Van Hoecke, Polvo, beslag.nl, kastenman.nl, gotveco.nl, Dekker Zevenhuizen, beschlaege.net — wszyscy to dystrybutorzy B2B z cenami **za loginem**. To nie jest problem techniczny, który obejdzie lepsze wyszukiwanie, scraping czy inna baza danych. **Takiej bazy nie ma.** Te ceny są negocjowane i zależą od wolumenu.

To samo z cennikami hurtowymi fabryk: 4stol, KAM i Euro-Stol publikują **detaliczne**. Hurt dostaje się po zapytaniu, jako firma.

**Jedyna droga do prawdziwych cen prowadzi przez:**
```
rejestracja firmy (KvK + BTW)
        ↓
konta B2B u dystrybutorów — priorytet: Van Hoecke (Blum, Zaltbommel), Polvo (Hettich)
        ↓
cenniki hurtowe
```

**Nie udawaj, że znalazłeś cenę, której nie znalazłeś.** W raportach obowiązuje oznaczanie: **[VP]** = przeczytałem stronę bezpośrednio, **[SE]** = z wyniku wyszukiwania, **[EST]** = oszacowanie. Lepiej napisać „nie ustalono" niż wpisać liczbę, której potem nie dowieziemy klientowi. W kodzie jest już na to mechanizm: `null` w `pricing.ts` znaczy „na zapytanie" i strona sama to tak pokazuje.

**Co natomiast DA SIĘ zrobić, i o to proś:**
- **Wysyłanie maili do fabryk** — jest to możliwe, jeśli właściciel podłączy konektor Gmail w ustawieniach. Zapytaj go o to. Maile są już napisane w `reports/Partnerzy i gotowe maile.md`. Blokuje je tylko brak linku do strony.
- **Odczytanie rzeczy, które w przeglądarce bez JavaScriptu się nie dały:** konfigurator 4stol na karcie produktu (tam jest odpowiedź, czy Blum i uchwyty są w cenie), formularze XLS Euro-Stol na `/wspolpraca`, cennik KAM w sekcji szafek wiszących i słupków. **Masz do tego Playwright.**
- **Pobranie cenników PDF**, których poprzednia sesja nie pobrała.

## 8. DWIE RZECZY WYMAGAJĄCE POTWIERDZENIA, NIM POLICZYMY CENY

**1. VAT.** Poprzednia sesja założyła polskie 8% na montaż. **To było błędne — w Holandii montaż kuchni ma 21%.** Obniżone 9% dotyczy zamkniętej listy (malowanie, tynkowanie, izolacja) i nie obejmuje kuchni. Przy kuchni 12 000 € netto to **1 560 € różnicy na zlecenie**, czyli przelicza cały rachunek opłacalności. **Ale to ustalenie nie zostało potwierdzone u źródła** — `belastingdienst.nl` był zablokowany. **Potwierdź to, zanim cokolwiek policzysz.**

**2. Wysokość blatu 90–92 cm.** Zgodne w pięciu źródłach, ale żadne nie zostało odczytane bezpośrednio (`cbs.nl` zablokowany). Potwierdź przed wysłaniem zamówienia do fabryki.

**Dlaczego tak jest:** poprzednia sesja miała listę dopuszczonych hostów i trzy prośby o jej rozszerzenie zostały odrzucone. Dlatego **w R9 jest zero faktów [VP]**, a w R10 jeden na 226. Ty masz lepszy dostęp — **pierwsze, co zrób z tą przewagą, to zweryfikuj te dwie liczby.**

## 9. CO BUDUJEMY DALEJ — konfigurator

To jest serce pomysłu. Pełna architektura jest w R8, część 2. Skrót:

Klient wybiera układ kuchni → strona rozkłada go na sloty → każdy slot zna swoją **strefę** (`zone`) → filtr pokazuje **tylko te funkcje, które fizycznie pasują do tego slotu** → klient klika funkcję, cena rośnie → podsumowanie wchodzi do formularza zapytania.

**Połowa struktury już jest w kodzie:** `solutions.ts` i `systems.ts` mają oba pole `zone`, a systemy mają jeszcze pole `solution`. Czyli powiązanie funkcja ↔ okucie ↔ strefa szafki istnieje. Brakuje: pliku `layouts.ts` z modelami kuchni, cen jednostkowych i warstwy UI.

Sens tego filtra: **klient nigdy nie zobaczy funkcji, która do jego szafki nie pasuje.** Do szafki górnej nie zaproponuje się cargo, do dolnej nie zaproponuje AVENTOS. To cała różnica między konfiguratorem, który działa, a listą opcji, po której monter przyjeżdża i mówi „tego się nie da".

**Jedna rzecz do zmiany w modelu cenowym:** strona wycenia dziś wszystko za metr bieżący. Ale rynek holenderski **nie wycenia montażu za metr** — montaż to ryczałt (450–1 000 € robocizna). Per metr liczy się tylko blat i panel ścienny. Metr może zostać dla zabudowy, ale **montaż, demontaż i wywóz muszą być ryczałtem.**

## 10. ZADANIA — kolejność

1. **Przenieść kod strony do własnego repozytorium i podłączyć Netlify.** Bez tego nie ma linku, bez linku nie ma maili, bez maili nie ma cen. Zapytaj właściciela o nazwę repozytorium i domenę.
2. **Zweryfikować VAT (21%?) i wysokość blatu (90–92 cm?)** u źródła.
3. **Naprawić błędy 🔴 z punktu 4.**
4. **Code splitting + wyrzucić `motion`.**
5. **Dokończyć porównanie fabryk** przez przeglądarkę (punkt 7) i zbudować jedną tabelę: fabryka × pozycja × cena netto × brutto × co w cenie. Policzyć tę samą kuchnię 300 cm u każdej i ustawić ranking.
6. **Poprawić maile** — pytanie 12 („czy macie katalog do pobrania") jest nieaktualne dla Stolkara i KAM, bo katalogi już mamy. Zamienić na: cennik hurtowy, co jest w cenie podstawowej, ile kosztuje zamiana okucia na Blum, a u KAM — czy sprzedadzą bez swojego montażu.
7. **Zbudować konfigurator** według R8.

## 11. CO BĘDZIE POTEM — nie teraz, ale planuj z tym w tyle głowy

Po uruchomieniu strony i wybraniu fabryki przechodzimy do: marketingu i pozyskiwania klientów w Hadze, SEO po holendersku, reklam, analizy konkurencji, mediów i treści wideo, analityki i konwersji. Właściciel chce, żebyś to też prowadził. **Ale nie zaczynaj marketingu, dopóki nie ma strony pod adresem i nie ma pierwszej realizacji.** Nie ma czego reklamować i nie ma czego pokazać.

## 12. JAK ZE MNĄ PRACOWAĆ

Właściciel jest Polakiem mieszkającym w Hadze, dyktuje wiadomości głosowo, więc czasem są rozsypane — **pytaj, jeśli coś jest niejasne, nie domyślaj się.**

**Najważniejsza prośba:** zanim zaczniesz kodować albo podejmiesz decyzję, która może pójść w kilku kierunkach, **przedstaw 2–4 opcje, wyjaśnij krótko każdą, powiedz którą rekomendujesz i dlaczego, i poczekaj na wybór.** Nie leć w jedną stronę tylko dlatego, że tak zrozumiałeś pierwsze zdanie.

Pisz po polsku.

=== KONIEC ===
