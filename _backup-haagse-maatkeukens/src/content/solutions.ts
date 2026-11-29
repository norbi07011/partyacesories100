import type { DiagramId } from '../components/mechanisms';

/**
 * CATALOGUS VAN SLIMME OPLOSSINGEN
 * --------------------------------
 * Eén regel per oplossing. Namen en teksten staan in src/i18n/{nl,pl,en}.ts
 * onder `solutions.items.<id>`; hier staat alleen wat taalonafhankelijk is.
 *
 * Een oplossing toevoegen:
 *   1. Voeg hier een regel toe (id, zone, diagram, hardware).
 *   2. Voeg `name` en `text` toe in de drie woordenboeken onder
 *      solutions.items.<id>. TypeScript geeft een fout zolang dat ontbreekt.
 *   3. Klaar — de pagina /oplossingen toont de kaart automatisch.
 *
 * `hardware` noemt beslag dat deze oplossing mogelijk maakt. Dat is feitelijke
 * informatie over het toegepaste beslag; de merknamen zijn van hun eigenaren.
 * Claim nooit dat wij dealer of partner van een merk zijn. Laat de lijst leeg
 * zolang je het niet zeker weet: de kaart toont dan gewoon geen beslagregel.
 *
 * `status: 'available'` = kunnen wij nu leveren. 'later' = nog niet aanbieden;
 * de kaart wordt dan niet getoond. Zo kun je de catalogus stap voor stap vullen.
 */

export type Zone = 'onder' | 'hoog' | 'boven' | 'lade' | 'front' | 'werkblad';

export const ZONES: readonly Zone[] = ['onder', 'hoog', 'boven', 'lade', 'front', 'werkblad'];

export type Solution = {
  id: string;
  zone: Zone;
  diagram: DiagramId;
  /** Beslag dat dit mogelijk maakt. Fabrikant + exacte modelnaam. */
  hardware: readonly { readonly maker: string; readonly model: string }[];
  /** Toon de kaart alleen bij 'available'. */
  status: 'available' | 'later';
  /** Markeer een paar kaarten als uitgelicht op de homepage. */
  featured?: boolean;
};

