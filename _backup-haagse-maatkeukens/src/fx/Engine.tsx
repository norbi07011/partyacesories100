import { useEffect, useRef } from 'react';
import { flushSync } from 'react-dom';
import { useLocation, useNavigate } from 'react-router-dom';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, scrollState, reducedMotion, scrollToTop, currentScroll } from './core';
import { preloadRoute } from '../routes';

/* ───────────── Smooth scroll (Lenis), off when the user prefers reduced motion ───────────── */

export function SmoothScroll() {
  useEffect(() => {
    if (reducedMotion()) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    scrollState.lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      scrollState.lenis = null;
    };
  }, []);

  // Keep ScrollTrigger measurements fresh when fonts load or the layout changes.
  useEffect(() => {
    let t: number | undefined;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(t);
      t = window.setTimeout(() => ScrollTrigger.refresh(), 180);
    });
    ro.observe(document.body);
    return () => {
      ro.disconnect();
      window.clearTimeout(t);
    };
  }, []);

  return null;
}

/* ───────────── Thin brass scroll-progress hairline ───────────── */

export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, currentScroll() / max)) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="fixed inset-x-0 top-0 z-[70] h-px pointer-events-none" aria-hidden="true">
      <div ref={bar} className="h-full origin-left bg-amber-300/80" style={{ transform: 'scaleX(0)' }} />
    </div>
  );
}

/* ───────────── Page transitions (View Transitions API) ───────────── */

const runTransition = (update: () => void) => {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  const apply = () => {
    flushSync(update);
    scrollToTop(true);
  };
  if (doc.startViewTransition && !reducedMotion()) doc.startViewTransition(apply);
  else apply();
};

/** Intercepts internal link clicks and runs them through a View Transition. */
export function PageTransitions() {
  const navigate = useNavigate();
  const location = useLocation();
  const here = useRef('');
  here.current = location.pathname + location.search;
  const first = useRef(true);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a) return;
      if ((a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      const href = a.getAttribute('href');
      if (!href || !href.startsWith('/') || href.startsWith('//')) return;
      e.preventDefault();
      if (href === here.current) {
        if (scrollState.lenis) scrollState.lenis.scrollTo(0, { duration: 1.2 });
        else window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' });
        return;
      }
      // Load the page chunk first so the View Transition captures the real page, not a fallback.
      void preloadRoute(href).then(() => runTransition(() => navigate(href)));
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [navigate]);

  // On every route change: scroll to top, re-measure triggers, move focus to <main>.
  useEffect(() => {
    scrollToTop(true);
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 80);
    if (first.current) first.current = false;
    else document.getElementById('main-content')?.focus({ preventScroll: true });
    return () => window.clearTimeout(id);
  }, [location.pathname]);

  return null;
}
