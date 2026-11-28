import { useLayoutEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';
import { gsap, reducedMotion } from './core';

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Extra delay in seconds. */
  delay?: number;
  /** When set, the direct children animate one after another. */
  stagger?: number;
  as?: ElementType;
  style?: CSSProperties;
  id?: string;
};

/**
 * Quiet scroll reveal: a short rise + fade, once.
 * Does nothing when the user prefers reduced motion.
 */
export function Reveal({ children, className, delay = 0, stagger, as: Tag = 'div', style, id }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    const targets = stagger !== undefined ? Array.from(el.children) : [el];
    const ctx = gsap.context(() => {
      gsap.from(targets, {
        y: 28,
        opacity: 0,
        duration: 1.1,
        ease: 'expo.out',
        delay,
        stagger: stagger ?? 0,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [delay, stagger]);
  return (
    <Tag ref={ref} className={className} style={style} id={id}>
      {children}
    </Tag>
  );
}

/**
 * Draws the strokes of the SVG(s) inside it when scrolled into view
 * (stroke-dashoffset). Elements marked `data-nodraw` simply fade in.
 */
export function DrawOnView({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    const shapes = Array.from(
      el.querySelectorAll<SVGGeometryElement>('svg :is(path, line, rect, circle, polyline):not([data-nodraw]):not([data-nodraw] *)'),
    );
    const fades = Array.from(el.querySelectorAll<SVGElement>('svg [data-nodraw]'));
    shapes.forEach((s) => s.setAttribute('pathLength', '1'));
    const ctx = gsap.context(() => {
      const st = { trigger: el, start: 'top 85%', once: true };
      gsap.fromTo(
        shapes,
        { strokeDasharray: 1, strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          duration: 1.5,
          ease: 'power2.inOut',
          stagger: { amount: 1.1 },
          scrollTrigger: st,
          onComplete: () => {
            gsap.set(shapes, { clearProps: 'strokeDasharray,strokeDashoffset' });
            shapes.forEach((s) => s.removeAttribute('pathLength'));
          },
        },
      );
      if (fades.length) {
        gsap.from(fades, { opacity: 0, duration: 1, delay: 1.1, ease: 'power1.out', scrollTrigger: st });
      }
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
