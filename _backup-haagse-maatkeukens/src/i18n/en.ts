import type { Dictionary } from './nl';

/** ENGLISH. Same keys as nl.ts (enforced by TypeScript). */
export const en: Dictionary = {
  meta: {
    systemen: {
      title: 'Systems and hardware we fit — Haagse Maatkeukens',
      description:
        'Every drawer, corner, lift and pull-out system we fit in our kitchens and cabinets, with sizes, load ratings and manufacturer.',
    },
    oplossingen: {
      title: 'Smart kitchen storage solutions — Haagse Maatkeukens',
      description:
        'Swing-out corner units, tall larder pull-outs, pull-down wall shelves, plinth drawers, handleless fronts and more: the hardware we use to create hidden storage.',
    },
    home: {
      title: 'Haagse Maatkeukens — made-to-measure kitchens and cabinetry in The Hague',
      description:
        'Made-to-measure kitchens, fitted wardrobes and wall units. One team from The Hague, from measuring to installation. Delivery and installation included. Free measuring visit and quote.',
    },
    keukens: {
      title: 'Made-to-measure kitchens — Haagse Maatkeukens',
      description:
        'A kitchen built to the dimensions of your room: cabinets, fronts, laminate worktop, hardware, delivery and installation included. See what is and is not in the price.',
    },
    kasten: {
      title: 'Fitted wardrobes, wall units and TV units — Haagse Maatkeukens',
      description:
        'Floor-to-ceiling fitted wardrobes, wall units and TV units made to measure. Delivered and installed by our own team from The Hague.',
    },
    pakketten: {
      title: 'Packages & prices — Haagse Maatkeukens',
      description:
        'Three packages with "from" prices per running metre, including VAT and installation. Get a first indication with the price indicator.',
    },
    werkwijze: {
      title: 'How we work — from first contact to installation — Haagse Maatkeukens',
      description:
        'How we work: first contact, free measuring visit, design and quote, production and installation. With target lead time, preparation and payment.',
    },
    offerte: {
      title: 'Free measuring visit & quote — Haagse Maatkeukens',
      description:
        'Request a free measuring visit and quote for your kitchen, fitted wardrobe or wall unit in The Hague area.',
    },
    faq: {
      title: 'Frequently asked questions — Haagse Maatkeukens',
      description:
        'Answers to common questions about prices, lead time, appliances, measuring, warranty, service area and payment.',
    },
    privacy: {
      title: 'Privacy statement (draft) — Haagse Maatkeukens',
      description: 'Draft version of the Haagse Maatkeukens privacy statement.',
    },
    voorwaarden: {
      title: 'Terms and conditions (draft) — Haagse Maatkeukens',
      description: 'Draft version of the Haagse Maatkeukens terms and conditions.',
    },
    notFound: {
      title: 'Page not found — Haagse Maatkeukens',
      description: 'This page does not exist.',
    },
  },

  common: {
    skip: 'Skip to content',
    menu: 'Menu',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    mainNav: 'Main navigation',
    language: 'Language',
    cta: 'Free measuring visit & quote',
    ctaShort: 'Request a quote',
    viewPackages: 'View packages',
    from: 'from',
    perMetre: 'per running metre',
    inclVat: 'incl. VAT and installation',
    onRequest: 'On request',
    illustration: 'Illustration — not a photo of completed work',
    included: 'Included',
    excluded: 'Not included',
    draft: 'Draft — still to be reviewed by a lawyer',
    backHome: 'Back to home',
    metresUnit: 'm',
  },

  nav: {
    systemen: 'Systems',
    oplossingen: 'Solutions',
    home: 'Home',
    keukens: 'Kitchens',
    kasten: 'Cabinetry',
    pakketten: 'Packages & prices',
    werkwijze: 'How we work',
    faq: 'FAQ',
    offerte: 'Quote',
  },

  media: {
    kitchen: 'Line drawing: front elevation of a kitchen with base units, wall units and a tall unit',
    wardrobe: 'Line drawing: floor-to-ceiling fitted wardrobe with shelves, hanging space and drawers',
    mediaWall: 'Line drawing: wall unit with a TV unit, open shelves and closed cabinets',
    section: 'Line drawing: cross-section of a base unit with worktop, front, carcass and plinth',
    labels: {
      kitchen: 'Elevation — kitchen',
      wardrobe: 'Elevation — fitted wardrobe',
      mediaWall: 'Elevation — wall unit',
      section: 'Section — base unit',
    },
  },

  home: {
    hero: {
      eyebrow: 'Made to measure — The Hague area',
      title: 'Kitchens and cabinetry, *made to measure* for your home.',
      lead: 'One team from The Hague, from measuring to installation. We design your kitchen, fitted wardrobe or wall unit to the millimetre, have it built in our partner workshops in Poland and install everything ourselves.',
      facts: [
        'Free measuring visit and quote',
        'Delivery and installation included',
        'Target lead time {weeksMin}–{weeksMax} weeks',
      ],
    },
    pillars: {
      eyebrow: 'Why Haagse Maatkeukens',
      title: 'Three things we do *differently*.',
      items: [
        {
          title: 'Made to measure',
          text: 'Every unit is built to the dimensions of your room. A sloping wall, an alcove or a low ceiling: the design adapts to the room, not the other way round.',
        },
        {
          title: 'One team, one point of contact',
          text: 'One team guides you from the measuring visit through to installation. There is nothing for you to coordinate between a seller, a workshop and a fitter.',
        },
        {
          title: 'One price, installation included',
          text: 'Delivery and installation by our own team are part of the price. The quote shows exactly what is and is not included.',
        },
      ],
    },
    work: {
      eyebrow: 'What we make',
      title: 'Furniture that *fits exactly*.',
      lead: 'We do not show project photos that are not ours. Instead, here is what we can make for you.',
      items: [
        {
          title: 'Kitchens',
          text: 'Straight run, corner kitchen or island: cabinets, fronts and worktop built to the dimensions of your room.',
          link: 'More about kitchens',
        },
        {
          title: 'Fitted wardrobes',
          text: 'Floor-to-ceiling wardrobes, including under a sloping roof or in an alcove.',
          link: 'More about cabinetry',
        },
        {
          title: 'Wall units & TV units',
          text: 'Wall furniture for the living room, study or hallway, with open shelves and closed storage.',
          link: 'More about wall units',
        },
      ],
    },
    materials: {
      eyebrow: 'Materials',
      title: 'From laminate to *veneer*.',
      lead: 'The front material determines the package. We go through the options during the measuring visit.',
      note: 'Colour tiles are illustrations, not colour samples.',
    },
    process: {
      eyebrow: 'How we work',
      title: 'Five steps *from idea to installation*.',
      lead: 'Target lead time: {weeksMin}–{weeksMax} weeks. The schedule for your project is stated in the quote.',
      more: 'See how we work',
    },
    packages: {
      eyebrow: 'Packages & prices',
      title: 'Three packages, *clear "from" prices*.',
      lead: 'Prices per running metre, including VAT, delivery and installation. Appliances are not included.',
      more: 'All packages and price indicator',
    },
    faq: {
      eyebrow: 'Frequently asked questions',
      title: 'Good to *know beforehand*.',
      more: 'View all questions',
    },
  },

  materials: {
    laminate: {
      name: 'Laminate',
      text: 'Hard-wearing and easy to keep clean. The basis of the Essential package, for fronts and worktops.',
    },
    lacquer: {
      name: 'Matt lacquer',
      text: 'Smooth, matt lacquered fronts. We discuss colours at the design stage. Part of the Signature package.',
    },
    veneer: {
      name: 'Veneer',
      text: 'Wood veneer with a visible grain, oak for example. Part of the Signature package.',
    },
    stone: {
      name: 'Stone',
      text: 'Stone worktops are not included in our packages. Tell us what you have in mind during the measuring visit.',
    },
  },

  process: {
    steps: [
      {
        title: 'First contact',
        text: 'You tell us what you are looking for, by form, e-mail, phone or WhatsApp.',
        detail:
          'We ask a few questions about the room, your wishes and your budget, and schedule a measuring visit. Already have a floor plan or photos of the room? Feel free to send them along.',
      },
      {
        title: 'Measuring visit',
        text: 'We come to your home to measure, free of charge.',
        detail:
          'We measure the room and discuss the layout, the materials and the package that suits them. We also check where the water, electrical and, if applicable, gas connections are.',
      },
      {
        title: 'Design & quote',
        text: 'You receive a design with a clear quote.',
        detail:
          'The quote states what is included, what is not, and the target lead time. The quote is free. We only proceed once you have approved it.',
      },
      {
        title: 'Production',
        text: 'Your units are built to measure.',
        detail:
          'After your approval and the {deposit}% deposit, the units are built in our partner workshops in Poland. We keep you informed about the schedule.',
      },
      {
        title: 'Installation',
        text: 'Our own team delivers and installs.',
        detail:
          'Our team from The Hague carries everything in and installs it in your home. After installation we go through the result together. You then pay the balance.',
      },
    ],
  },

  packages: {
    keukenTitle: 'Kitchens',
    kastTitle: 'Cabinetry',
    essential: {
      name: 'Essential',
      tagline: 'Laminate',
      keuken: {
        text: 'A complete made-to-measure kitchen with laminate fronts.',
        features: [
          'Units built to your room',
          'Laminate fronts',
          'Laminate worktop',
          'Hardware, delivery and installation',
        ],
      },
      kast: {
        text: 'A made-to-measure fitted wardrobe or wall unit in laminate.',
        features: [
          'Unit built to your room',
          'Laminate fronts',
          'Interior layout by agreement',
          'Hardware, delivery and installation',
        ],
      },
    },
    signature: {
      name: 'Signature',
      tagline: 'Matt lacquer or veneer',
      keuken: {
        text: 'A made-to-measure kitchen with matt lacquered or veneered fronts.',
        features: [
          'Units built to your room',
          'Matt lacquered or veneered fronts',
          'Laminate worktop',
          'Hardware, delivery and installation',
        ],
      },
      kast: {
        text: 'A made-to-measure wardrobe or wall unit, matt lacquered or veneered.',
        features: [
          'Unit built to your room',
          'Matt lacquered or veneered fronts',
          'Interior layout by agreement',
          'Hardware, delivery and installation',
        ],
      },
    },
    atelier: {
      name: 'Atelier',
      tagline: 'Fully bespoke',
      keuken: {
        text: 'For a design that goes beyond the packages: unusual dimensions, shapes or materials.',
        features: [
          'Design entirely to your wishes',
          'Materials by agreement',
          'Price after measuring and design',
          'Delivery and installation',
        ],
      },
      kast: {
        text: 'For a wardrobe or wall unit that goes beyond the packages.',
        features: [
          'Design entirely to your wishes',
          'Materials by agreement',
          'Price after measuring and design',
          'Delivery and installation',
        ],
      },
    },
    choose: 'Quote for this package',
  },

  keukens: {
    hero: {
      eyebrow: 'Kitchens',
      title: 'A kitchen that *fits exactly*.',
      lead: 'We build your kitchen to the dimensions of your room and install it ourselves. Below you can read what is in the price, what is not, and which materials you can choose from.',
    },
    scope: {
      eyebrow: 'What you get',
      title: 'Clear about what *is and is not* in the price.',
      included: [
        'Made-to-measure kitchen units: base, wall and tall units',
        'Fronts according to the chosen package',
        'Laminate worktop',
        'Hardware: hinges, drawer runners and handles',
        'Delivery to your home',
        'Installation by our own team',
      ],
      excluded: [
        'Appliances such as oven, hob, extractor, fridge and dishwasher',
        'Stone worktops',
        'Connecting water supply and waste',
        'Electrical connections',
        'Gas connections',
      ],
      gasNote:
        'A gas connection is always carried out by a certified installer, not by us.',
    },
    options: {
      eyebrow: 'Fronts and materials',
      title: 'The front sets *the character*.',
      lead: 'You choose from three types of fronts. The worktop is laminate as standard.',
    },
    anatomy: {
      eyebrow: 'Construction',
      title: 'How a base unit *is put together*.',
      parts: ['Worktop', 'Front', 'Carcass', 'Shelf', 'Plinth'],
    },
    packages: {
      eyebrow: 'Packages',
      title: 'Three packages for *your kitchen*.',
      lead: '"From" prices per running metre, including VAT, delivery and installation. Appliances are not included.',
    },
  },

  kasten: {
    hero: {
      eyebrow: 'Cabinetry',
      title: 'Storage that *disappears into the wall*.',
      lead: 'Fitted wardrobes, wall units and TV units, built to the dimensions of your room and installed by our own team.',
    },
    types: {
      eyebrow: 'What we make',
      title: 'Three kinds of *bespoke work*.',
      items: [
        {
          title: 'Fitted wardrobes',
          text: 'Wardrobes from floor to ceiling and wall to wall. Also for an alcove, a sloping roof or the space under the stairs.',
        },
        {
          title: 'Wall units',
          text: 'A wall of closed cabinets and open shelves, for the living room, study, bedroom or hallway.',
        },
        {
          title: 'TV units',
          text: 'A made-to-measure TV unit, free-standing or as part of a wall unit, with room for equipment and cables.',
        },
      ],
    },
    scope: {
      eyebrow: 'What you get',
      title: 'Clear about what *is and is not* in the price.',
      included: [
        'Made-to-measure unit: carcass, shelves and interior layout',
        'Fronts or doors according to the chosen package',
        'Hardware: hinges, drawer runners, handles and hanging rails',
        'Delivery to your home',
        'Installation by our own team',
      ],
      excluded: [
        'Electrical connections, for lighting for example',
        'Equipment such as TV and audio',
        'Building work on walls, floors and ceilings',
      ],
      note: 'Not sure whether something is included? The quote lists it item by item.',
    },
    options: {
      eyebrow: 'Fronts and materials',
      title: 'A calm surface or *visible grain*.',
      lead: 'For cabinetry you choose from the same fronts as for kitchens.',
    },
    packages: {
      eyebrow: 'Packages',
      title: 'Three packages for *your cabinetry*.',
      lead: '"From" prices per running metre, including VAT, delivery and installation.',
    },
  },

  pricing: {
    hero: {
      eyebrow: 'Packages & prices',
      title: 'Three packages, *clear "from" prices*.',
      lead: 'All prices are indicative "from" prices per running metre, including VAT, delivery and installation. The final price is stated in your quote, after the measuring visit.',
    },
    excludedNote:
      'Not included: appliances, stone worktops and connecting water, electricity and gas. A gas connection is always carried out by a certified installer.',
    indicator: {
      eyebrow: 'Price indicator',
      title: 'A first *indication* in a minute.',
      lead: 'Choose the type, the package and the length. You will see an indicative range straight away.',
      type: 'Type',
      typeKeuken: 'Kitchen',
      typeKast: 'Cabinetry',
      package: 'Package',
      length: 'Length in running metres',
      demolition: 'Dismantle old kitchen',
      demolitionHint: 'Indicative + {demolition}',
      result: 'Indication',
      range: '{low} – {high}',
      calc: '{metres} m × {price} per metre, as a range from −{minus}% to +{plus}%',
      calcDemolition: 'including {demolition} for dismantling the old kitchen',
      onRequestTitle: 'On request',
      onRequestText:
        'The Atelier package is fully bespoke. It has no fixed price per metre; you receive a price after the measuring visit and the design.',
      disclaimer:
        'This is an indication, not a quote. The amounts include VAT, delivery and installation and exclude appliances. Your room, layout and choice of materials determine the final price. You receive it in a quote, after the free measuring visit.',
      cta: 'Request a quote with this selection',
    },
  },

  werkwijze: {
    hero: {
      eyebrow: 'How we work',
      title: 'From first contact *to installation*.',
      lead: 'One team guides you through five steps. You know in advance what happens, what it costs and what we need from you.',
    },
    leadTime: {
      eyebrow: 'Schedule',
      title: 'Target lead time: *{weeksMin}–{weeksMax} weeks*.',
      text: 'We aim for a lead time of {weeksMin} to {weeksMax} weeks. This is a target, not a guarantee: the actual time depends on the design, the materials and the workshop schedule. The schedule for your project is stated in the quote.',
    },
    prepare: {
      eyebrow: 'Preparation',
      title: 'What we need *from you*.',
      items: [
        'An empty, accessible room on the day of installation.',
        'Walls and floor are finished: plastering, tiling and painting are complete and dry.',
        'Water, electrical and gas connections are in the agreed positions. Your own installer takes care of these.',
        'The makes and model numbers of your appliances, before the design. That way we match the units to them.',
        'Access: let us know if there is no lift, the stairs are narrow or parking is difficult.',
      ],
    },
    payment: {
      eyebrow: 'Payment',
      title: 'Deposit *{deposit}%*, balance after installation.',
      text: '{deposit}% deposit on order, balance after installation. The amounts and payment dates are stated in your quote.',
      deposit: 'Deposit on order',
      remainder: 'Balance after installation',
    },
  },

  offerte: {
    hero: {
      eyebrow: 'Quote',
      title: 'Free measuring visit *& quote*.',
      lead: 'Tell us briefly what you are looking for. We will contact you to schedule a measuring visit. The visit and the quote are free.',
    },
    form: {
      title: 'Your request',
      required: 'Fields marked * are required.',
      name: 'Name',
      email: 'E-mail address',
      phone: 'Phone number',
      postcode: 'Postcode',
      postcodeHint: 'For example 2511 AB',
      type: 'What is it about?',
      typeOptions: {
        keuken: 'Kitchen',
        kast: 'Fitted wardrobe',
        kastenwand: 'Wall unit or TV unit',
        anders: 'Something else',
      },
      length: 'Approximate length (in metres)',
      lengthHint: 'An estimate is enough. Leave empty if you do not know.',
      package: 'Package',
      packageUnknown: 'Not sure yet',
      message: 'Your message',
      messageHint: 'For example: layout, wishes, preferred period.',
      consent:
        'I agree that Haagse Maatkeukens uses my details to contact me about this request.',
      privacyLink: 'Read the privacy statement (draft)',
      submit: 'Send request',
      how: 'There is no automatic sending yet. After you click, your own e-mail program opens with a pre-filled message; you send it yourself. No data is sent to third parties.',
      errors: {
        summary: 'Please check the highlighted fields.',
        name: 'Enter your name.',
        email: 'Enter a valid e-mail address.',
        phone: 'Enter a valid phone number.',
        postcode: 'Enter a valid Dutch postcode, for example 2511 AB.',
        type: 'Choose what your request is about.',
        length: 'Enter a number between 0.5 and 30, or leave the field empty.',
        consent: 'Please give permission to contact you.',
      },
      success: {
        title: 'Your e-mail program is opening.',
        text: 'Your request is ready as an e-mail. Check the message and press send. Nothing opened? Use one of the buttons below.',
        openMail: 'Open the e-mail again',
        whatsapp: 'Send via WhatsApp',
        edit: 'Edit request',
      },
      mail: {
        subject: 'Quote request — {type}',
        intro: 'Quote request via the website',
        none: '—',
      },
      placeholderWarning:
        'Note: the company e-mail address and phone number are still placeholders (see src/content/company.ts). The form only really works once they are filled in.',
    },
    aside: {
      title: 'What happens next?',
      items: [
        'We contact you and schedule a visit.',
        'We come to your home to measure, free of charge.',
        'You receive a design with a quote.',
      ],
      directTitle: 'Prefer direct contact?',
      whatsapp: 'WhatsApp',
      area: 'Service area: The Hague and surroundings',
    },
  },

  faq: {
    hero: {
      eyebrow: 'Frequently asked questions',
      title: 'Good to *know beforehand*.',
      lead: 'Is your question not listed? Just ask it in your request.',
    },
    items: [
      {
        q: 'What is included in the price?',
        a: 'The made-to-measure units, the fronts, the hardware, delivery and installation by our own team. For kitchens this includes a laminate worktop. All prices on this website include VAT.',
      },
      {
        q: 'What is not included?',
        a: 'Appliances, stone worktops and connecting water, electricity and gas. A gas connection is always carried out by a certified installer.',
      },
      {
        q: 'How long does it take?',
        a: 'Our target lead time is {weeksMin}–{weeksMax} weeks. This is a target, not a guarantee: the actual time depends on the design, the materials and the schedule. The schedule for your project is stated in the quote.',
      },
      {
        q: 'Do you also supply appliances?',
        a: 'No. Appliances are not part of our prices and you buy them yourself. If you give us the makes and model numbers before the design, we match the units to them.',
      },
      {
        q: 'How does the measuring visit work, and what does it cost?',
        a: 'The measuring visit is free. We come to your home, measure the room and discuss your wishes. You then receive a design with a quote. The quote is free as well.',
      },
      {
        q: 'What warranty do I get?',
        a: 'You are entitled to the statutory warranty (wettelijke garantie): what we deliver must meet what you may reasonably expect of it. If something is not right, please contact us.',
      },
      {
        q: 'Which area do you cover?',
        a: 'We work in The Hague and the surrounding area. Do you live elsewhere in the Randstad? Feel free to ask whether we can come to you.',
      },
      {
        q: 'How does payment work?',
        a: '{deposit}% deposit on order, balance after installation. The amounts are stated in your quote.',
      },
      {
        q: 'Can you remove my old kitchen?',
        a: 'Yes, dismantling your old kitchen is available as an option. Allow an indicative {demolition}. The final price is stated in the quote.',
      },
      {
        q: 'Are the prices on the website final?',
        a: 'No. They are indicative "from" prices per running metre. Your room, layout and choice of materials determine the final price. You receive it in a quote, after the measuring visit.',
      },
    ],
  },

  solutions: {
    hero: {
      eyebrow: 'Smart solutions',
      title: 'Space you *do not see*, but do use.',
      lead: 'A modern kitchen is not won with more cupboards but with hardware that makes the space usable: corners that swing out, racks that come down, drawers in the plinth. Here is what we fit.',
    },
    filter: 'Filter by place in the kitchen',
    hardware: 'Hardware',
    brandNote: 'Brand names appear here only to identify the hardware and belong to their makers. Which hardware goes into your kitchen is agreed at the measuring visit and written into the quote.',
    empty: 'Nothing in the catalogue for this place yet.',
    count: '{count} solutions',
    home: {
      eyebrow: 'Smart solutions',
      title: 'Hidden space, *clever hardware*.',
      lead: 'Corners that swing out, racks that come down, drawers in the plinth. This is what we focus on.',
      more: 'See all solutions',
    },
    zones: {
      all: 'All',
      onder: 'Base units',
      hoog: 'Tall units',
      boven: 'Wall units',
      lade: 'Drawers',
      front: 'Fronts',
      werkblad: 'Worktop & island',
    },
    items: {
      hoekkastUitzwenk: {
        name: 'Swing-out corner unit',
        text: 'The dead corner becomes a drawer. The baskets swing out and slide towards you, so you can reach the back as easily as the front.',
        alt: 'Diagram: corner cabinet whose baskets swing out and slide forward',
      },
      hoekkastCarrousel: {
        name: 'Corner carousel',
        text: 'Two kidney-shaped shelves swing out with the door. Calm to use and happy with heavy pans.',
        alt: 'Diagram: corner cabinet with two swivelling kidney-shaped shelves',
      },
      apothekerskast: {
        name: 'Tall larder pull-out',
        text: 'A narrow full-height drawer that comes out in one piece. You see the whole larder at once, front to back.',
        alt: 'Diagram: tall cabinet with a narrow pull-out larder unit',
      },
      ladenToren: {
        name: 'Full-height drawer stack',
        text: 'Deep drawers instead of doors with shelves. Everything comes to you; nothing disappears at the back.',
        alt: 'Diagram: base unit with three drawers, the middle one open',
      },
      kastlift: {
        name: 'Pull-down wall shelf',
        text: 'The rack comes down and forward. The top shelf becomes usable without a step stool.',
        alt: 'Diagram: wall unit whose rack lowers and moves forward',
      },
      klepDeur: {
        name: 'Lift-up flap',
        text: 'The front lifts and stays wherever you let go. Nobody walks into an open door.',
        alt: 'Diagram: wall unit with a flap that lifts upwards',
      },
      vouwklep: {
        name: 'Bi-fold flap',
        text: 'A tall flap folds in two and takes up only half the height. Useful under a low ceiling or a sloping roof.',
        alt: 'Diagram: wall unit with a flap that folds in two',
      },
      rolluikkast: {
        name: 'Roller-shutter appliance cabinet',
        text: 'Coffee machine, toaster and cables behind a shutter. Leave it open while you work; closed, the worktop is clear again.',
        alt: 'Diagram: cabinet with a roller shutter hiding appliances',
      },
      binnenlade: {
        name: 'Inner drawer',
        text: 'A second drawer behind the front, or a shallow one above a deep one. Space that otherwise stays empty.',
        alt: 'Diagram: drawer containing a second, smaller drawer',
      },
      ladeIndeling: {
        name: 'Drawer organisers',
        text: 'Dividers for cutlery, knives, spices and pans. Everything has a place, so nothing slides around.',
        alt: 'Diagram: top view of a drawer with dividers',
      },
      plintlade: {
        name: 'Plinth drawer',
        text: 'The space under the base units, normally lost, becomes a flat drawer for baking trays or cleaning things.',
        alt: 'Diagram: base unit with a flat drawer in the plinth',
      },
      afvalscheiding: {
        name: 'Waste separation',
        text: 'Two to five bins on a pull-out frame behind a single front. No more loose buckets in the kitchen.',
        alt: 'Diagram: base unit with two waste bins on a pull-out frame',
      },
      spoelkast: {
        name: 'Sink-cabinet pull-out',
        text: 'A pull-out shaped around the trap, so the sink cabinet becomes real storage too.',
        alt: 'Diagram: sink cabinet with pull-out trays around the waste trap',
      },
      greeploos: {
        name: 'Handleless fronts',
        text: 'A recessed profile instead of handles, or a front that opens when you press it. A flat face with nothing sticking out.',
        alt: 'Diagram: cross-section of a handleless front with a profile under the worktop',
      },
      wegschuifDeuren: {
        name: 'Pocket doors',
        text: 'The doors open and then slide away into the sides. Open while you use the kitchen or desk, closed when you are done.',
        alt: 'Diagram: cabinet whose doors slide away into its sides',
      },
      stopcontactWerkblad: {
        name: 'Pop-up socket',
        text: 'A block that rises out of the worktop when you need it and disappears again. No fixed socket on show.',
        alt: 'Diagram: worktop with a socket rising out of it',
      },
      smalleUittrek: {
        name: 'Narrow pull-out',
        text: 'A 15 to 30 cm unit that comes right out, for oils, bottles and spices. It fits the leftover width where nothing else would.',
        alt: 'Diagram: narrow pull-out next to an ordinary base unit',
      },
      hoekLade: {
        name: 'Corner drawers',
        text: 'Drawers behind a diagonal front. The corner becomes reachable without a carousel and without bending down.',
        alt: 'Diagram: corner cabinet with a drawer behind a diagonal front',
      },
      verlichting: {
        name: 'Lighting in the cabinets',
        text: 'Light under the wall units, inside the drawers and in the plinth. The worktop is properly lit and the kitchen gets a quiet glow at night.',
        alt: 'Diagram: kitchen with lighting under a wall unit, in a drawer and in the plinth',
      },
      glasFront: {
        name: 'Glass front in an aluminium frame',
        text: 'A slim aluminium profile with glass. Lighter than a solid door, and you can see where things are.',
        alt: 'Diagram: wall unit with two glass doors in an aluminium frame',
      },
      uittrekTafel: {
        name: 'Table out of the cabinet',
        text: 'A top that slides out of the base unit as extra work space or a breakfast table, then disappears again.',
        alt: 'Diagram: base unit with a top that slides outwards',
      },
      afzuigInWerkblad: {
        name: 'Extraction in the worktop',
        text: 'The extractor sits beside or under the hob instead of above your head. Clear sight lines and no hood in the way.',
        alt: 'Diagram: hob with downdraft extraction in the worktop and ducting in the base unit',
      },
      verstelbareHoogte: {
        name: 'Height-adjustable worktop',
        text: 'The worktop or the wall unit moves up and down. Good when two people of different heights cook, or for a wheelchair user.',
        alt: 'Diagram: worktop being adjusted in height',
      },
      draadloosLaden: {
        name: 'Wireless charging in the worktop',
        text: 'A charging point under the worktop. You put the phone on the marked spot and it charges; nothing is visible.',
        alt: 'Diagram: worktop with a wireless charging point and a phone on it',
      },
      dunWerkblad: {
        name: 'Slim sintered-stone worktop',
        text: 'A worktop of 8 to 12 mm instead of 3 to 4 cm. The kitchen reads lighter and sharper.',
        alt: 'Diagram: cross-section of a base unit with a very thin worktop',
      },
      plintstofzuiger: {
        name: 'Vacuum inlet in the plinth',
        text: 'You sweep crumbs towards an opening in the plinth and they disappear. No dustpan needed.',
        alt: 'Diagram: plinth with a suction opening with dirt being swept into it',
      },
      onzichtbareKookplaat: {
        name: 'Hob under the worktop',
        text: 'The induction sits under the stone. You see only two markings; when nobody is cooking it is simply worktop.',
        alt: 'Diagram: worktop with the cooking zones hidden underneath',
      },
      apparatuurAchterFront: {
        name: 'Appliances behind a matching front',
        text: 'Fridge, freezer or dishwasher gets the same front as the cabinets beside it. The kitchen stays one continuous surface.',
        alt: 'Diagram: tall unit with an appliance behind an opened front',
      },
    },
  },

  systems: {
    hero: {
      eyebrow: 'Systems & hardware',
      title: 'The hardware a kitchen *runs on*.',
      lead: 'This is the full list of systems we fit, from corner hardware and lifts to drawer organisers and induction under stone. Each one shows the maker, the sizes and the load rating the maker states.',
    },
    filterMaker: 'Manufacturer',
    filterZone: 'Place in the kitchen',
    all: 'All',
    count: '{count} systems',
    newBadge: 'new 2025/26',
    link: 'Manufacturer page',
    empty: 'No systems for this combination.',
    note: 'Sizes and weights come from the makers’ own figures and are summarised here; the manufacturer page governs. Brand names belong to their makers and appear here to identify the hardware. Which system goes into your kitchen is agreed at the measuring visit and written into the quote.',
    home: {
      eyebrow: 'Systems & hardware',
      title: 'Eighty-nine systems, *one kitchen*.',
      lead: 'From corner hardware and lifts to drawer organisers and induction under stone. We work with hardware from Blum, Hettich, Kesseböhmer, Vauth-Sagel, Grass, Häfele and Salice.',
      more: 'See all systems',
    },
    spec: {
      load: 'Load',
      cabinet: 'Cabinet width',
      door: 'Door',
      height: 'Height',
      depth: 'Depth',
      length: 'Length',
      width: 'Width',
      travel: 'Travel',
      thickness: 'Thickness',
      capacity: 'Capacity',
      power: 'Power',
      voltage: 'Voltage',
      diameter: 'Diameter',
      time: 'Time',
      speed: 'Speed',
      airflow: 'Airflow',
      rating: 'Protection',
      glass: 'Glass',
      gap: 'Gap',
    },
  },

  cta: {
    eyebrow: 'Free measuring visit & quote',
    title: 'Curious what is possible *in your space*?',
    text: 'We come to measure free of charge in The Hague and the surrounding area. You then receive a design with a clear quote.',
  },

  legal: {
    privacy: {
      title: 'Privacy statement',
      intro:
        'This is a draft. The text has not yet been legally reviewed and the company details are not yet complete.',
      sections: [
        {
          title: 'Who we are',
          text: 'Haagse Maatkeukens, based in The Hague, is responsible for the processing of personal data as described in this statement. Full company details will follow.',
        },
        {
          title: 'What data we process',
          text: 'The details you send us yourself with a quote request: name, e-mail address, phone number, postcode and the content of your message.',
        },
        {
          title: 'How the form works',
          text: 'The quote form stores nothing and sends nothing to a server. It opens your own e-mail program with a pre-filled message, which you send yourself.',
        },
        {
          title: 'What we use your data for',
          text: 'To contact you, schedule a measuring visit, prepare a quote and carry out an order.',
        },
        {
          title: 'Cookies and local storage',
          text: 'This website does not set tracking or advertising cookies. Your language choice is saved in your browser’s local storage.',
        },
        {
          title: 'Third parties',
          text: 'Fonts are loaded via Google Fonts; in doing so your IP address is passed on to Google. The website is hosted with a hosting provider. [To be completed: processors and retention periods.]',
        },
        {
          title: 'Your rights',
          text: 'You can ask us to access, correct or delete your data. You can also lodge a complaint with the Dutch Data Protection Authority (Autoriteit Persoonsgegevens).',
        },
      ],
    },
    terms: {
      title: 'Terms and conditions',
      intro:
        'This is a draft. The text has not yet been legally reviewed; no rights can be derived from this page.',
      sections: [
        {
          title: 'Applicability',
          text: 'These terms will apply to all quotes and agreements of Haagse Maatkeukens. [To be drafted.]',
        },
        {
          title: 'Quotes',
          text: 'The measuring visit and the quote are free. Prices on the website are indicative; the quote prevails. [Validity period to be determined.]',
        },
        {
          title: 'Prices and payment',
          text: 'Prices include VAT. {deposit}% deposit on order, balance after installation.',
        },
        {
          title: 'Lead time',
          text: 'The stated period of {weeksMin}–{weeksMax} weeks is a target and not a strict deadline. [To be drafted.]',
        },
        {
          title: 'Installation and connections',
          text: 'Installation by our own team is included. Connecting water, electricity and gas is not included; gas connections are always carried out by a certified installer.',
        },
        {
          title: 'Warranty and complaints',
          text: 'The statutory warranty applies. [Complaints procedure to be drafted.]',
        },
        {
          title: 'Governing law',
          text: 'Dutch law applies to all agreements. [To be drafted.]',
        },
      ],
    },
  },

  notFound: {
    code: '404',
    title: 'This page *does not exist*.',
    text: 'The page you are looking for has been moved or never existed.',
  },

  footer: {
    tagline: 'Made-to-measure kitchens, fitted wardrobes and wall units. One team from The Hague, from measuring to installation.',
    menu: 'Menu',
    contact: 'Contact',
    legal: 'Legal',
    privacy: 'Privacy statement',
    terms: 'Terms and conditions',
    kvk: 'KvK (Chamber of Commerce)',
    btw: 'VAT',
    area: 'The Hague and surroundings',
    rights: 'All rights reserved.',
    pending: 'Company details to follow — this website is under construction.',
    draftTag: 'draft',
  },
};
