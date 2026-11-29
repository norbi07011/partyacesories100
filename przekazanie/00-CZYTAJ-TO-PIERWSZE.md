# Przekazanie projektu do Claude Code na komputerze

Trzy pliki, w tej kolejności:

| Plik | Co z nim zrobić |
|---|---|
| **`02-PROMPT-SYSTEMOWY.md`** | **Najpierw.** Utwórz w Claude **projekt** (nie zwykłą rozmowę). Skopiuj treść między „=== START ===" i „=== KONIEC ===" do pola z instrukcjami projektu. |
| **`01-PROMPT-STARTOWY.md`** | **Potem.** Wklej jako pierwszą wiadomość w tym projekcie. To brief: kim jesteśmy, co jest zrobione, co przejmuje. |
| `03-CO-JESZCZE-SUGERUJE.md` | Lista rzeczy, które warto rozważyć. Claude ma Cię o nie zapytać, a nie robić z automatu. |
| `04-ZASADY-ROZSZERZONE.md` | Szczegóły zasad pracy. Claude czyta **raz**, na starcie — nie wchodzi do promptu systemowego, bo jest za długie. |

## Dlaczego w tej kolejności

Instrukcje projektu działają w każdej rozmowie w tym projekcie — to są stałe zasady pracy. Prompt startowy to jednorazowe przekazanie wiedzy. Jeśli wkleisz go bez instrukcji systemowych, Claude dostanie fakty, ale nie będzie wiedział, **jak** ma pracować (np. że zawsze ma dawać Ci opcje do wyboru).

## Zanim zaczniesz — dwie rzeczy, bez których projekt stoi

1. **Nazwa dla repozytorium strony.** Kod leży w `reports/_backup-haagse-maatkeukens/` i nie ma jeszcze własnego repo. Kontener tej sesji jest tymczasowy.
2. **Domena.** Bez niej nie można wysłać maili do fabryk, bo w każdym jest link do strony.

## Jeśli chcesz, żeby Claude wysyłał maile do fabryk

Musisz podłączyć konektor Gmail w ustawieniach Claude. Maile są już napisane w `reports/Partnerzy i gotowe maile.md`. Claude ma to z Tobą ustalić, nie zrobi tego sam.
