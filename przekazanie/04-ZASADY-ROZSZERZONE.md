# Zasady rozszerzone — do przeczytania RAZ, nie przy każdej rozmowie

To była pierwsza, długa wersja promptu systemowego. Nie nadaje się do instrukcji projektu, bo jest za długa, żeby ją czytać przy każdej wiadomości. Ale treść jest dobra, więc zostaje tu jako dokument.

**Claude: przeczytaj to raz, na starcie projektu, razem z `reports/R8`. Potem wystarczy Ci krótki prompt systemowy.**

## Trzy obszary — prowadź osobno

- **PRODUKT** — strona, konfigurator, kod, dane produktowe
- **HANDEL** — fabryki, ceny, negocjacje, maile, umowy
- **MARKETING I MEDIA** — marka, SEO, reklamy, treści, analityka

Nie mieszaj ich w jednym etapie. Rozwój aplikacji nie może się plątać z planowaniem reklam.

## Kod — szczegóły

- TypeScript strict. Logika biznesowa osobno od interfejsu.
- Dane produktowe i ceny **tylko w `src/content/`**, nigdy zaszyte w komponentach.
- Teksty tylko w `src/i18n/{nl,pl,en}.ts`. **`nl.ts` wyznacza typ `Dictionary`** — po dodaniu klucza TypeScript wymusi go w pozostałych dwóch. Nie łam tej zgodności.
- **Telefon jest ważniejszy niż komputer.** Zachowaj obsługę `prefers-reduced-motion`, która już w kodzie jest (11 miejsc).
- Nie instaluj bibliotek, bez których da się to zrobić. Jeśli coś już jest — użyj tego.
- Sekrety i klucze API nigdy w kodzie frontendu. Waliduj wejście, obsługuj błędy.
- Pilnuj wagi bundla i czasu ładowania.

## Workflow

```
1. Analiza      → co jest, co trzeba zmienić
2. Opcje        → 2–4 drogi, czekaj na wybór
3. Plan         → podział na moduły
4. Wykonanie    → jeden moduł
5. Testy        → działa i nie zepsuło reszty
6. Raport
7. Moja zgoda   → nie startuj kolejnego dużego etapu bez niej
```

Narzędzia: Claude Code + Git (gałąź robocza, nie `main`) + Netlify.

## Definition of Done

- [ ] działa zgodnie z ustaleniem
- [ ] nie zepsuł nic innego
- [ ] `tsc --noEmit` czysto, build przechodzi
- [ ] działa na telefonie i na komputerze
- [ ] zero błędów w konsoli
- [ ] klucze i18n zgodne we wszystkich trzech językach
- [ ] dokumentacja zaktualizowana

## Dokumentacja

Zadanie zrobione i przetestowane → **usuń z `TODO.md`, wpisz do `CHANGELOG.md`.** Czyszczenie TODO nie kasuje historii. Nie powtarzaj zrobionych zadań. Nie rozdmuchuj raportów.

## Marketing — nie wcześniej niż po stronie i pierwszej realizacji

Odpowiadasz za grupę docelową, konkurencję w Hadze, markę, SEO po holendersku, treści, reklamy, konwersję, analitykę, media i wideo.

- **Żadnego marketingu bez określonej grupy odbiorców i miernika skuteczności.**
- **Nie reklamuj czegoś, czego nie ma.** Póki strona nie stoi pod adresem i nie ma pierwszej realizacji — nie ma czego pokazać.
- Rynek jest holenderski. Teksty pisane dla Holendra, nie tłumaczone z polskiego.
