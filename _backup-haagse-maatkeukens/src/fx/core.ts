import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

/** Shared scroll state written by Lenis (or the native fallback). */
export const scrollState = {
  lenis: null as Lenis | null,
};

export const reducedMotion = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Stop/start scrolling (mobile menu overlay). */
export const lockScroll = (locked: boolean) => {
  const l = scrollState.lenis;
  if (l) {
    if (locked) l.stop();
    else l.start();
  }
  document.documentElement.style.overflow = locked ? 'hidden' : '';
};

export const scrollToTop = (immediate = true) => {
  if (scrollState.lenis) scrollState.lenis.scrollTo(0, { immediate, force: true });
  else window.scrollTo(0, 0);
};

export const currentScroll = (): number => (scrollState.lenis ? scrollState.lenis.scroll : window.scrollY);
