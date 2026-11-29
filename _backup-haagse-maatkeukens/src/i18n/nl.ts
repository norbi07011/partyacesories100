/**
 * NEDERLANDS (standaardtaal). Dit bestand bepaalt ook het TYPE van de
 * woordenboeken: pl.ts en en.ts moeten exact dezelfde sleutels hebben.
 *
 * - `*tekst*` in een titel = cursief accent in messing.
 * - Variabelen tussen accolades komen uit src/content/pricing.ts:
 *   {weeksMin} {weeksMax} {deposit} {remainder} {demolition}
 *   Zet dus nooit zelf een bedrag of percentage in de tekst.
 */
export const nl = {
  meta: {
    systemen: {
      title: 'Systemen en beslag die wij toepassen — Haagse Maatkeukens',
      description:
        'Alle laden-, hoek-, lift- en uittreksystemen die wij in onze keukens en kasten verwerken, met maten, draagvermogen en fabrikant.',
    },
    oplossingen: {
      title: 'Slimme oplossingen voor keukenkasten — Haagse Maatkeukens',
      description:
        'Uitzwenkbare hoekkasten, apothekerskasten, kastliften, lades in de plint, greeploze fronten en meer. Het beslag waarmee wij verborgen opbergruimte maken.',
    },
    home: {
      title: 'Haagse Maatkeukens — keukens en kasten op maat in Den Haag',
      description:
        'Maatwerk keukens, inbouwkasten en kastenwanden. Eén team uit Den Haag, van inmeten tot montage. Levering en montage inbegrepen. Gratis inmeten en offerte.',
    },
    keukens: {
      title: 'Keukens op maat — Haagse Maatkeukens',
      description:
        'Een keuken op maat van uw ruimte: kasten, fronten, laminaat werkblad, beslag, levering en montage inbegrepen. Bekijk wat wel en niet in de prijs zit.',
    },
    kasten: {
      title: 'Inbouwkasten, kastenwanden en tv-meubels op maat — Haagse Maatkeukens',
      description:
        'Inbouwkasten van vloer tot plafond, kastenwanden en tv-meubels op maat. Geleverd en gemonteerd door ons eigen team uit Den Haag.',
    },
    pakketten: {
      title: 'Pakketten & prijzen — Haagse Maatkeukens',
      description:
        'Drie pakketten met vanaf-prijzen per strekkende meter, inclusief btw en montage. Bereken een eerste indicatie met de prijsindicator.',
    },
    werkwijze: {
      title: 'Werkwijze — van kennismaking tot montage — Haagse Maatkeukens',
      description:
        'Zo werken wij: kennismaking, gratis inmeten, ontwerp en offerte, productie en montage. Met streeftermijn, voorbereiding en betaling.',
    },
    offerte: {
      title: 'Gratis inmeten & offerte aanvragen — Haagse Maatkeukens',
      description:
        'Vraag gratis een inmeetafspraak en offerte aan voor uw keuken, inbouwkast of kastenwand in Den Haag en omgeving.',
    },
    faq: {
      title: 'Veelgestelde vragen — Haagse Maatkeukens',
      description:
        'Antwoorden op veelgestelde vragen over prijzen, streeftermijn, apparatuur, inmeten, garantie, werkgebied en betaling.',
    },
    privacy: {
      title: 'Privacyverklaring (concept) — Haagse Maatkeukens',
      description: 'Conceptversie van de privacyverklaring van Haagse Maatkeukens.',
    },
    voorwaarden: {
      title: 'Algemene voorwaarden (concept) — Haagse Maatkeukens',
      description: 'Conceptversie van de algemene voorwaarden van Haagse Maatkeukens.',
    },
    notFound: {
      title: 'Pagina niet gevonden — Haagse Maatkeukens',
      description: 'Deze pagina bestaat niet (meer).',
    },
  },

  common: {
    skip: 'Naar de inhoud',
    menu: 'Menu',
    menuOpen: 'Menu openen',
    menuClose: 'Menu sluiten',
    mainNav: 'Hoofdnavigatie',
    language: 'Taal',
    cta: 'Gratis inmeten & offerte',
    ctaShort: 'Offerte aanvragen',
    viewPackages: 'Bekijk pakketten',
    from: 'vanaf',
    perMetre: 'per strekkende meter',
    inclVat: 'incl. btw en montage',
    onRequest: 'Op aanvraag',
    illustration: 'Illustratie — geen foto van opgeleverd werk',
    included: 'Inbegrepen',
    excluded: 'Niet inbegrepen',
    draft: 'Concept — nog juridisch te laten controleren',
    backHome: 'Terug naar home',
    metresUnit: 'm',
  },

  nav: {
    systemen: 'Systemen',
    oplossingen: 'Oplossingen',
    home: 'Home',
    keukens: 'Keukens',
    kasten: 'Kasten',
    pakketten: 'Pakketten & prijzen',
    werkwijze: 'Werkwijze',
    faq: 'FAQ',
    offerte: 'Offerte',
  },

  media: {
    kitchen: 'Lijntekening: vooraanzicht van een keuken met onderkasten, bovenkasten en een hoge kast',
    wardrobe: 'Lijntekening: inbouwkast van vloer tot plafond met planken, hangruimte en lades',
    mediaWall: 'Lijntekening: kastenwand met tv-meubel, open vakken en gesloten kasten',
    section: 'Lijntekening: doorsnede van een onderkast met werkblad, front, korpus en plint',
    labels: {
      kitchen: 'Aanzicht — keuken',
      wardrobe: 'Aanzicht — inbouwkast',
      mediaWall: 'Aanzicht — kastenwand',
      section: 'Doorsnede — onderkast',
    },
  },

  home: {
    hero: {
      eyebrow: 'Maatwerk — Den Haag en omgeving',
      title: 'Keukens en kasten, *op maat gemaakt* voor uw huis.',
      lead: 'Eén team uit Den Haag, van inmeten tot montage. Wij ontwerpen uw keuken, inbouwkast of kastenwand op de millimeter, laten die maken in onze partnerwerkplaatsen in Polen en plaatsen alles zelf.',
      facts: [
        'Gratis inmeten en offerte',
        'Levering en montage inbegrepen',
        'Streeftermijn {weeksMin}–{weeksMax} weken',
      ],
    },
    pillars: {
      eyebrow: 'Waarom Haagse Maatkeukens',
      title: 'Drie dingen die wij *anders* doen.',
      items: [
        {
          title: 'Op maat gemaakt',
          text: 'Elke kast wordt gemaakt op de maten van uw ruimte. Een schuine wand, een nis of een laag plafond: het ontwerp past zich aan, niet andersom.',
        },
        {
          title: 'Eén team, één aanspreekpunt',
          text: 'Eén team begeleidt u van het inmeten tot en met de montage. U hoeft niets af te stemmen tussen verkoper, werkplaats en monteur.',
        },
        {
          title: 'Eén prijs, inclusief montage',
          text: 'Levering en montage door ons eigen team zitten in de prijs. In de offerte staat precies wat wel en niet is inbegrepen.',
        },
      ],
    },
    work: {
      eyebrow: 'Wat wij maken',
      title: 'Meubels die *precies passen*.',
      lead: 'Wij tonen hier geen projectfoto’s die niet van ons zijn. In plaats daarvan laten we zien wat wij voor u kunnen maken.',
      items: [
        {
          title: 'Keukens',
          text: 'Rechte opstelling, hoekkeuken of eiland: kasten, fronten en werkblad op maat van uw ruimte.',
          link: 'Meer over keukens',
        },
        {
          title: 'Inbouwkasten',
          text: 'Garderobekasten van vloer tot plafond, ook onder een schuin dak of in een nis.',
          link: 'Meer over kasten',
        },
        {
          title: 'Kastenwanden & tv-meubels',
          text: 'Wandmeubels voor woonkamer, werkkamer of hal, met open vakken en gesloten opbergruimte.',
          link: 'Meer over kastenwanden',
        },
      ],
    },
    materials: {
      eyebrow: 'Materialen',
      title: 'Van laminaat tot *fineer*.',
      lead: 'Het materiaal van de fronten bepaalt het pakket. Bij het inmeten bespreken we de mogelijkheden.',
      note: 'Kleurvlakken zijn illustraties, geen kleurstalen.',
    },
    process: {
      eyebrow: 'Werkwijze',
      title: 'In vijf stappen *van idee naar montage*.',
      lead: 'Streeftermijn: {weeksMin}–{weeksMax} weken. De planning voor uw project staat in de offerte.',
      more: 'Bekijk de werkwijze',
    },
    packages: {
      eyebrow: 'Pakketten & prijzen',
      title: 'Drie pakketten, *heldere vanaf-prijzen*.',
      lead: 'Prijzen per strekkende meter, inclusief btw, levering en montage. Apparatuur is niet inbegrepen.',
      more: 'Alle pakketten en prijsindicator',
    },
    faq: {
      eyebrow: 'Veelgestelde vragen',
      title: 'Goed om *vooraf te weten*.',
      more: 'Alle vragen bekijken',
    },
  },

  materials: {
    laminate: {
      name: 'Laminaat',
      text: 'Slijtvast en eenvoudig schoon te houden. De basis van pakket Essential, voor fronten en werkbladen.',
    },
    lacquer: {
      name: 'Mat gelakt',
      text: 'Egaal, mat gelakte fronten. Kleuren bespreken we bij het ontwerp. Onderdeel van pakket Signature.',
    },
    veneer: {
      name: 'Fineer',
      text: 'Houtfineer met een zichtbare nerf, bijvoorbeeld eiken. Onderdeel van pakket Signature.',
    },
    stone: {
      name: 'Steen',
      text: 'Stenen werkbladen zijn niet inbegrepen in onze pakketten. Bespreek uw wensen bij het inmeten.',
    },
  },

  process: {
    steps: [
      {
        title: 'Kennismaking',
        text: 'U vertelt wat u zoekt, per formulier, e-mail, telefoon of WhatsApp.',
        detail:
          'We stellen een paar vragen over de ruimte, uw wensen en uw budget, en plannen een afspraak voor het inmeten. Heeft u al een plattegrond of foto’s van de ruimte? Stuur ze gerust mee.',
      },
      {
        title: 'Inmeten',
        text: 'Wij komen gratis bij u thuis inmeten.',
        detail:
          'We meten de ruimte op en bespreken met u de indeling, de materialen en het pakket dat daarbij past. Ook kijken we waar de aansluitingen voor water, elektra en eventueel gas zitten.',
      },
      {
        title: 'Ontwerp & offerte',
        text: 'U ontvangt een ontwerp met een heldere offerte.',
        detail:
          'In de offerte staat wat is inbegrepen, wat niet, en wat de streeftermijn is. De offerte is gratis. Pas na uw akkoord gaan we verder.',
      },
      {
        title: 'Productie',
        text: 'Uw kasten worden op maat gemaakt.',
        detail:
          'Na uw akkoord en de aanbetaling van {deposit}% worden de kasten gemaakt in onze partnerwerkplaatsen in Polen. Wij houden u op de hoogte van de planning.',
      },
      {
        title: 'Montage',
        text: 'Ons eigen team levert en monteert.',
        detail:
          'Ons team uit Den Haag brengt alles naar binnen en monteert het bij u thuis. Na de montage lopen we het resultaat samen met u na. Daarna betaalt u het restant.',
      },
    ],
  },

  packages: {
    keukenTitle: 'Keukens',
    kastTitle: 'Kasten',
    essential: {
      name: 'Essential',
      tagline: 'Laminaat',
      keuken: {
        text: 'Een complete keuken op maat met fronten in laminaat.',
        features: [
          'Kasten op maat van uw ruimte',
          'Fronten in laminaat',
          'Laminaat werkblad',
          'Beslag, levering en montage',
        ],
      },
      kast: {
        text: 'Een inbouwkast of kastenwand op maat in laminaat.',
        features: [
          'Kast op maat van uw ruimte',
          'Fronten in laminaat',
          'Indeling in overleg',
          'Beslag, levering en montage',
        ],
      },
    },
    signature: {
      name: 'Signature',
      tagline: 'Mat gelakt of fineer',
      keuken: {
        text: 'Een keuken op maat met mat gelakte fronten of fronten in fineer.',
        features: [
          'Kasten op maat van uw ruimte',
          'Fronten mat gelakt of in fineer',
          'Laminaat werkblad',
          'Beslag, levering en montage',
        ],
      },
      kast: {
        text: 'Een kast of kastenwand op maat, mat gelakt of in fineer.',
        features: [
          'Kast op maat van uw ruimte',
          'Fronten mat gelakt of in fineer',
          'Indeling in overleg',
          'Beslag, levering en montage',
        ],
      },
    },
    atelier: {
      name: 'Atelier',
      tagline: 'Volledig maatwerk',
      keuken: {
        text: 'Voor een ontwerp dat buiten de pakketten valt: afwijkende maten, vormen of materialen.',
        features: [
          'Ontwerp volledig naar uw wens',
          'Materialen in overleg',
          'Prijs na inmeten en ontwerp',
          'Levering en montage',
        ],
      },
      kast: {
        text: 'Voor een kast of wandmeubel dat buiten de pakketten valt.',
        features: [
          'Ontwerp volledig naar uw wens',
          'Materialen in overleg',
          'Prijs na inmeten en ontwerp',
          'Levering en montage',
        ],
      },
    },
    choose: 'Offerte voor dit pakket',
  },

  keukens: {
    hero: {
      eyebrow: 'Keukens',
      title: 'Een keuken die *precies past*.',
      lead: 'Wij maken uw keuken op de maten van uw ruimte en plaatsen die zelf. Hieronder leest u wat in de prijs zit, wat niet, en uit welke materialen u kunt kiezen.',
    },
    scope: {
      eyebrow: 'Wat krijgt u',
      title: 'Duidelijk wat *wel en niet* in de prijs zit.',
      included: [
        'Keukenkasten op maat: onder-, boven- en hoge kasten',
        'Fronten volgens het gekozen pakket',
        'Laminaat werkblad',
        'Beslag: scharnieren, ladegeleiders en grepen',
        'Levering bij u thuis',
        'Montage door ons eigen team',
      ],
      excluded: [
        'Apparatuur, zoals oven, kookplaat, afzuigkap, koelkast en vaatwasser',
        'Stenen werkbladen',
        'Aansluiten van water en afvoer',
        'Elektrische aansluitingen',
        'Gasaansluitingen',
      ],
      gasNote:
        'Een gasaansluiting wordt altijd uitgevoerd door een erkend installateur, niet door ons.',
    },
    options: {
      eyebrow: 'Fronten en materialen',
      title: 'Het front bepaalt *het karakter*.',
      lead: 'U kiest uit drie soorten fronten. Het werkblad is standaard van laminaat.',
    },
    anatomy: {
      eyebrow: 'Opbouw',
      title: 'Hoe een onderkast *is opgebouwd*.',
      parts: ['Werkblad', 'Front', 'Korpus', 'Legplank', 'Plint'],
    },
    packages: {
      eyebrow: 'Pakketten',
      title: 'Drie pakketten voor *uw keuken*.',
      lead: 'Vanaf-prijzen per strekkende meter, inclusief btw, levering en montage. Apparatuur is niet inbegrepen.',
    },
  },

  kasten: {
    hero: {
      eyebrow: 'Kasten',
      title: 'Opbergruimte die *in de wand verdwijnt*.',
      lead: 'Inbouwkasten, kastenwanden en tv-meubels, gemaakt op de maten van uw ruimte en gemonteerd door ons eigen team.',
    },
    types: {
      eyebrow: 'Wat wij maken',
      title: 'Drie soorten *maatwerk*.',
      items: [
        {
          title: 'Inbouwkasten',
          text: 'Garderobekasten van vloer tot plafond en van wand tot wand. Ook voor een nis, een schuin dak of de ruimte onder de trap.',
        },
        {
          title: 'Kastenwanden',
          text: 'Een wand met gesloten kasten en open vakken, voor woonkamer, werkkamer, slaapkamer of hal.',
        },
        {
          title: 'Tv-meubels',
          text: 'Een tv-meubel op maat, los of als onderdeel van een kastenwand, met ruimte voor apparatuur en kabels.',
        },
      ],
    },
    scope: {
      eyebrow: 'Wat krijgt u',
      title: 'Duidelijk wat *wel en niet* in de prijs zit.',
      included: [
        'Kast op maat: korpus, planken en indeling',
        'Fronten of deuren volgens het gekozen pakket',
        'Beslag: scharnieren, ladegeleiders, grepen en garderobestangen',
        'Levering bij u thuis',
        'Montage door ons eigen team',
      ],
      excluded: [
        'Elektrische aansluitingen, bijvoorbeeld voor verlichting',
        'Apparatuur, zoals tv en audio',
        'Bouwkundig werk aan wanden, vloeren en plafonds',
      ],
      note: 'Twijfelt u of iets is inbegrepen? In de offerte staat het per onderdeel.',
    },
    options: {
      eyebrow: 'Fronten en materialen',
      title: 'Rustig vlak of *zichtbare nerf*.',
      lead: 'Voor kasten kiest u uit dezelfde fronten als voor keukens.',
    },
    packages: {
      eyebrow: 'Pakketten',
      title: 'Drie pakketten voor *uw kast*.',
      lead: 'Vanaf-prijzen per strekkende meter, inclusief btw, levering en montage.',
    },
  },

  pricing: {
    hero: {
      eyebrow: 'Pakketten & prijzen',
      title: 'Drie pakketten, *heldere vanaf-prijzen*.',
      lead: 'Alle prijzen zijn indicatieve vanaf-prijzen per strekkende meter, inclusief btw, levering en montage. De definitieve prijs staat in uw offerte, na het inmeten.',
    },
    excludedNote:
      'Niet inbegrepen: apparatuur, stenen werkbladen en het aansluiten van water, elektra en gas. Een gasaansluiting wordt altijd door een erkend installateur gedaan.',
    indicator: {
      eyebrow: 'Prijsindicator',
      title: 'Een eerste *indicatie* in een minuut.',
      lead: 'Kies het type, het pakket en de lengte. U ziet direct een indicatieve bandbreedte.',
      type: 'Type',
      typeKeuken: 'Keuken',
      typeKast: 'Kast',
      package: 'Pakket',
      length: 'Lengte in strekkende meters',
      demolition: 'Oude keuken demonteren',
      demolitionHint: 'Indicatief + {demolition}',
      result: 'Indicatie',
      range: '{low} – {high}',
      calc: '{metres} m × {price} per meter, als bandbreedte van −{minus}% tot +{plus}%',
      calcDemolition: 'inclusief {demolition} voor het demonteren van de oude keuken',
      onRequestTitle: 'Op aanvraag',
      onRequestText:
        'Pakket Atelier is volledig maatwerk. Daar hoort geen vaste meterprijs bij; u ontvangt een prijs na het inmeten en het ontwerp.',
      disclaimer:
        'Dit is een indicatie en geen offerte. De bedragen zijn inclusief btw, levering en montage en exclusief apparatuur. Uw ruimte, indeling en materiaalkeuze bepalen de definitieve prijs. Die ontvangt u in een offerte, na het gratis inmeten.',
      cta: 'Vraag een offerte aan met deze keuze',
    },
  },

  werkwijze: {
    hero: {
      eyebrow: 'Werkwijze',
      title: 'Van kennismaking *tot montage*.',
      lead: 'Eén team begeleidt u in vijf stappen. Zo weet u vooraf wat er gebeurt, wat het kost en wat wij van u nodig hebben.',
    },
    leadTime: {
      eyebrow: 'Planning',
      title: 'Streeftermijn: *{weeksMin}–{weeksMax} weken*.',
      text: 'Wij streven naar een doorlooptijd van {weeksMin} tot {weeksMax} weken. Dat is een streeftermijn, geen garantie: de werkelijke termijn hangt af van het ontwerp, de materialen en de planning van de werkplaats. De planning voor uw project staat in de offerte.',
    },
    prepare: {
      eyebrow: 'Voorbereiding',
      title: 'Wat wij *van u* nodig hebben.',
      items: [
        'Een lege, toegankelijke ruimte op de dag van de montage.',
        'Wanden en vloer zijn klaar: stuc-, tegel- en schilderwerk is afgerond en droog.',
        'Aansluitingen voor water, elektra en gas zitten op de afgesproken plek. Uw eigen installateur verzorgt die.',
        'De merken en typenummers van uw apparatuur, vóór het ontwerp. Zo stemmen wij de kasten erop af.',
        'Bereikbaarheid: laat het weten als er geen lift is, de trap smal is of parkeren lastig is.',
      ],
    },
    payment: {
      eyebrow: 'Betaling',
      title: 'Aanbetaling *{deposit}%*, restant na montage.',
      text: 'Aanbetaling {deposit}% bij opdracht, restant na montage. De bedragen en betaalmomenten staan in uw offerte.',
      deposit: 'Aanbetaling bij opdracht',
      remainder: 'Restant na montage',
    },
  },

  offerte: {
    hero: {
      eyebrow: 'Offerte',
      title: 'Gratis inmeten *& offerte*.',
      lead: 'Vertel kort wat u zoekt. Wij nemen contact met u op om een inmeetafspraak te plannen. Het inmeten en de offerte zijn gratis.',
    },
    form: {
      title: 'Uw aanvraag',
      required: 'Velden met * zijn verplicht.',
      name: 'Naam',
      email: 'E-mailadres',
      phone: 'Telefoonnummer',
      postcode: 'Postcode',
      postcodeHint: 'Bijvoorbeeld 2511 AB',
      type: 'Waar gaat het om?',
      typeOptions: {
        keuken: 'Keuken',
        kast: 'Inbouwkast',
        kastenwand: 'Kastenwand of tv-meubel',
        anders: 'Iets anders',
      },
      length: 'Lengte bij benadering (in meters)',
      lengthHint: 'Een schatting is genoeg. Laat leeg als u het niet weet.',
      package: 'Pakket',
      packageUnknown: 'Weet ik nog niet',
      message: 'Uw bericht',
      messageHint: 'Bijvoorbeeld: indeling, wensen, gewenste periode.',
      consent:
        'Ik ga ermee akkoord dat Haagse Maatkeukens mijn gegevens gebruikt om contact met mij op te nemen over deze aanvraag.',
      privacyLink: 'Lees de privacyverklaring (concept)',
      submit: 'Aanvraag versturen',
      how: 'Er is nog geen automatische verzending. Na het klikken opent uw eigen e-mailprogramma met een ingevuld bericht; u verstuurt het zelf. Er worden geen gegevens naar derden gestuurd.',
      errors: {
        summary: 'Controleer de gemarkeerde velden.',
        name: 'Vul uw naam in.',
        email: 'Vul een geldig e-mailadres in.',
        phone: 'Vul een geldig telefoonnummer in.',
        postcode: 'Vul een geldige postcode in, bijvoorbeeld 2511 AB.',
        type: 'Kies waar uw aanvraag over gaat.',
        length: 'Vul een getal tussen 0,5 en 30 in, of laat het veld leeg.',
        consent: 'Geef toestemming om contact met u op te nemen.',
      },
      success: {
        title: 'Uw e-mailprogramma wordt geopend.',
        text: 'Uw aanvraag staat klaar als e-mail. Controleer het bericht en klik op verzenden. Opent er niets? Gebruik dan een van de knoppen hieronder.',
        openMail: 'Open de e-mail opnieuw',
        whatsapp: 'Stuur via WhatsApp',
        edit: 'Aanvraag aanpassen',
      },
      mail: {
        subject: 'Offerteaanvraag — {type}',
        intro: 'Offerteaanvraag via de website',
        none: '—',
      },
      placeholderWarning:
        'Let op: het e-mailadres en telefoonnummer van het bedrijf zijn nog placeholders (zie src/content/company.ts). Het formulier werkt pas echt als die zijn ingevuld.',
    },
    aside: {
      title: 'Wat gebeurt er daarna?',
      items: [
        'Wij nemen contact met u op en plannen een afspraak.',
        'Wij komen gratis bij u thuis inmeten.',
        'U ontvangt een ontwerp met een offerte.',
      ],
      directTitle: 'Liever direct contact?',
      whatsapp: 'WhatsApp',
      area: 'Werkgebied: Den Haag en omgeving',
    },
  },

  faq: {
    hero: {
      eyebrow: 'Veelgestelde vragen',
      title: 'Goed om *vooraf te weten*.',
      lead: 'Staat uw vraag er niet tussen? Stel hem gerust bij uw aanvraag.',
    },
    items: [
      {
        q: 'Wat is inbegrepen in de prijs?',
        a: 'De kasten op maat, de fronten, het beslag, de levering en de montage door ons eigen team. Bij keukens hoort daar een laminaat werkblad bij. Alle prijzen op deze website zijn inclusief btw.',
      },
      {
        q: 'Wat is niet inbegrepen?',
        a: 'Apparatuur, stenen werkbladen en het aansluiten van water, elektra en gas. Een gasaansluiting wordt altijd door een erkend installateur gedaan.',
      },
      {
        q: 'Hoe lang duurt het?',
        a: 'Onze streeftermijn is {weeksMin}–{weeksMax} weken. Dat is een streven en geen garantie: de werkelijke termijn hangt af van het ontwerp, de materialen en de planning. De planning voor uw project staat in de offerte.',
      },
      {
        q: 'Leveren jullie ook apparatuur?',
        a: 'Nee. Apparatuur zit niet in onze prijzen en u koopt die zelf. Geeft u ons vóór het ontwerp de merken en typenummers door, dan stemmen wij de kasten daarop af.',
      },
      {
        q: 'Hoe werkt het inmeten, en wat kost het?',
        a: 'Het inmeten is gratis. Wij komen bij u thuis, meten de ruimte op en bespreken uw wensen. Daarna ontvangt u een ontwerp met een offerte. Ook de offerte is gratis.',
      },
      {
        q: 'Welke garantie krijg ik?',
        a: 'U heeft recht op de wettelijke garantie: wat wij leveren moet voldoen aan wat u er redelijkerwijs van mag verwachten. Is er iets niet in orde, neem dan contact met ons op.',
      },
      {
        q: 'In welke regio werken jullie?',
        a: 'Wij werken in Den Haag en omgeving. Woont u elders in de Randstad? Vraag gerust of wij ook bij u komen.',
      },
      {
        q: 'Hoe verloopt de betaling?',
        a: 'Aanbetaling {deposit}% bij opdracht, restant na montage. De bedragen staan in uw offerte.',
      },
      {
        q: 'Kunnen jullie mijn oude keuken verwijderen?',
        a: 'Ja, het demonteren van uw oude keuken kan als optie. Reken indicatief op {demolition}. De definitieve prijs staat in de offerte.',
      },
      {
        q: 'Zijn de prijzen op de website definitief?',
        a: 'Nee. Het zijn indicatieve vanaf-prijzen per strekkende meter. Uw ruimte, indeling en materiaalkeuze bepalen de uiteindelijke prijs. Die ontvangt u in een offerte, na het inmeten.',
      },
    ],
  },

  solutions: {
    hero: {
      eyebrow: 'Slimme oplossingen',
      title: 'Ruimte die u *niet ziet*, maar wel gebruikt.',
      lead: 'Een moderne keuken wint het niet met meer kastjes, maar met beslag dat de ruimte bruikbaar maakt: hoeken die naar buiten zwenken, rekken die naar beneden komen, lades in de plint. Hieronder staat wat wij toepassen.',
    },
    filter: 'Filter op plek in de keuken',
    hardware: 'Beslag',
    brandNote: 'Merknamen staan hier alleen om het beslag te benoemen en zijn eigendom van hun fabrikanten. Welk merk in uw keuken komt, bespreken we bij het inmeten en staat in de offerte.',
    empty: 'Voor deze plek staat nog niets in de catalogus.',
    count: '{count} oplossingen',
    home: {
      eyebrow: 'Slimme oplossingen',
      title: 'Verborgen ruimte, *slim beslag*.',
      lead: 'Hoeken die naar buiten zwenken, rekken die naar beneden komen, lades in de plint. Dit is waar wij ons op richten.',
      more: 'Bekijk alle oplossingen',
    },
    zones: {
      all: 'Alles',
      onder: 'Onderkasten',
      hoog: 'Hoge kasten',
      boven: 'Bovenkasten',
      lade: 'Lades',
      front: 'Fronten',
      werkblad: 'Werkblad & eiland',
    },
    items: {
      hoekkastUitzwenk: {
        name: 'Uitzwenkbare hoekkast',
        text: 'De dode hoek wordt een lade. De manden zwenken naar buiten en schuiven naar u toe, zodat u ook achterin alles kunt pakken.',
        alt: 'Schema: hoekkast waarvan de manden naar buiten zwenken en naar voren schuiven',
      },
      hoekkastCarrousel: {
        name: 'Draaiplateau in de hoek',
        text: 'Twee nierplateaus draaien met de deur mee naar buiten. Rustig in gebruik en geschikt voor zware pannen.',
        alt: 'Schema: hoekkast met twee draaiende nierplateaus',
      },
      apothekerskast: {
        name: 'Apothekerskast',
        text: 'Een smalle hoge lade die in zijn geheel naar buiten komt. U ziet de hele voorraad in één keer, van voor tot achter.',
        alt: 'Schema: hoge kast met een smalle uittrekbare voorraadlade',
      },
      ladenToren: {
        name: 'Ladenkast tot aan het blad',
        text: 'Hoge lades in plaats van deuren met planken. Alles komt naar u toe; niets verdwijnt achterin.',
        alt: 'Schema: onderkast met drie lades, de middelste open',
      },
      kastlift: {
        name: 'Kastlift in de bovenkast',
        text: 'Het rek komt naar beneden en naar voren. De bovenste plank wordt bruikbaar zonder opstapje.',
        alt: 'Schema: bovenkast waarvan het rek omlaag en naar voren komt',
      },
      klepDeur: {
        name: 'Klep die omhoog blijft staan',
        text: 'De deur gaat omhoog en blijft hangen waar u hem loslaat. Niemand stoot zijn hoofd tegen een openstaande deur.',
        alt: 'Schema: bovenkast met een klep die omhoog openklapt',
      },
      vouwklep: {
        name: 'Vouwklep',
        text: 'Een hoge klep vouwt in tweeën en neemt zo maar de halve hoogte in beslag. Handig onder een laag plafond of een schuin dak.',
        alt: 'Schema: bovenkast met een klep die in tweeën vouwt',
      },
      rolluikkast: {
        name: 'Rolluikkast voor apparatuur',
        text: 'Koffiemachine, broodrooster en snoeren achter een rolluik. Open laten staan mag; dicht is het werkblad weer leeg.',
        alt: 'Schema: kast met een rolluik waarachter apparatuur staat',
      },
      binnenlade: {
        name: 'Lade achter het front',
        text: 'Een tweede lade achter de voorste, of een ondiepe lade boven een diepe. Ruimte die anders leeg blijft.',
        alt: 'Schema: lade met daarin een tweede, kleinere lade',
      },
      ladeIndeling: {
        name: 'Indeling in de lade',
        text: 'Vakverdelers voor bestek, messen, kruiden en pannen. Alles heeft een plek, dus niets schuift door elkaar.',
        alt: 'Schema: bovenaanzicht van een lade met vakverdelers',
      },
      plintlade: {
        name: 'Lade in de plint',
        text: 'De ruimte onder de onderkasten, normaal verloren, wordt een platte lade voor bakplaten of schoonmaakspullen.',
        alt: 'Schema: onderkast met een platte lade in de plint',
      },
      afvalscheiding: {
        name: 'Afvalscheiding in de kast',
        text: 'Twee tot vijf bakken op een uittrekbeugel, achter één front. Geen losse emmers meer in de keuken.',
        alt: 'Schema: onderkast met twee afvalbakken op een uittrekbeugel',
      },
      spoelkast: {
        name: 'Uittrekbak om de sifon',
        text: 'Een uittrekbak die om de afvoer heen is uitgespaard, zodat ook de spoelkast echte opbergruimte wordt.',
        alt: 'Schema: spoelkast met uittrekbakken rondom de afvoer',
      },
      greeploos: {
        name: 'Greeploze fronten',
        text: 'Een profiel in plaats van grepen, of een front dat opengaat als u het aantikt. Een strak vlak zonder uitstekende delen.',
        alt: 'Schema: doorsnede van een greeploos front met profiel onder het werkblad',
      },
      wegschuifDeuren: {
        name: 'Deuren die in de kast verdwijnen',
        text: 'De deuren openen en schuiven daarna opzij de kast in. Open als u de keuken of werkplek gebruikt, dicht als u klaar bent.',
        alt: 'Schema: kast waarvan de deuren opzij in de kast schuiven',
      },
      stopcontactWerkblad: {
        name: 'Stopcontact uit het werkblad',
        text: 'Een blok dat uit het blad omhoogkomt als u het nodig heeft en daarna weer verdwijnt. Geen vaste contactdoos in het zicht.',
        alt: 'Schema: werkblad met een stopcontact dat omhoogkomt',
      },
      smalleUittrek: {
        name: 'Smalle uittrekkast',
        text: 'Een kast van 15 tot 30 cm die helemaal naar buiten komt, voor olie, flessen en kruiden. Past in een restmaat waar anders niets past.',
        alt: 'Schema: smalle uittrekkast naast een gewone onderkast',
      },
      hoekLade: {
        name: 'Lades in de hoek',
        text: 'Lades achter een schuin front. De hoek wordt bereikbaar zonder draaiplateau en zonder dat u hoeft te bukken.',
        alt: 'Schema: hoekkast met een lade achter een schuin front',
      },
      verlichting: {
        name: 'Verlichting in de kast',
        text: 'Licht onder de bovenkasten, in de lades en in de plint. Het werkblad is goed verlicht en de keuken krijgt ’s avonds een rustige gloed.',
        alt: 'Schema: keuken met verlichting onder de bovenkast, in een lade en in de plint',
      },
      glasFront: {
        name: 'Glasfront in een aluminium kader',
        text: 'Een smal aluminium profiel met glas. Lichter dan een dichte kast en u ziet waar iets staat.',
        alt: 'Schema: bovenkast met twee glasdeuren in een aluminium kader',
      },
      uittrekTafel: {
        name: 'Tafel uit de kast',
        text: 'Een blad dat uit de onderkast schuift en dienst doet als extra werkruimte of ontbijttafel. Daarna verdwijnt het weer.',
        alt: 'Schema: onderkast met een blad dat naar buiten schuift',
      },
      afzuigInWerkblad: {
        name: 'Afzuiging in het werkblad',
        text: 'De afzuiging zit naast of onder de kookplaat in plaats van boven uw hoofd. Vrij zicht en geen kap in de weg.',
        alt: 'Schema: kookplaat met afzuiging in het werkblad en het kanaal in de onderkast',
      },
      verstelbareHoogte: {
        name: 'Werkblad op verstelbare hoogte',
        text: 'Het blad of de bovenkast gaat omhoog en omlaag. Prettig als twee mensen van verschillende lengte koken, of bij een rolstoel.',
        alt: 'Schema: werkblad dat in hoogte wordt versteld',
      },
      draadloosLaden: {
        name: 'Draadloos laden in het blad',
        text: 'Een laadpunt onder het werkblad. U legt de telefoon op de gemarkeerde plek en hij laadt; er is niets te zien.',
        alt: 'Schema: werkblad met een draadloos laadpunt en een telefoon erop',
      },
      dunWerkblad: {
        name: 'Dun werkblad in gesinterde steen',
        text: 'Een blad van 8 tot 12 mm in plaats van 3 tot 4 cm. De keuken oogt lichter en strakker.',
        alt: 'Schema: doorsnede van een onderkast met een heel dun werkblad',
      },
      plintstofzuiger: {
        name: 'Stofzuigeraansluiting in de plint',
        text: 'U veegt het vuil naar een opening in de plint en het verdwijnt. Geen blik en stoffer meer nodig.',
        alt: 'Schema: plint met een zuigopening waar vuil naartoe wordt geveegd',
      },
      onzichtbareKookplaat: {
        name: 'Kookplaat onder het blad',
        text: 'De inductie zit onder de steen. U ziet alleen twee markeringen; als er niet gekookt wordt, is het gewoon werkblad.',
        alt: 'Schema: werkblad met de kookzones onzichtbaar eronder',
      },
      apparatuurAchterFront: {
        name: 'Apparatuur achter een eigen front',
        text: 'Koelkast, vriezer of vaatwasser krijgt hetzelfde front als de kasten ernaast. De keuken blijft één doorlopend vlak.',
        alt: 'Schema: hoge kast met een apparaat achter een opengedraaid front',
      },
    },
  },

  systems: {
    hero: {
      eyebrow: 'Systemen & beslag',
      title: 'Het beslag waar een keuken *op draait*.',
      lead: 'Dit is de volledige lijst van systemen die wij verwerken, van hoekbeslag tot liften, lade-indelingen en inductie onder de steen. Per systeem staan de fabrikant, de maten en het draagvermogen die de fabrikant opgeeft.',
    },
    filterMaker: 'Fabrikant',
    filterZone: 'Plek in de keuken',
    all: 'Alles',
    count: '{count} systemen',
    newBadge: 'nieuw 2025/26',
    link: 'Fabrikantpagina',
    empty: 'Geen systemen met deze combinatie.',
    note: 'De maten en gewichten komen uit opgaven van de fabrikanten en zijn hier samengevat; de fabrikantpagina is leidend. Merknamen zijn eigendom van hun fabrikanten en staan hier om het beslag te benoemen. Welk systeem in uw keuken komt, bespreken we bij het inmeten en staat in de offerte.',
    home: {
      eyebrow: 'Systemen & beslag',
      title: 'Negenentachtig systemen, *één keuken*.',
      lead: 'Van hoekbeslag en liften tot lade-indelingen en inductie onder de steen. Wij werken met het beslag van Blum, Hettich, Kesseböhmer, Vauth-Sagel, Grass, Häfele en Salice.',
      more: 'Bekijk alle systemen',
    },
    spec: {
      load: 'Draagvermogen',
      cabinet: 'Kastbreedte',
      door: 'Deur',
      height: 'Hoogte',
      depth: 'Diepte',
      length: 'Lengte',
      width: 'Breedte',
      travel: 'Slag',
      thickness: 'Dikte',
      capacity: 'Inhoud',
      power: 'Vermogen',
      voltage: 'Spanning',
      diameter: 'Diameter',
      time: 'Tijd',
      speed: 'Snelheid',
      airflow: 'Luchtdebiet',
      rating: 'Beschermklasse',
      glass: 'Glas',
      gap: 'Spleet',
    },
  },

  cta: {
    eyebrow: 'Gratis inmeten & offerte',
    title: 'Benieuwd wat er *in uw ruimte* kan?',
    text: 'Wij komen gratis bij u inmeten in Den Haag en omgeving. Daarna ontvangt u een ontwerp met een heldere offerte.',
  },

  legal: {
    privacy: {
      title: 'Privacyverklaring',
      intro:
        'Dit is een conceptversie. De tekst is nog niet juridisch gecontroleerd en de bedrijfsgegevens zijn nog niet volledig.',
      sections: [
        {
          title: 'Wie zijn wij',
          text: 'Haagse Maatkeukens, gevestigd in Den Haag, is verantwoordelijk voor de verwerking van persoonsgegevens zoals beschreven in deze verklaring. De volledige bedrijfsgegevens volgen.',
        },
        {
          title: 'Welke gegevens wij verwerken',
          text: 'De gegevens die u zelf aan ons stuurt bij een offerteaanvraag: naam, e-mailadres, telefoonnummer, postcode en de inhoud van uw bericht.',
        },
        {
          title: 'Hoe het formulier werkt',
          text: 'Het offerteformulier slaat niets op en stuurt niets naar een server. Het opent uw eigen e-mailprogramma met een ingevuld bericht, dat u zelf verstuurt.',
        },
        {
          title: 'Waarvoor wij uw gegevens gebruiken',
          text: 'Om contact met u op te nemen, een inmeetafspraak te plannen, een offerte te maken en een opdracht uit te voeren.',
        },
        {
          title: 'Cookies en lokale opslag',
          text: 'Deze website plaatst geen tracking- of advertentiecookies. Uw taalkeuze wordt opgeslagen in de lokale opslag van uw browser.',
        },
        {
          title: 'Derden',
          text: 'De lettertypen worden geladen via Google Fonts; daarbij wordt uw IP-adres aan Google doorgegeven. De website wordt gehost bij een hostingprovider. [Nog aan te vullen: verwerkers en bewaartermijnen.]',
        },
        {
          title: 'Uw rechten',
          text: 'U kunt ons vragen om inzage, correctie of verwijdering van uw gegevens. U kunt ook een klacht indienen bij de Autoriteit Persoonsgegevens.',
        },
      ],
    },
    terms: {
      title: 'Algemene voorwaarden',
      intro:
        'Dit is een conceptversie. De tekst is nog niet juridisch gecontroleerd; aan deze pagina kunnen geen rechten worden ontleend.',
      sections: [
        {
          title: 'Toepasselijkheid',
          text: 'Deze voorwaarden gaan gelden voor alle offertes en overeenkomsten van Haagse Maatkeukens. [Nog uit te werken.]',
        },
        {
          title: 'Offertes',
          text: 'Het inmeten en de offerte zijn gratis. Prijzen op de website zijn indicatief; de offerte is leidend. [Geldigheidsduur nog te bepalen.]',
        },
        {
          title: 'Prijzen en betaling',
          text: 'Prijzen zijn inclusief btw. Aanbetaling {deposit}% bij opdracht, restant na montage.',
        },
        {
          title: 'Levertijd',
          text: 'De genoemde termijn van {weeksMin}–{weeksMax} weken is een streeftermijn en geen fatale termijn. [Nog uit te werken.]',
        },
        {
          title: 'Montage en aansluitingen',
          text: 'Montage door ons eigen team is inbegrepen. Het aansluiten van water, elektra en gas is niet inbegrepen; gasaansluitingen worden altijd door een erkend installateur uitgevoerd.',
        },
        {
          title: 'Garantie en klachten',
          text: 'De wettelijke garantie is van toepassing. [Klachtenprocedure nog uit te werken.]',
        },
        {
          title: 'Toepasselijk recht',
          text: 'Op alle overeenkomsten is Nederlands recht van toepassing. [Nog uit te werken.]',
        },
      ],
    },
  },

  notFound: {
    code: '404',
    title: 'Deze pagina *bestaat niet*.',
    text: 'De pagina die u zoekt is verplaatst of heeft nooit bestaan.',
  },

  footer: {
    tagline: 'Keukens, inbouwkasten en kastenwanden op maat. Eén team uit Den Haag, van inmeten tot montage.',
    menu: 'Menu',
    contact: 'Contact',
    legal: 'Juridisch',
    privacy: 'Privacyverklaring',
    terms: 'Algemene voorwaarden',
    kvk: 'KvK',
    btw: 'Btw',
    area: 'Den Haag en omgeving',
    rights: 'Alle rechten voorbehouden.',
    pending: 'Bedrijfsgegevens volgen — deze website is in opbouw.',
    draftTag: 'concept',
  },
};

export type Dictionary = typeof nl;
