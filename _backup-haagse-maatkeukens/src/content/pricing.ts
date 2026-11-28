/**
 * PRIJZEN — één plek voor alle bedragen en percentages op de website.
 * -------------------------------------------------------------------
 * LET OP: dit zijn VOORLOPIGE cijfers. Ze moeten worden vervangen zodra
 * de offertes van de leveranciers / partnerwerkplaatsen binnen zijn.
 * Niets in de teksten (src/i18n/*.ts) bevat een hard gecodeerd bedrag:
 * pagina's, FAQ en prijsindicator lezen alles uit dit bestand.
 *
 * - `fromPerMetre`: "vanaf"-prijs in euro per strekkende meter,
 *   INCLUSIEF btw en montage. `null` = "op aanvraag" (geen prijs tonen).
 * - Apparatuur is nooit inbegrepen.
 */

export type ProductType = 'keuken' | 'kast';
export type PackageId = 'essential' | 'signature' | 'atelier';

export const PRODUCT_TYPES: readonly ProductType[] = ['keuken', 'kast'];
export const PACKAGE_IDS: readonly PackageId[] = ['essential', 'signature', 'atelier'];

export const pricing = {
  currency: 'EUR',

  /** Vanaf-prijzen per strekkende meter, incl. btw en montage (voorlopig). */
  fromPerMetre: {
    keuken: {
      essential: 1100, // laminaat
      signature: 2500, // mat gelakt of fineer
      atelier: null, // volledig maatwerk — op aanvraag
    },
    kast: {
      essential: 950,
      signature: 1400,
      atelier: null, // op aanvraag
    },
  } satisfies Record<ProductType, Record<PackageId, number | null>>,

  /** Instellingen van de prijsindicator op /pakketten. */
  indicator: {
    minMetres: 2,
    maxMetres: 8,
    stepMetres: 0.5,
    defaultMetres: 4,
    /** Bandbreedte rond (prijs × meters): −10% / +15%. */
    lowFactor: 0.9,
    highFactor: 1.15,
    /** Optie "oude keuken demonteren": indicatief vast bedrag in euro. */
    demolitionOldKitchen: 400,
    /** Uitkomsten worden afgerond op dit bedrag (euro). */
    roundTo: 10,
  },

  /** Betaling: aanbetaling bij opdracht, restant na montage. */
  payment: {
    depositPercent: 15,
    remainderPercent: 85,
  },

  /** Streeftermijn in weken (een streven, geen garantie). */
  leadTimeWeeks: { min: 4, max: 6 },
} as const;
