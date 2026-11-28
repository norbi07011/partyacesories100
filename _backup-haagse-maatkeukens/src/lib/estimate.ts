import { pricing, type PackageId, type ProductType } from '../content/pricing';

export type Estimate = {
  /** vanaf-prijs per meter, of null bij "op aanvraag" */
  perMetre: number | null;
  /** prijs × meters (zonder opties), of null */
  base: number | null;
  /** ondergrens / bovengrens incl. opties, of null */
  low: number | null;
  high: number | null;
  /** bedrag van de optie "oude keuken demonteren" dat is meegeteld */
  demolition: number;
};

const roundTo = (value: number, step: number) => Math.round(value / step) * step;

/**
 * Indicatie = (vanaf-prijs × meters) als band −10% / +15%,
 * plus het vaste indicatieve bedrag voor demontage (alleen keukens).
 */
export function estimate(
  type: ProductType,
  pkg: PackageId,
  metres: number,
  demolishOldKitchen: boolean,
): Estimate {
  const { indicator, fromPerMetre } = pricing;
  const perMetre: number | null = fromPerMetre[type][pkg];
  const demolition = type === 'keuken' && demolishOldKitchen ? indicator.demolitionOldKitchen : 0;
  if (perMetre === null) return { perMetre, base: null, low: null, high: null, demolition };
  const base = perMetre * metres;
  return {
    perMetre,
    base,
    low: roundTo(base * indicator.lowFactor + demolition, indicator.roundTo),
    high: roundTo(base * indicator.highFactor + demolition, indicator.roundTo),
    demolition,
  };
}
