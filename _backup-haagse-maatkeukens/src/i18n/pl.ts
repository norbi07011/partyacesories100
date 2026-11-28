import type { Dictionary } from './nl';

/** POLSKI. Te same klucze co nl.ts (pilnuje tego TypeScript). */
export const pl: Dictionary = {
  meta: {
    systemen: {
      title: 'Systemy i okucia, które stosujemy — Haagse Maatkeukens',
      description:
        'Wszystkie systemy szuflad, narożników, podnośników i cargo, które montujemy w kuchniach i szafach, z wymiarami, udźwigiem i producentem.',
    },
    oplossingen: {
      title: 'Nowoczesne rozwiązania do szafek kuchennych — Haagse Maatkeukens',
      description:
        'Narożniki wysuwane, cargo, windy do szafek górnych, szuflady w cokole, fronty bezuchwytowe i więcej. Okucia, z których robimy ukrytą przestrzeń.',
    },
    home: {
      title: 'Haagse Maatkeukens — kuchnie i szafy na wymiar w Hadze',
      description:
        'Kuchnie na wymiar, szafy wnękowe i zabudowy meblowe. Jeden zespół z Hagi — od pomiaru po montaż. Dostawa i montaż w cenie. Bezpłatny pomiar i wycena.',
    },
    keukens: {
      title: 'Kuchnie na wymiar — Haagse Maatkeukens',
      description:
        'Kuchnia dopasowana do Twojego wnętrza: szafki, fronty, blat laminowany, okucia, dostawa i montaż w cenie. Sprawdź, co obejmuje cena, a co nie.',
    },
    kasten: {
      title: 'Szafy wnękowe, zabudowy i meble RTV na wymiar — Haagse Maatkeukens',
      description:
        'Szafy od podłogi do sufitu, zabudowy ścienne i meble RTV na wymiar. Dostawa i montaż przez nasz własny zespół z Hagi.',
    },
    pakketten: {
      title: 'Pakiety i ceny — Haagse Maatkeukens',
      description:
        'Trzy pakiety z cenami „od” za metr bieżący, z VAT i montażem. Policz wstępną orientacyjną kwotę w kalkulatorze.',
    },
    werkwijze: {
      title: 'Jak pracujemy — od rozmowy do montażu — Haagse Maatkeukens',
      description:
        'Nasz sposób pracy: rozmowa, bezpłatny pomiar, projekt i wycena, produkcja i montaż. Termin orientacyjny, przygotowanie i płatność.',
    },
    offerte: {
      title: 'Bezpłatny pomiar i wycena — Haagse Maatkeukens',
      description:
        'Zamów bezpłatny pomiar i wycenę kuchni, szafy wnękowej lub zabudowy w Hadze i okolicach.',
    },
    faq: {
      title: 'Najczęstsze pytania — Haagse Maatkeukens',
      description:
        'Odpowiedzi na pytania o ceny, termin, sprzęt AGD, pomiar, gwarancję, obszar działania i płatność.',
    },
    privacy: {
      title: 'Polityka prywatności (projekt) — Haagse Maatkeukens',
      description: 'Robocza wersja polityki prywatności Haagse Maatkeukens.',
    },
    voorwaarden: {
      title: 'Ogólne warunki (projekt) — Haagse Maatkeukens',
      description: 'Robocza wersja ogólnych warunków Haagse Maatkeukens.',
    },
    notFound: {
      title: 'Nie znaleziono strony — Haagse Maatkeukens',
      description: 'Ta strona nie istnieje.',
    },
  },

  common: {
    skip: 'Przejdź do treści',
    menu: 'Menu',
    menuOpen: 'Otwórz menu',
    menuClose: 'Zamknij menu',
    mainNav: 'Nawigacja główna',
    language: 'Język',
    cta: 'Bezpłatny pomiar i wycena',
    ctaShort: 'Poproś o wycenę',
    viewPackages: 'Zobacz pakiety',
    from: 'od',
    perMetre: 'za metr bieżący',
    inclVat: 'z VAT i montażem',
    onRequest: 'Wycena indywidualna',
    illustration: 'Ilustracja — nie jest to zdjęcie naszej realizacji',
    included: 'W cenie',
    excluded: 'Poza ceną',
    draft: 'Projekt — wymaga jeszcze weryfikacji prawnej',
    backHome: 'Wróć na stronę główną',
    metresUnit: 'm',
  },

  nav: {
    systemen: 'Systemy',
    oplossingen: 'Rozwiązania',
    home: 'Start',
    keukens: 'Kuchnie',
    kasten: 'Szafy',
    pakketten: 'Pakiety i ceny',
    werkwijze: 'Jak pracujemy',
    faq: 'FAQ',
    offerte: 'Wycena',
  },

  media: {
    kitchen: 'Rysunek liniowy: widok kuchni z szafkami dolnymi, górnymi i wysoką zabudową',
    wardrobe: 'Rysunek liniowy: szafa wnękowa od podłogi do sufitu z półkami, drążkiem i szufladami',
    mediaWall: 'Rysunek liniowy: zabudowa ścienna z szafką RTV, otwartymi półkami i zamkniętymi szafkami',
    section: 'Rysunek liniowy: przekrój szafki dolnej z blatem, frontem, korpusem i cokołem',
    labels: {
      kitchen: 'Widok — kuchnia',
      wardrobe: 'Widok — szafa wnękowa',
      mediaWall: 'Widok — zabudowa ścienna',
      section: 'Przekrój — szafka dolna',
    },
  },

  home: {
    hero: {
      eyebrow: 'Meble na wymiar — Haga i okolice',
      title: 'Kuchnie i szafy *robione na wymiar* do Twojego domu.',
      lead: 'Jeden zespół z Hagi — od pomiaru po montaż. Projektujemy kuchnię, szafę wnękową lub zabudowę co do milimetra, zlecamy wykonanie w naszych partnerskich stolarniach w Polsce i sami wszystko montujemy.',
      facts: [
        'Bezpłatny pomiar i wycena',
        'Dostawa i montaż w cenie',
        'Termin orientacyjny {weeksMin}–{weeksMax} tygodni',
      ],
    },
    pillars: {
      eyebrow: 'Dlaczego Haagse Maatkeukens',
      title: 'Trzy rzeczy, które robimy *inaczej*.',
      items: [
        {
          title: 'Na wymiar',
          text: 'Każda szafka powstaje pod wymiary Twojego wnętrza. Skos, wnęka czy niski sufit — to projekt dopasowuje się do pomieszczenia, a nie odwrotnie.',
        },
        {
          title: 'Jeden zespół, jeden kontakt',
          text: 'Jeden zespół prowadzi Cię od pomiaru aż po montaż. Nie musisz niczego uzgadniać między sprzedawcą, stolarnią i monterem.',
        },
        {
          title: 'Jedna cena, z montażem',
          text: 'Dostawa i montaż przez nasz zespół są w cenie. W wycenie widać dokładnie, co jest wliczone, a co nie.',
        },
      ],
    },
    work: {
      eyebrow: 'Co robimy',
      title: 'Meble, które *pasują idealnie*.',
      lead: 'Nie pokazujemy tu zdjęć realizacji, które nie są nasze. Zamiast tego pokazujemy, co możemy dla Ciebie wykonać.',
      items: [
        {
          title: 'Kuchnie',
          text: 'W jednej linii, narożna lub z wyspą: szafki, fronty i blat dopasowane do Twojego pomieszczenia.',
          link: 'Więcej o kuchniach',
        },
        {
          title: 'Szafy wnękowe',
          text: 'Szafy od podłogi do sufitu, także pod skosem lub we wnęce.',
          link: 'Więcej o szafach',
        },
        {
          title: 'Zabudowy i meble RTV',
          text: 'Meble ścienne do salonu, gabinetu lub przedpokoju — z otwartymi półkami i zamkniętymi szafkami.',
          link: 'Więcej o zabudowach',
        },
      ],
    },
    materials: {
      eyebrow: 'Materiały',
      title: 'Od laminatu po *fornir*.',
      lead: 'Materiał frontów decyduje o pakiecie. Możliwości omawiamy podczas pomiaru.',
      note: 'Kolorowe pola to ilustracje, nie próbki kolorów.',
    },
    process: {
      eyebrow: 'Jak pracujemy',
      title: 'Pięć kroków *od pomysłu do montażu*.',
      lead: 'Termin orientacyjny: {weeksMin}–{weeksMax} tygodni. Harmonogram Twojego projektu podajemy w wycenie.',
      more: 'Zobacz, jak pracujemy',
    },
    packages: {
      eyebrow: 'Pakiety i ceny',
      title: 'Trzy pakiety, *jasne ceny „od”*.',
      lead: 'Ceny za metr bieżący, z VAT, dostawą i montażem. Sprzęt AGD nie jest wliczony.',
      more: 'Wszystkie pakiety i kalkulator',
    },
    faq: {
      eyebrow: 'Najczęstsze pytania',
      title: 'Warto *wiedzieć wcześniej*.',
      more: 'Zobacz wszystkie pytania',
    },
  },

  materials: {
    laminate: {
      name: 'Laminat',
      text: 'Odporny na ścieranie i łatwy w utrzymaniu. Podstawa pakietu Essential — na fronty i blaty.',
    },
    lacquer: {
      name: 'Lakier matowy',
      text: 'Gładkie fronty lakierowane na mat. Kolory omawiamy przy projekcie. Część pakietu Signature.',
    },
    veneer: {
      name: 'Fornir',
      text: 'Naturalny fornir z widocznym rysunkiem słojów, na przykład dąb. Część pakietu Signature.',
    },
    stone: {
      name: 'Kamień',
      text: 'Blaty kamienne nie wchodzą w skład naszych pakietów. Swoje oczekiwania omów podczas pomiaru.',
    },
  },

  process: {
    steps: [
      {
        title: 'Rozmowa',
        text: 'Opowiadasz, czego szukasz — przez formularz, e-mail, telefon lub WhatsApp.',
        detail:
          'Zadajemy kilka pytań o pomieszczenie, oczekiwania i budżet, a potem umawiamy termin pomiaru. Masz już rzut lub zdjęcia pomieszczenia? Śmiało je wyślij.',
      },
      {
        title: 'Pomiar',
        text: 'Przyjeżdżamy na bezpłatny pomiar.',
        detail:
          'Mierzymy pomieszczenie i omawiamy układ, materiały oraz pasujący pakiet. Sprawdzamy też, gdzie są przyłącza wody, prądu i ewentualnie gazu.',
      },
      {
        title: 'Projekt i wycena',
        text: 'Otrzymujesz projekt z czytelną wyceną.',
        detail:
          'W wycenie jest napisane, co obejmuje cena, czego nie obejmuje i jaki jest termin orientacyjny. Wycena jest bezpłatna. Dalej działamy dopiero po Twojej akceptacji.',
      },
      {
        title: 'Produkcja',
        text: 'Twoje meble powstają na wymiar.',
        detail:
          'Po akceptacji i wpłacie zaliczki {deposit}% meble są wykonywane w naszych partnerskich stolarniach w Polsce. Na bieżąco informujemy o harmonogramie.',
      },
      {
        title: 'Montaż',
        text: 'Nasz własny zespół dostarcza i montuje.',
        detail:
          'Nasz zespół z Hagi wnosi wszystko i montuje u Ciebie w domu. Po montażu wspólnie sprawdzamy efekt. Potem płacisz pozostałą część.',
      },
    ],
  },

  packages: {
    keukenTitle: 'Kuchnie',
    kastTitle: 'Szafy',
    essential: {
      name: 'Essential',
      tagline: 'Laminat',
      keuken: {
        text: 'Kompletna kuchnia na wymiar z frontami laminowanymi.',
        features: [
          'Szafki na wymiar pomieszczenia',
          'Fronty laminowane',
          'Blat laminowany',
          'Okucia, dostawa i montaż',
        ],
      },
      kast: {
        text: 'Szafa wnękowa lub zabudowa na wymiar w laminacie.',
        features: [
          'Szafa na wymiar pomieszczenia',
          'Fronty laminowane',
          'Układ wnętrza do uzgodnienia',
          'Okucia, dostawa i montaż',
        ],
      },
    },
    signature: {
      name: 'Signature',
      tagline: 'Lakier matowy lub fornir',
      keuken: {
        text: 'Kuchnia na wymiar z frontami lakierowanymi na mat lub fornirowanymi.',
        features: [
          'Szafki na wymiar pomieszczenia',
          'Fronty: lakier matowy lub fornir',
          'Blat laminowany',
          'Okucia, dostawa i montaż',
        ],
      },
      kast: {
        text: 'Szafa lub zabudowa na wymiar — lakier matowy albo fornir.',
        features: [
          'Szafa na wymiar pomieszczenia',
          'Fronty: lakier matowy lub fornir',
          'Układ wnętrza do uzgodnienia',
          'Okucia, dostawa i montaż',
        ],
      },
    },
    atelier: {
      name: 'Atelier',
      tagline: 'Pełny projekt indywidualny',
      keuken: {
        text: 'Dla projektu, który wykracza poza pakiety: nietypowe wymiary, kształty lub materiały.',
        features: [
          'Projekt w pełni według Twoich oczekiwań',
          'Materiały do uzgodnienia',
          'Cena po pomiarze i projekcie',
          'Dostawa i montaż',
        ],
      },
      kast: {
        text: 'Dla szafy lub zabudowy, która wykracza poza pakiety.',
        features: [
          'Projekt w pełni według Twoich oczekiwań',
          'Materiały do uzgodnienia',
          'Cena po pomiarze i projekcie',
          'Dostawa i montaż',
        ],
      },
    },
    choose: 'Wycena tego pakietu',
  },

  keukens: {
    hero: {
      eyebrow: 'Kuchnie',
      title: 'Kuchnia, która *pasuje co do milimetra*.',
      lead: 'Wykonujemy kuchnię pod wymiary Twojego pomieszczenia i sami ją montujemy. Poniżej przeczytasz, co jest w cenie, czego w niej nie ma i jakie materiały masz do wyboru.',
    },
    scope: {
      eyebrow: 'Co otrzymujesz',
      title: 'Jasno: co *jest, a co nie jest* w cenie.',
      included: [
        'Szafki kuchenne na wymiar: dolne, górne i wysokie',
        'Fronty zgodne z wybranym pakietem',
        'Blat laminowany',
        'Okucia: zawiasy, prowadnice szuflad i uchwyty',
        'Dostawa do domu',
        'Montaż przez nasz własny zespół',
      ],
      excluded: [
        'Sprzęt AGD: piekarnik, płyta, okap, lodówka, zmywarka',
        'Blaty kamienne',
        'Podłączenie wody i odpływu',
        'Podłączenia elektryczne',
        'Podłączenia gazowe',
      ],
      gasNote:
        'Podłączenie gazu zawsze wykonuje uprawniony instalator — nie my.',
    },
    options: {
      eyebrow: 'Fronty i materiały',
      title: 'Front nadaje kuchni *charakter*.',
      lead: 'Do wyboru są trzy rodzaje frontów. Blat w standardzie jest laminowany.',
    },
    anatomy: {
      eyebrow: 'Budowa',
      title: 'Jak *zbudowana jest* szafka dolna.',
      parts: ['Blat', 'Front', 'Korpus', 'Półka', 'Cokół'],
    },
    packages: {
      eyebrow: 'Pakiety',
      title: 'Trzy pakiety dla *Twojej kuchni*.',
      lead: 'Ceny „od” za metr bieżący, z VAT, dostawą i montażem. Sprzęt AGD nie jest wliczony.',
    },
  },

  kasten: {
    hero: {
      eyebrow: 'Szafy',
      title: 'Miejsce do przechowywania, które *znika w ścianie*.',
      lead: 'Szafy wnękowe, zabudowy ścienne i meble RTV — wykonane pod wymiary Twojego pomieszczenia i zamontowane przez nasz własny zespół.',
    },
    types: {
      eyebrow: 'Co robimy',
      title: 'Trzy rodzaje *zabudowy*.',
      items: [
        {
          title: 'Szafy wnękowe',
          text: 'Szafy od podłogi do sufitu i od ściany do ściany. Także do wnęki, pod skos lub pod schody.',
        },
        {
          title: 'Zabudowy ścienne',
          text: 'Ściana z zamkniętymi szafkami i otwartymi półkami — do salonu, gabinetu, sypialni lub przedpokoju.',
        },
        {
          title: 'Meble RTV',
          text: 'Szafka RTV na wymiar, osobno lub jako część zabudowy, z miejscem na sprzęt i przewody.',
        },
      ],
    },
    scope: {
      eyebrow: 'Co otrzymujesz',
      title: 'Jasno: co *jest, a co nie jest* w cenie.',
      included: [
        'Szafa na wymiar: korpus, półki i układ wnętrza',
        'Fronty lub drzwi zgodne z wybranym pakietem',
        'Okucia: zawiasy, prowadnice szuflad, uchwyty i drążki',
        'Dostawa do domu',
        'Montaż przez nasz własny zespół',
      ],
      excluded: [
        'Podłączenia elektryczne, na przykład do oświetlenia',
        'Sprzęt, na przykład telewizor i audio',
        'Prace budowlane przy ścianach, podłogach i sufitach',
      ],
      note: 'Nie masz pewności, czy coś jest w cenie? W wycenie wszystko jest rozpisane na pozycje.',
    },
    options: {
      eyebrow: 'Fronty i materiały',
      title: 'Gładka płaszczyzna albo *widoczne słoje*.',
      lead: 'Do szaf wybierasz spośród tych samych frontów co do kuchni.',
    },
    packages: {
      eyebrow: 'Pakiety',
      title: 'Trzy pakiety dla *Twojej szafy*.',
      lead: 'Ceny „od” za metr bieżący, z VAT, dostawą i montażem.',
    },
  },

  pricing: {
    hero: {
      eyebrow: 'Pakiety i ceny',
      title: 'Trzy pakiety, *jasne ceny „od”*.',
      lead: 'Wszystkie ceny to orientacyjne ceny „od” za metr bieżący, z VAT, dostawą i montażem. Ostateczną cenę podajemy w wycenie, po pomiarze.',
    },
    excludedNote:
      'Poza ceną: sprzęt AGD, blaty kamienne oraz podłączenie wody, prądu i gazu. Podłączenie gazu zawsze wykonuje uprawniony instalator.',
    indicator: {
      eyebrow: 'Kalkulator orientacyjny',
      title: 'Wstępna *orientacyjna kwota* w minutę.',
      lead: 'Wybierz rodzaj, pakiet i długość. Od razu zobaczysz orientacyjny przedział cenowy.',
      type: 'Rodzaj',
      typeKeuken: 'Kuchnia',
      typeKast: 'Szafa',
      package: 'Pakiet',
      length: 'Długość w metrach bieżących',
      demolition: 'Demontaż starej kuchni',
      demolitionHint: 'Orientacyjnie + {demolition}',
      result: 'Orientacyjnie',
      range: '{low} – {high}',
      calc: '{metres} m × {price} za metr, jako przedział od −{minus}% do +{plus}%',
      calcDemolition: 'w tym {demolition} za demontaż starej kuchni',
      onRequestTitle: 'Wycena indywidualna',
      onRequestText:
        'Pakiet Atelier to w pełni indywidualny projekt. Nie ma dla niego stałej ceny za metr — cenę podajemy po pomiarze i projekcie.',
      disclaimer:
        'To orientacyjna kwota, a nie oferta. Kwoty zawierają VAT, dostawę i montaż, a nie zawierają sprzętu AGD. O ostatecznej cenie decydują pomieszczenie, układ i wybór materiałów. Podajemy ją w wycenie, po bezpłatnym pomiarze.',
      cta: 'Poproś o wycenę z tym wyborem',
    },
  },

  werkwijze: {
    hero: {
      eyebrow: 'Jak pracujemy',
      title: 'Od rozmowy *do montażu*.',
      lead: 'Jeden zespół prowadzi Cię przez pięć kroków. Z góry wiesz, co się wydarzy, ile to kosztuje i czego potrzebujemy od Ciebie.',
    },
    leadTime: {
      eyebrow: 'Harmonogram',
      title: 'Termin orientacyjny: *{weeksMin}–{weeksMax} tygodni*.',
      text: 'Staramy się zmieścić w czasie od {weeksMin} do {weeksMax} tygodni. To termin orientacyjny, a nie gwarancja: rzeczywisty czas zależy od projektu, materiałów i grafiku stolarni. Harmonogram Twojego projektu podajemy w wycenie.',
    },
    prepare: {
      eyebrow: 'Przygotowanie',
      title: 'Czego potrzebujemy *od Ciebie*.',
      items: [
        'Puste i dostępne pomieszczenie w dniu montażu.',
        'Gotowe ściany i podłoga: tynki, płytki i malowanie są zakończone i suche.',
        'Przyłącza wody, prądu i gazu w uzgodnionych miejscach. Wykonuje je Twój instalator.',
        'Marki i numery modeli sprzętu AGD — przed projektem. Dzięki temu dopasujemy do nich szafki.',
        'Dojazd i wniesienie: daj znać, jeśli nie ma windy, schody są wąskie albo trudno zaparkować.',
      ],
    },
    payment: {
      eyebrow: 'Płatność',
      title: 'Zaliczka *{deposit}%*, reszta po montażu.',
      text: 'Zaliczka {deposit}% przy zamówieniu, pozostała część po montażu. Kwoty i terminy płatności są w wycenie.',
      deposit: 'Zaliczka przy zamówieniu',
      remainder: 'Reszta po montażu',
    },
  },

  offerte: {
    hero: {
      eyebrow: 'Wycena',
      title: 'Bezpłatny pomiar *i wycena*.',
      lead: 'Napisz krótko, czego szukasz. Skontaktujemy się, żeby umówić termin pomiaru. Pomiar i wycena są bezpłatne.',
    },
    form: {
      title: 'Twoje zapytanie',
      required: 'Pola oznaczone * są wymagane.',
      name: 'Imię i nazwisko',
      email: 'Adres e-mail',
      phone: 'Numer telefonu',
      postcode: 'Kod pocztowy',
      postcodeHint: 'Na przykład 2511 AB',
      type: 'Czego dotyczy zapytanie?',
      typeOptions: {
        keuken: 'Kuchnia',
        kast: 'Szafa wnękowa',
        kastenwand: 'Zabudowa ścienna lub mebel RTV',
        anders: 'Coś innego',
      },
      length: 'Przybliżona długość (w metrach)',
      lengthHint: 'Wystarczy szacunek. Zostaw puste, jeśli nie wiesz.',
      package: 'Pakiet',
      packageUnknown: 'Jeszcze nie wiem',
      message: 'Wiadomość',
      messageHint: 'Na przykład: układ, oczekiwania, preferowany termin.',
      consent:
        'Zgadzam się, aby Haagse Maatkeukens wykorzystało moje dane do kontaktu w sprawie tego zapytania.',
      privacyLink: 'Przeczytaj politykę prywatności (projekt)',
      submit: 'Wyślij zapytanie',
      how: 'Automatyczna wysyłka nie jest jeszcze dostępna. Po kliknięciu otworzy się Twój program pocztowy z gotową wiadomością — wysyłasz ją samodzielnie. Żadne dane nie trafiają do podmiotów trzecich.',
      errors: {
        summary: 'Sprawdź zaznaczone pola.',
        name: 'Podaj imię i nazwisko.',
        email: 'Podaj poprawny adres e-mail.',
        phone: 'Podaj poprawny numer telefonu.',
        postcode: 'Podaj poprawny holenderski kod pocztowy, na przykład 2511 AB.',
        type: 'Wybierz, czego dotyczy zapytanie.',
        length: 'Wpisz liczbę od 0,5 do 30 albo zostaw pole puste.',
        consent: 'Wyraź zgodę na kontakt w sprawie zapytania.',
      },
      success: {
        title: 'Otwieramy Twój program pocztowy.',
        text: 'Zapytanie jest gotowe jako wiadomość e-mail. Sprawdź ją i kliknij „wyślij”. Nic się nie otworzyło? Skorzystaj z przycisków poniżej.',
        openMail: 'Otwórz e-mail ponownie',
        whatsapp: 'Wyślij przez WhatsApp',
        edit: 'Popraw zapytanie',
      },
      mail: {
        subject: 'Zapytanie o wycenę — {type}',
        intro: 'Zapytanie o wycenę ze strony internetowej',
        none: '—',
      },
      placeholderWarning:
        'Uwaga: adres e-mail i numer telefonu firmy to jeszcze dane tymczasowe (zob. src/content/company.ts). Formularz zacznie działać naprawdę dopiero po ich uzupełnieniu.',
    },
    aside: {
      title: 'Co dalej?',
      items: [
        'Kontaktujemy się i umawiamy termin.',
        'Przyjeżdżamy na bezpłatny pomiar.',
        'Otrzymujesz projekt z wyceną.',
      ],
      directTitle: 'Wolisz kontakt bezpośredni?',
      whatsapp: 'WhatsApp',
      area: 'Obszar działania: Haga i okolice',
    },
  },

  faq: {
    hero: {
      eyebrow: 'Najczęstsze pytania',
      title: 'Warto *wiedzieć wcześniej*.',
      lead: 'Nie ma tu Twojego pytania? Zadaj je w zapytaniu o wycenę.',
    },
    items: [
      {
        q: 'Co obejmuje cena?',
        a: 'Meble na wymiar, fronty, okucia, dostawę i montaż przez nasz własny zespół. W przypadku kuchni także blat laminowany. Wszystkie ceny na tej stronie zawierają VAT.',
      },
      {
        q: 'Czego cena nie obejmuje?',
        a: 'Sprzętu AGD, blatów kamiennych oraz podłączenia wody, prądu i gazu. Podłączenie gazu zawsze wykonuje uprawniony instalator.',
      },
      {
        q: 'Ile to trwa?',
        a: 'Nasz termin orientacyjny to {weeksMin}–{weeksMax} tygodni. To cel, a nie gwarancja: rzeczywisty czas zależy od projektu, materiałów i grafiku. Harmonogram Twojego projektu podajemy w wycenie.',
      },
      {
        q: 'Czy dostarczacie też sprzęt AGD?',
        a: 'Nie. Sprzęt nie jest wliczony w nasze ceny i kupujesz go samodzielnie. Jeśli przed projektem podasz nam marki i numery modeli, dopasujemy do nich szafki.',
      },
      {
        q: 'Jak wygląda pomiar i ile kosztuje?',
        a: 'Pomiar jest bezpłatny. Przyjeżdżamy do Ciebie, mierzymy pomieszczenie i omawiamy Twoje oczekiwania. Potem otrzymujesz projekt z wyceną. Wycena również jest bezpłatna.',
      },
      {
        q: 'Jaką mam gwarancję?',
        a: 'Przysługuje Ci gwarancja ustawowa (wettelijke garantie): to, co dostarczamy, musi odpowiadać temu, czego można rozsądnie oczekiwać. Jeśli coś jest nie w porządku, skontaktuj się z nami.',
      },
      {
        q: 'Na jakim obszarze działacie?',
        a: 'Pracujemy w Hadze i okolicach. Mieszkasz w innej części Randstadu? Zapytaj, czy dojedziemy także do Ciebie.',
      },
      {
        q: 'Jak wygląda płatność?',
        a: 'Zaliczka {deposit}% przy zamówieniu, pozostała część po montażu. Kwoty są podane w wycenie.',
      },
      {
        q: 'Czy możecie zdemontować moją starą kuchnię?',
        a: 'Tak, demontaż starej kuchni jest dostępny jako opcja. Orientacyjnie to {demolition}. Ostateczna cena jest w wycenie.',
      },
      {
        q: 'Czy ceny na stronie są ostateczne?',
        a: 'Nie. To orientacyjne ceny „od” za metr bieżący. O ostatecznej cenie decydują pomieszczenie, układ i wybór materiałów. Podajemy ją w wycenie, po pomiarze.',
      },
    ],
  },

  solutions: {
    hero: {
      eyebrow: 'Nowoczesne rozwiązania',
      title: 'Przestrzeń, której *nie widać*, a z której korzystasz.',
      lead: 'Nowoczesna kuchnia wygrywa nie liczbą szafek, lecz okuciami, które czynią przestrzeń użyteczną: narożniki wyjeżdżające na zewnątrz, kosze zjeżdżające w dół, szuflady w cokole. Poniżej to, co stosujemy.',
    },
    filter: 'Filtruj według miejsca w kuchni',
    hardware: 'Okucia',
    brandNote: 'Nazwy marek służą tu tylko nazwaniu okuć i należą do ich producentów. Jakie okucia trafią do Twojej kuchni, ustalamy przy pomiarze i zapisujemy w wycenie.',
    empty: 'Dla tego miejsca nie ma jeszcze nic w katalogu.',
    count: 'Rozwiązania: {count}',
    home: {
      eyebrow: 'Nowoczesne rozwiązania',
      title: 'Ukryta przestrzeń, *mądre okucia*.',
      lead: 'Narożniki wyjeżdżające na zewnątrz, kosze zjeżdżające w dół, szuflady w cokole. Na tym się skupiamy.',
      more: 'Zobacz wszystkie rozwiązania',
    },
    zones: {
      all: 'Wszystko',
      onder: 'Szafki dolne',
      hoog: 'Słupki',
      boven: 'Szafki górne',
      lade: 'Szuflady',
      front: 'Fronty',
      werkblad: 'Blat i wyspa',
    },
    items: {
      hoekkastUitzwenk: {
        name: 'Narożnik wysuwany',
        text: 'Martwy róg zamienia się w szufladę. Kosze wychylają się na zewnątrz i wyjeżdżają do Ciebie, więc sięgasz też po to, co stoi z tyłu.',
        alt: 'Schemat: szafka narożna, z której kosze wychylają się na zewnątrz',
      },
      hoekkastCarrousel: {
        name: 'Karuzela narożna',
        text: 'Dwa nerkowe blaty obracają się razem z drzwiami. Spokojna w użyciu i udźwignie ciężkie garnki.',
        alt: 'Schemat: szafka narożna z dwoma obrotowymi półkami nerkowymi',
      },
      apothekerskast: {
        name: 'Cargo w słupku',
        text: 'Wąska, wysoka szuflada wyjeżdża w całości. Widzisz cały zapas naraz, od przodu do tyłu.',
        alt: 'Schemat: wysoka szafka z wąskim wysuwanym cargo',
      },
      ladenToren: {
        name: 'Słupek z szufladami',
        text: 'Wysokie szuflady zamiast drzwi z półkami. Wszystko wyjeżdża do Ciebie, nic nie ginie z tyłu.',
        alt: 'Schemat: szafka z trzema szufladami, środkowa wysunięta',
      },
      kastlift: {
        name: 'Winda w szafce górnej',
        text: 'Półka zjeżdża w dół i do przodu. Najwyższa półka staje się użyteczna bez stawania na krześle.',
        alt: 'Schemat: szafka górna, z której kosz zjeżdża w dół i do przodu',
      },
      klepDeur: {
        name: 'Podnośnik klapowy',
        text: 'Front unosi się do góry i zatrzymuje tam, gdzie go puścisz. Nikt nie uderzy głową w otwarte drzwi.',
        alt: 'Schemat: szafka górna z frontem unoszonym do góry',
      },
      vouwklep: {
        name: 'Klapa łamana',
        text: 'Wysoki front składa się na pół i zajmuje tylko połowę wysokości. Dobre pod niskim sufitem albo skosem.',
        alt: 'Schemat: szafka górna z frontem składanym na pół',
      },
      rolluikkast: {
        name: 'Szafka z roletą',
        text: 'Ekspres, toster i kable chowają się za roletą. Można zostawić otwartą; po zamknięciu blat znów jest pusty.',
        alt: 'Schemat: szafka z roletą, za którą stoi sprzęt',
      },
      binnenlade: {
        name: 'Szuflada wewnętrzna',
        text: 'Druga szuflada za pierwszą albo płytka nad głęboką. Przestrzeń, która inaczej stoi pusta.',
        alt: 'Schemat: szuflada z drugą, mniejszą szufladą w środku',
      },
      ladeIndeling: {
        name: 'Organizacja szuflady',
        text: 'Przegródki na sztućce, noże, przyprawy i garnki. Każda rzecz ma miejsce, nic się nie przesuwa.',
        alt: 'Schemat: widok z góry na szufladę z przegródkami',
      },
      plintlade: {
        name: 'Szuflada w cokole',
        text: 'Przestrzeń pod szafkami, zwykle stracona, staje się płaską szufladą na blachy albo środki czystości.',
        alt: 'Schemat: szafka dolna z płaską szufladą w cokole',
      },
      afvalscheiding: {
        name: 'Segregacja odpadów',
        text: 'Od dwóch do pięciu pojemników na wysuwanym stelażu, za jednym frontem. Koniec z wiadrami stojącymi w kuchni.',
        alt: 'Schemat: szafka dolna z dwoma pojemnikami na wysuwanym stelażu',
      },
      spoelkast: {
        name: 'Szafka pod zlewem',
        text: 'Wysuwane kosze wycięte wokół syfonu, dzięki czemu szafka pod zlewem też jest miejscem do przechowywania.',
        alt: 'Schemat: szafka pod zlewem z koszami wokół syfonu',
      },
      greeploos: {
        name: 'Fronty bezuchwytowe',
        text: 'Profil zamiast uchwytów albo front, który otwiera się po naciśnięciu. Gładka płaszczyzna bez wystających elementów.',
        alt: 'Schemat: przekrój frontu bezuchwytowego z profilem pod blatem',
      },
      wegschuifDeuren: {
        name: 'Drzwi chowane w szafce',
        text: 'Drzwi otwierają się, a potem wsuwają w bok szafki. Otwarte, gdy pracujesz; zamknięte, gdy skończysz.',
        alt: 'Schemat: szafka, której drzwi wsuwają się w boki',
      },
      stopcontactWerkblad: {
        name: 'Gniazdko w blacie',
        text: 'Moduł wysuwa się z blatu, kiedy go potrzebujesz, i chowa z powrotem. Żadnego gniazdka na widoku.',
        alt: 'Schemat: blat z wysuwanym gniazdkiem elektrycznym',
      },
      smalleUittrek: {
        name: 'Wąskie cargo',
        text: 'Szafka 15–30 cm, która wyjeżdża w całości: na oliwę, butelki i przyprawy. Mieści się w resztówce, gdzie nic innego nie wejdzie.',
        alt: 'Schemat: wąskie cargo obok zwykłej szafki dolnej',
      },
      hoekLade: {
        name: 'Szuflady w narożniku',
        text: 'Szuflady za skośnym frontem. Róg staje się dostępny bez karuzeli i bez schylania się.',
        alt: 'Schemat: szafka narożna z szufladą za skośnym frontem',
      },
      verlichting: {
        name: 'Oświetlenie w zabudowie',
        text: 'Światło pod szafkami górnymi, w szufladach i w cokole. Blat jest dobrze oświetlony, a kuchnia wieczorem ma spokojną poświatę.',
        alt: 'Schemat: kuchnia z oświetleniem pod szafką górną, w szufladzie i w cokole',
      },
      glasFront: {
        name: 'Front szklany w ramie aluminiowej',
        text: 'Wąski profil aluminiowy ze szkłem. Lżejszy niż pełna szafka i widać, gdzie co stoi.',
        alt: 'Schemat: szafka górna z dwoma frontami szklanymi w ramie aluminiowej',
      },
      uittrekTafel: {
        name: 'Stół chowany w szafce',
        text: 'Blat wysuwa się z szafki dolnej i służy jako dodatkowy blat roboczy albo stół śniadaniowy. Potem chowa się z powrotem.',
        alt: 'Schemat: szafka dolna z blatem wysuwanym na zewnątrz',
      },
      afzuigInWerkblad: {
        name: 'Okiąg w blacie',
        text: 'Okiąg siedzi obok albo pod płytą, a nie nad głową. Wolny widok i żadnego okapu na drodze.',
        alt: 'Schemat: płyta z ociągiem w blacie i kanałem w szafce dolnej',
      },
      verstelbareHoogte: {
        name: 'Blat o regulowanej wysokości',
        text: 'Blat albo szafka górna jedzie w górę i w dół. Wygodne, gdy gotują dwie osoby różnego wzrostu albo ktoś na wózku.',
        alt: 'Schemat: blat regulowany na wysokość',
      },
      draadloosLaden: {
        name: 'Ładowarka w blacie',
        text: 'Punkt ładowania pod blatem. Kładziesz telefon w oznaczonym miejscu i się ładuje; nic nie widać.',
        alt: 'Schemat: blat z bezprzewodowym punktem ładowania i telefonem',
      },
      dunWerkblad: {
        name: 'Cienki blat ze spieku',
        text: 'Blat 8–12 mm zamiast 3–4 cm. Kuchnia wygląda lżej i bardziej surowo.',
        alt: 'Schemat: przekrój szafki dolnej z bardzo cienkim blatem',
      },
      plintstofzuiger: {
        name: 'Ssąca listwa w cokole',
        text: 'Zmiatasz okruchy do otworu w cokole i znikają. Koniec ze szufelką.',
        alt: 'Schemat: cokół z otworem ssącym, do którego zmiatany jest brud',
      },
      onzichtbareKookplaat: {
        name: 'Płyta pod blatem',
        text: 'Indukcja siedzi pod kamieniem. Widać tylko dwa oznaczenia; kiedy nie gotujesz, to zwykły blat.',
        alt: 'Schemat: blat z polami grzewczymi ukrytymi pod spodem',
      },
      apparatuurAchterFront: {
        name: 'Sprzęt za frontem meblowym',
        text: 'Lodówka, zamrażarka albo zmywarka dostaje ten sam front co sąsiednie szafki. Kuchnia zostaje jedną ciągłą płaszczyzną.',
        alt: 'Schemat: wysoka szafka ze sprzętem za otwartym frontem',
      },
    },
  },

  systems: {
    hero: {
      eyebrow: 'Systemy i okucia',
      title: 'Okucia, na których *stoi kuchnia*.',
      lead: 'To pełna lista systemów, które montujemy: od okucią narożnych, przez podnośniki i organizację szuflad, po indukcję pod kamieniem. Przy każdym producent, wymiary i udźwig podawane przez producenta.',
    },
    filterMaker: 'Producent',
    filterZone: 'Miejsce w kuchni',
    all: 'Wszystko',
    count: 'Systemy: {count}',
    newBadge: 'nowość 2025/26',
    link: 'Strona producenta',
    empty: 'Brak systemów dla tego zestawienia.',
    note: 'Wymiary i ciężary pochodzą z danych producentów i są tu streszczone; wiążąca jest strona producenta. Nazwy marek należą do ich właścicieli i służą nazwaniu okucią. Jaki system trafi do Twojej kuchni, ustalamy przy pomiarze i zapisujemy w wycenie.',
    home: {
      eyebrow: 'Systemy i okucia',
      title: 'Osiemdziesiąt dziewięć systemów, *jedna kuchnia*.',
      lead: 'Od okucią narożnych i podnośników po organizację szuflad i indukcję pod kamieniem. Pracujemy na okuciach Blum, Hettich, Kesseböhmer, Vauth-Sagel, Grass, Häfele i Salice.',
      more: 'Zobacz wszystkie systemy',
    },
    spec: {
      load: 'Udźwig',
      cabinet: 'Szerokość szafki',
      door: 'Drzwi',
      height: 'Wysokość',
      depth: 'Głębokość',
      length: 'Długość',
      width: 'Szerokość',
      travel: 'Skok',
      thickness: 'Grubość',
      capacity: 'Pojemność',
      power: 'Moc',
      voltage: 'Napięcie',
      diameter: 'Średnica',
      time: 'Czas',
      speed: 'Prędkość',
      airflow: 'Wydajność',
      rating: 'Klasa ochrony',
      glass: 'Szkło',
      gap: 'Szczelina',
    },
  },

  cta: {
    eyebrow: 'Bezpłatny pomiar i wycena',
    title: 'Ciekawi Cię, co da się zrobić *w Twoim wnętrzu*?',
    text: 'Przyjeżdżamy na bezpłatny pomiar w Hadze i okolicach. Potem otrzymujesz projekt z czytelną wyceną.',
  },

  legal: {
    privacy: {
      title: 'Polityka prywatności',
      intro:
        'To wersja robocza. Tekst nie został jeszcze sprawdzony przez prawnika, a dane firmy nie są kompletne.',
      sections: [
        {
          title: 'Kim jesteśmy',
          text: 'Haagse Maatkeukens z siedzibą w Hadze odpowiada za przetwarzanie danych osobowych opisane w tym dokumencie. Pełne dane firmy zostaną uzupełnione.',
        },
        {
          title: 'Jakie dane przetwarzamy',
          text: 'Dane, które sam nam przesyłasz w zapytaniu o wycenę: imię i nazwisko, adres e-mail, numer telefonu, kod pocztowy oraz treść wiadomości.',
        },
        {
          title: 'Jak działa formularz',
          text: 'Formularz niczego nie zapisuje i niczego nie wysyła na serwer. Otwiera Twój program pocztowy z gotową wiadomością, którą wysyłasz samodzielnie.',
        },
        {
          title: 'Do czego używamy danych',
          text: 'Do kontaktu z Tobą, umówienia pomiaru, przygotowania wyceny i realizacji zamówienia.',
        },
        {
          title: 'Pliki cookie i pamięć lokalna',
          text: 'Strona nie używa plików cookie śledzących ani reklamowych. Wybrany język jest zapisywany w pamięci lokalnej przeglądarki.',
        },
        {
          title: 'Podmioty trzecie',
          text: 'Czcionki są ładowane z Google Fonts; przy tym Twój adres IP jest przekazywany do Google. Strona jest utrzymywana u dostawcy hostingu. [Do uzupełnienia: podmioty przetwarzające i okresy przechowywania.]',
        },
        {
          title: 'Twoje prawa',
          text: 'Możesz poprosić o wgląd w swoje dane, ich poprawienie lub usunięcie. Możesz też złożyć skargę do holenderskiego organu ochrony danych (Autoriteit Persoonsgegevens).',
        },
      ],
    },
    terms: {
      title: 'Ogólne warunki',
      intro:
        'To wersja robocza. Tekst nie został jeszcze sprawdzony przez prawnika; z tej strony nie wynikają żadne prawa.',
      sections: [
        {
          title: 'Zakres stosowania',
          text: 'Warunki będą miały zastosowanie do wszystkich wycen i umów Haagse Maatkeukens. [Do opracowania.]',
        },
        {
          title: 'Wyceny',
          text: 'Pomiar i wycena są bezpłatne. Ceny na stronie są orientacyjne; wiążąca jest wycena. [Okres ważności do ustalenia.]',
        },
        {
          title: 'Ceny i płatność',
          text: 'Ceny zawierają VAT. Zaliczka {deposit}% przy zamówieniu, pozostała część po montażu.',
        },
        {
          title: 'Termin realizacji',
          text: 'Podany termin {weeksMin}–{weeksMax} tygodni jest terminem orientacyjnym, a nie ostatecznym. [Do opracowania.]',
        },
        {
          title: 'Montaż i podłączenia',
          text: 'Montaż przez nasz zespół jest w cenie. Podłączenie wody, prądu i gazu nie jest w cenie; podłączenia gazowe zawsze wykonuje uprawniony instalator.',
        },
        {
          title: 'Gwarancja i reklamacje',
          text: 'Obowiązuje gwarancja ustawowa. [Procedura reklamacyjna do opracowania.]',
        },
        {
          title: 'Prawo właściwe',
          text: 'Do wszystkich umów stosuje się prawo holenderskie. [Do opracowania.]',
        },
      ],
    },
  },

  notFound: {
    code: '404',
    title: 'Ta strona *nie istnieje*.',
    text: 'Strona, której szukasz, została przeniesiona albo nigdy nie istniała.',
  },

  footer: {
    tagline: 'Kuchnie, szafy wnękowe i zabudowy na wymiar. Jeden zespół z Hagi — od pomiaru po montaż.',
    menu: 'Menu',
    contact: 'Kontakt',
    legal: 'Informacje prawne',
    privacy: 'Polityka prywatności',
    terms: 'Ogólne warunki',
    kvk: 'KvK',
    btw: 'VAT (btw)',
    area: 'Haga i okolice',
    rights: 'Wszelkie prawa zastrzeżone.',
    pending: 'Dane firmy zostaną uzupełnione — strona jest w budowie.',
    draftTag: 'projekt',
  },
};
