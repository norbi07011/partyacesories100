/**
 * BEELD — één plek om later echte foto's in te hangen.
 * ----------------------------------------------------
 * Er zijn nog GEEN eigen projectfoto's. Daarom toont de site op elke
 * plek een in code getekende illustratie (SVG / CSS), met het bijschrift
 * "Illustratie — geen foto van opgeleverd werk".
 *
 * Echte foto toevoegen:
 *   1. Zet het bestand in `public/media/` (bij voorkeur .webp, ± 1600 px breed).
 *   2. Vul hieronder bij het juiste slot `src: '/media/bestandsnaam.webp'` in.
 *   3. Pas de alt-tekst aan in src/i18n/{nl,pl,en}.ts onder `media.<slot>`.
 * Zodra `src` is ingevuld, vervangt de foto automatisch de illustratie en
 * verdwijnt het bijschrift "Illustratie".
 *
 * Gebruik uitsluitend foto's van EIGEN werk (of beeld waarvoor een licentie
 * is). Geen stockfoto's presenteren als eigen projecten.
 */
export type MediaSlot = 'kitchen' | 'wardrobe' | 'mediaWall' | 'section';

export const media: Record<MediaSlot, { src: string | null }> = {
  /** Home-hero + pagina Keukens: aanzicht keuken. */
  kitchen: { src: null },
  /** Home "Wat wij maken" + pagina Kasten: inbouwkast. */
  wardrobe: { src: null },
  /** Kastenwand / tv-meubel. */
  mediaWall: { src: null },
  /** Doorsnede van een kast (opbouw: korpus, front, werkblad, plint). */
  section: { src: null },
};
