/**
 * BEDRIJFSGEGEVENS — één plek voor alle contact- en registratiegegevens.
 * ----------------------------------------------------------------------
 * Alles wat hieronder met `// TODO` is gemarkeerd is een PLACEHOLDER en
 * moet door de eigenaar worden ingevuld. Zolang een veld in `TODO_FIELDS`
 * staat:
 *   - toont de footer de melding "bedrijfsgegevens volgen";
 *   - wordt het veld NIET opgenomen in de LocalBusiness JSON-LD;
 *   - toont het offerteformulier een waarschuwing (e-mail / telefoon).
 * Vul een veld in en haal de naam uit `TODO_FIELDS` — klaar.
 */
export const company = {
  /** Handelsnaam (bekend). */
  name: 'Haagse Maatkeukens',
  /** Vestigingsplaats en werkgebied (bekend). */
  city: 'Den Haag',
  region: 'Zuid-Holland',
  country: 'NL',

  legalName: 'Haagse Maatkeukens', // TODO: statutaire naam + rechtsvorm (bv. V.O.F. / B.V.)
  phone: '+31 00 000 00 00', // TODO: telefoonnummer (wordt ook gebruikt voor WhatsApp)
  email: 'info@example.com', // TODO: e-mailadres (ontvangt de offerteaanvragen via mailto)
  street: 'Straatnaam 00', // TODO: straat + huisnummer
  postcode: '0000 AA', // TODO: postcode
  kvk: '00000000', // TODO: KvK-nummer
  btw: 'NL000000000B00', // TODO: btw-identificatienummer
  siteUrl: 'https://www.example.com', // TODO: definitieve domeinnaam (ook in public/sitemap.xml, public/robots.txt en index.html)
} as const;

export type CompanyField = keyof typeof company;

/** Velden die nog een placeholder bevatten. Haal een veld hier weg zodra het is ingevuld. */
export const TODO_FIELDS: readonly CompanyField[] = [
  'legalName',
  'phone',
  'email',
  'street',
  'postcode',
  'kvk',
  'btw',
  'siteUrl',
];

export const isPlaceholder = (field: CompanyField): boolean => TODO_FIELDS.includes(field);
export const hasPlaceholders = (): boolean => TODO_FIELDS.length > 0;

/** "+31 6 12 34 56 78" -> "+31612345678" (voor tel:-links). */
export const phoneHref = (): string => `tel:${company.phone.replace(/[^\d+]/g, '')}`;

/** Alleen cijfers, zonder "+", zoals wa.me dat verwacht. */
export const whatsappNumber = (): string => company.phone.replace(/\D/g, '');

export const whatsappHref = (text?: string): string =>
  `https://wa.me/${whatsappNumber()}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const mailtoHref = (subject?: string, body?: string): string => {
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${company.email}${params.length ? `?${params.join('&')}` : ''}`;
};