export const solutions: readonly Solution[] = [
  {
    id: 'hoekkastUitzwenk',
    zone: 'onder',
    diagram: 'cornerSwing',
    hardware: [
      { maker: 'Peka', model: 'Magic Corner Comfort' },
      { maker: 'Vauth-Sagel', model: 'VS CORNERSTONE MAXX' },
      { maker: 'Ninka', model: 'Trigon' },
      { maker: 'Starax', model: '3124' },
      { maker: 'Kesseböhmer', model: 'Ventara' },
    ],
    status: 'available',
    featured: true,
  },
  {
    id: 'hoekkastCarrousel',
    zone: 'onder',
    diagram: 'cornerCarousel',
    hardware: [
      { maker: 'Kesseböhmer', model: 'LeMans II' },
      { maker: 'Kesseböhmer', model: 'REVO 90°' },
      { maker: 'Vauth-Sagel', model: 'VS COR Wheel Pro' },
      { maker: 'Rejs', model: 'Corner Space Plus' },
    ],
    status: 'available',
  },
  {
    id: 'apothekerskast',
    zone: 'hoog',
    diagram: 'tallLarder',
    hardware: [
      { maker: 'Kesseböhmer', model: 'DISPENSA' },
      { maker: 'Vauth-Sagel', model: 'VS TAL Gate' },
      { maker: 'Peka', model: 'Pleno Plus' },
      { maker: 'Rejs', model: 'Cargo Maxi' },
      { maker: 'GTV', model: 'MOVIX PRO' },
      { maker: 'Vauth-Sagel', model: 'VS TAL Gate Pro' },
      { maker: 'Vauth-Sagel', model: 'VS Gate Rack' },
    ],
    status: 'available',
    featured: true,
  },
  {
    id: 'ladenToren',
    zone: 'hoog',
    diagram: 'drawerStack',
    hardware: [
      { maker: 'Blum', model: 'SPACE TOWER' },
      { maker: 'Blum', model: 'SPACE TWIN' },
      { maker: 'Blum', model: 'LEGRABOX' },
      { maker: 'Hettich', model: 'ArciTech' },
      { maker: 'Grass', model: 'Nova Pro Scala' },
    ],
    status: 'available',
  },
  {
    id: 'kastlift',
    zone: 'boven',
    diagram: 'pullDownWall',
    hardware: [
      { maker: 'Kesseböhmer', model: 'iMove' },
      { maker: 'Kesseböhmer', model: 'FREElift' },
      { maker: 'Vauth-Sagel', model: 'VS TOP Down' },
    ],
    status: 'available',
    featured: true,
  },
  {
    id: 'klepDeur',
    zone: 'boven',
    diagram: 'liftUp',
    hardware: [
      { maker: 'Blum', model: 'AVENTOS HK top' },
      { maker: 'Blum', model: 'AVENTOS HK-S' },
      { maker: 'Hettich', model: 'Lift Advanced HK' },
      { maker: 'Salice', model: 'WIND' },
      { maker: 'Grass', model: 'KINVARO T-Slim' },
      { maker: 'Blum', model: 'AVENTOS top' },
      { maker: 'Kesseböhmer', model: 'FREEslim' },
    ],
    status: 'available',
  },
  {
    id: 'vouwklep',
    zone: 'boven',
    diagram: 'biFold',
    hardware: [
      { maker: 'Blum', model: 'AVENTOS HF' },
      { maker: 'Hettich', model: 'Lift Advanced HF' },
      { maker: 'Häfele', model: 'Free fold' },
    ],
    status: 'available',
  },
  {
    id: 'rolluikkast',
    zone: 'boven',
    diagram: 'tambour',
    hardware: [
      { maker: 'REHAU', model: 'RAUVOLET vetro-line' },
    ],
    status: 'available',
  },
  {
    id: 'binnenlade',
    zone: 'lade',
    diagram: 'innerDrawer',
    hardware: [],
    status: 'available',
  },
  {
    id: 'ladeIndeling',
    zone: 'lade',
    diagram: 'organiser',
    hardware: [
      { maker: 'Blum', model: 'AMBIA-LINE' },
      { maker: 'Hettich', model: 'OrgaTray 440' },
      { maker: 'Hettich', model: 'OrgaTray 510' },
      { maker: 'Häfele', model: 'Fineline' },
    ],
    status: 'available',
  },
  {
    id: 'plintlade',
    zone: 'lade',
    diagram: 'plinthDrawer',
    hardware: [
      { maker: 'Blum', model: 'SPACE STEP' },
    ],
    status: 'available',
    featured: true,
  },
  {
    id: 'afvalscheiding',
    zone: 'onder',
    diagram: 'wasteSorting',
    hardware: [
      { maker: 'Hailo', model: 'Cargo Synchro' },
      { maker: 'Vauth-Sagel', model: 'VS ENVI Space' },
      { maker: 'Naber', model: 'Cox Base' },
      { maker: 'Franke', model: 'Sorter 350' },
      { maker: 'Rejs', model: 'Praktiko 60' },
    ],
    status: 'available',
  },
  {
    id: 'spoelkast',
    zone: 'onder',
    diagram: 'sinkCabinet',
    hardware: [],
    status: 'available',
  },
  {
    id: 'greeploos',
    zone: 'front',
    diagram: 'handleless',
    hardware: [
      { maker: 'Blum', model: 'TIP-ON BLUMOTION' },
      { maker: 'Blum', model: 'SERVO-DRIVE' },
      { maker: 'Häfele', model: 'Gola System C' },
      { maker: 'Hettich', model: 'Push to open Silent' },
      { maker: 'Häfele', model: 'Slido F-Flush57' },
    ],
    status: 'available',
    featured: true,
  },
  {
    id: 'wegschuifDeuren',
    zone: 'front',
    diagram: 'pocketDoor',
    hardware: [
      { maker: 'Häfele', model: 'HAWA-Concepta 25/30/50' },
      { maker: 'Salice', model: 'Eclipse' },
      { maker: 'Hettich', model: 'WingLine L' },
      { maker: 'Salice', model: 'Exedra2' },
    ],
    status: 'available',
  },
  {
    id: 'stopcontactWerkblad',
    zone: 'werkblad',
    diagram: 'popUpSocket',
    hardware: [
      { maker: 'Häfele', model: '822.74.950' },
      { maker: 'EVOline', model: 'Port' },
      { maker: 'Bachmann', model: 'ELEVATOR 2' },
    ],
    status: 'available',
  },
  {
    id: 'smalleUittrek',
    zone: 'onder',
    diagram: 'narrowPullout',
    hardware: [
      { maker: 'Kesseböhmer', model: 'DISPENSA junior slim' },
      { maker: 'GTV', model: 'MOVIX PRO' },
      { maker: 'Rejs', model: 'Cargo mini' },
      { maker: 'Blum', model: 'SPACE TWIN' },
    ],
    status: 'available',
  },
  {
    id: 'hoekLade',
    zone: 'onder',
    diagram: 'cornerDrawer',
    hardware: [],
    status: 'available',
  },
  {
    id: 'plintstofzuiger',
    zone: 'onder',
    diagram: 'plinthVacuum',
    hardware: [],
    status: 'available',
  },
  {
    id: 'glasFront',
    zone: 'boven',
    diagram: 'glassFront',
    hardware: [
      { maker: 'Häfele', model: 'aluminium glasdeurprofiel' },
      { maker: 'Hettich', model: 'Avosys' },
    ],
    status: 'available',
  },
  {
    id: 'verlichting',
    zone: 'front',
    diagram: 'lighting',
    hardware: [
      { maker: 'Häfele', model: 'Loox 5' },
      { maker: 'Hettich', model: 'AvanTech YOU Illumination' },
    ],
    status: 'available',
  },
  {
    id: 'uittrekTafel',
    zone: 'werkblad',
    diagram: 'pullOutTable',
    hardware: [
      { maker: 'Häfele', model: 'LUNCH 505.73.946' },
      { maker: 'Kesseböhmer', model: 'TopFlex' },
    ],
    status: 'available',
  },
  {
    id: 'afzuigInWerkblad',
    zone: 'werkblad',
    diagram: 'downdraft',
    hardware: [
      { maker: 'BORA', model: 'Professional 3.0' },
      { maker: 'BORA', model: 'Classic 2.0' },
      { maker: 'Elica', model: 'NikolaTesla Fit' },
      { maker: 'Miele', model: 'downdraft' },
    ],
    status: 'available',
  },
  {
    id: 'verstelbareHoogte',
    zone: 'werkblad',
    diagram: 'adjustableHeight',
    hardware: [],
    status: 'available',
  },
  {
    id: 'draadloosLaden',
    zone: 'werkblad',
    diagram: 'wirelessCharging',
    hardware: [
      { maker: 'Naber', model: 'VersaCharger' },
      { maker: 'SISO', model: 'Ø80' },
      { maker: 'Kesseböhmer', model: 'ergoAGENT base' },
      { maker: 'Kesseböhmer', model: 'ergoAGENT mono' },
      { maker: 'FreePower', model: 'worktop charging' },
    ],
    status: 'available',
  },
  {
    id: 'dunWerkblad',
    zone: 'werkblad',
    diagram: 'slimWorktop',
    hardware: [],
    status: 'available',
  },
  {
    id: 'onzichtbareKookplaat',
    zone: 'werkblad',
    diagram: 'invisibleHob',
    hardware: [
      { maker: 'TPB Tech', model: 'invisible hob' },
      { maker: 'InvisaCook', model: 'InvisaCook' },
    ],
    status: 'available',
  },
  {
    id: 'apparatuurAchterFront',
    zone: 'hoog',
    diagram: 'integratedAppliance',
    hardware: [
      { maker: 'Hettich', model: 'Evisys' },
      { maker: 'Blum', model: 'SERVO-DRIVE flex' },
    ],
    status: 'available',
  },
];

export const visibleSolutions = (): readonly Solution[] => solutions.filter((s) => s.status === 'available');

export const solutionsByZone = (zone: Zone): readonly Solution[] =>
  visibleSolutions().filter((s) => s.zone === zone);

export const featuredSolutions = (): readonly Solution[] => visibleSolutions().filter((s) => s.featured);

export type SolutionId = (typeof solutions)[number]['id'];
