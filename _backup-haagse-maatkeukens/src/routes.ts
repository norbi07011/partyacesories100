import { lazy, type ComponentType } from 'react';

/**
 * Route-level code splitting. Home stays in the main bundle (first paint for most
 * visitors); every other page is its own chunk.
 *
 * `preloadRoute` lets PageTransitions fetch a chunk *before* starting the View
 * Transition, so the transition never snapshots an empty Suspense fallback.
 * `preloadAllRoutes` warms the rest once the browser is idle.
 */
type Loader = () => Promise<Record<string, ComponentType>>;

const loaders: Record<string, Loader> = {
  '/keukens': () => import('./pages/Keukens'),
  '/kasten': () => import('./pages/Kasten'),
  '/oplossingen': () => import('./pages/Oplossingen'),
  '/systemen': () => import('./pages/Systemen'),
  '/pakketten': () => import('./pages/Pakketten'),
  '/werkwijze': () => import('./pages/Werkwijze'),
  '/offerte': () => import('./pages/Offerte'),
  '/faq': () => import('./pages/Faq'),
  '/privacy': () => import('./pages/Legal'),
  '/algemene-voorwaarden': () => import('./pages/Legal'),
};

const page = (path: string, name: string) =>
  lazy(() => loaders[path]().then((m) => ({ default: m[name] })));

export const Pages = {
  Keukens: page('/keukens', 'Keukens'),
  Kasten: page('/kasten', 'Kasten'),
  Oplossingen: page('/oplossingen', 'Oplossingen'),
  Systemen: page('/systemen', 'Systemen'),
  Pakketten: page('/pakketten', 'Pakketten'),
  Werkwijze: page('/werkwijze', 'Werkwijze'),
  Offerte: page('/offerte', 'Offerte'),
  Faq: page('/faq', 'Faq'),
  Privacy: page('/privacy', 'Privacy'),
  Voorwaarden: page('/algemene-voorwaarden', 'Voorwaarden'),
};

/** Resolves once the chunk for `href` is loaded (immediately for eager or unknown routes). */
export const preloadRoute = (href: string): Promise<unknown> => {
  const path = href.split(/[?#]/)[0];
  const load = loaders[path];
  return load ? load().catch(() => undefined) : Promise.resolve();
};

export const preloadAllRoutes = () => {
  const run = () => Object.keys(loaders).forEach((p) => void preloadRoute(p));
  const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
  if (w.requestIdleCallback) w.requestIdleCallback(run);
  else window.setTimeout(run, 2000);
};
