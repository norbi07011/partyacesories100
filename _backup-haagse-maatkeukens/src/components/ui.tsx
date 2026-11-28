import { Fragment, useId, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Check, Minus, Plus } from 'lucide-react';
import { useI18n } from '../i18n';
import { Reveal } from '../fx/Reveal';
import { Swatch, type MaterialId } from './visuals';

/* `*text*` in a dictionary title becomes the italic brass accent. */
export function Title({ text }: { text: string }) {
  const parts = text.split('*');
  return (
    <>
      {parts.map((part, i) =>
        i % 2 ? (
          <em key={i} className="hm-em">
            {part}
          </em>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/* ───────────── Buttons ───────────── */

type ButtonProps = {
  children: ReactNode;
  /** internal route */
  to?: string;
  /** external / mailto / tel */
  href?: string;
  variant?: 'primary' | 'secondary';
  className?: string;
  external?: boolean;
  type?: 'button' | 'submit';
  onClick?: () => void;
  arrow?: boolean;
};

const BTN_BASE =
  'group inline-flex items-center justify-center gap-3 min-h-14 px-7 rounded-full text-[15px] leading-5 font-medium text-center transition-colors duration-500 ease-out';
const BTN_VARIANT = {
  primary: 'bg-amber-200 text-black hover:bg-amber-50',
  secondary: 'border border-amber-200/35 text-amber-100 hover:border-amber-200/80 hover:bg-amber-200/[0.07]',
};

export function Button({ children, to, href, variant = 'primary', className = '', external, type = 'button', onClick, arrow = true }: ButtonProps) {
  const cls = `${BTN_BASE} ${BTN_VARIANT[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="w-4 h-4 shrink-0 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1"
          strokeWidth={1.5}
        />
      )}
    </>
  );
  if (to) return <Link to={to} className={cls}>{inner}</Link>;
  if (href) {
    return (
      <a href={href} className={cls} onClick={onClick} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <button type={type} className={cls} onClick={onClick}>
      {inner}
    </button>
  );
}

export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="hm-link group text-[15px]">
      <span>{children}</span>
      <ArrowUpRight
        aria-hidden="true"
        className="w-4 h-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        strokeWidth={1.5}
      />
    </Link>
  );
}

/* ───────────── Section scaffolding ───────────── */

export function Section({ children, className = '', id, tight = false }: { children: ReactNode; className?: string; id?: string; tight?: boolean }) {
  return (
    <section id={id} className={`relative ${tight ? 'py-16 md:py-24' : 'py-24 md:py-32 lg:py-40'} ${className}`}>
      <div className="hm-container">{children}</div>
    </section>
  );
}

export function SectionHead({
  eyebrow, title, lead, aside, as: Tag = 'h2', className = '',
}: { eyebrow: string; title: string; lead?: string; aside?: ReactNode; as?: 'h1' | 'h2'; className?: string }) {
  return (
    <Reveal stagger={0.08} className={`grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-8 mb-14 md:mb-20 ${className}`}>
      <div className="lg:col-span-8">
        <p className="hm-eyebrow mb-6 md:mb-8">{eyebrow}</p>
        <Tag className="font-display text-[clamp(2.25rem,5.2vw,4.5rem)] leading-[1.02] text-white text-balance">
          <Title text={title} />
        </Tag>
      </div>
      {(lead || aside) && (
        <div className="lg:col-span-4 lg:pt-12 flex flex-col gap-6 justify-end">
          {lead && <p className="text-base md:text-lg leading-relaxed text-white/65 max-w-xl">{lead}</p>}
          {aside}
        </div>
      )}
    </Reveal>
  );
}

/** Shared hero for the sub-pages: large serif title on the left, optional visual on the right. */
export function PageHero({ eyebrow, title, lead, visual, children }: { eyebrow: string; title: string; lead?: string; visual?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative pt-36 pb-16 md:pt-48 md:pb-24">
      <div className="hm-container">
        <div className={`grid grid-cols-1 ${visual ? 'lg:grid-cols-12' : ''} gap-x-12 gap-y-14 items-end`}>
          <Reveal stagger={0.09} className={visual ? 'lg:col-span-7' : 'max-w-5xl'}>
            <p className="hm-eyebrow mb-6 md:mb-8">{eyebrow}</p>
            <h1 className="font-display text-[clamp(2.75rem,7vw,6rem)] leading-[0.98] text-white text-balance">
              <Title text={title} />
            </h1>
            {lead && <p className="mt-8 md:mt-10 text-lg md:text-xl leading-relaxed text-white/65 max-w-2xl">{lead}</p>}
            {children && <div className="mt-10 flex flex-col sm:flex-row gap-4">{children}</div>}
          </Reveal>
          {visual && <Reveal delay={0.2} className="lg:col-span-5">{visual}</Reveal>}
        </div>
      </div>
      <div className="hm-container mt-16 md:mt-24">
        <div className="hm-rule" />
      </div>
    </section>
  );
}

/* ───────────── Included / not included ───────────── */

export function ScopeLists({ included, excluded, note }: { included: string[]; excluded: string[]; note?: string }) {
  const { t } = useI18n();
  return (
    <Reveal stagger={0.12} className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
      <div className="hm-card p-6 sm:p-10">
        <h3 className="font-display text-3xl md:text-4xl text-white mb-8">{t.common.included}</h3>
        <ul className="space-y-4">
          {included.map((item) => (
            <li key={item} className="flex gap-4 text-white/80 leading-relaxed">
              <span className="mt-1 grid place-items-center w-5 h-5 shrink-0 rounded-full border border-amber-300/60 text-amber-300">
                <Check aria-hidden="true" className="w-3 h-3" strokeWidth={2} />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="hm-card p-6 sm:p-10">
        <h3 className="font-display text-3xl md:text-4xl text-white mb-8">{t.common.excluded}</h3>
        <ul className="space-y-4">
          {excluded.map((item) => (
            <li key={item} className="flex gap-4 text-white/65 leading-relaxed">
              <span className="mt-1 grid place-items-center w-5 h-5 shrink-0 rounded-full border border-white/30 text-white/60">
                <Minus aria-hidden="true" className="w-3 h-3" strokeWidth={2} />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {note && (
          <p className="mt-8 border-l border-amber-300/60 pl-5 text-sm leading-relaxed text-amber-100/90">{note}</p>
        )}
      </div>
    </Reveal>
  );
}

/* ───────────── Materials ───────────── */

export function MaterialGrid({ ids }: { ids: MaterialId[] }) {
  const { t } = useI18n();
  const cols = ids.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3';
  return (
    <>
      <Reveal stagger={0.1} className={`grid grid-cols-2 ${cols} gap-x-4 gap-y-10 sm:gap-x-6`}>
        {ids.map((id, i) => (
          <article key={id} className="group">
            <div className="overflow-hidden border border-amber-200/15">
              <Swatch
                material={id}
                className="aspect-[4/5] transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
              />
            </div>
            <div className="mt-5 flex items-baseline gap-3">
              <span className="font-mono text-[11px] text-amber-300/80">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="font-display text-2xl md:text-3xl text-white">{t.materials[id].name}</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/60">{t.materials[id].text}</p>
          </article>
        ))}
      </Reveal>
      <p className="mt-10 text-xs text-white/50">{t.home.materials.note}</p>
    </>
  );
}

/* ───────────── FAQ accordion ───────────── */

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const uid = useId();
  return (
    <div className="border-t border-amber-200/20">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${uid}-panel-${i}`;
        const buttonId = `${uid}-button-${i}`;
        return (
          <div key={item.q} className="border-b border-amber-200/20">
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 md:py-8 text-left"
              >
                <span className={`font-display text-2xl md:text-3xl leading-tight transition-colors duration-300 ${isOpen ? 'text-amber-100' : 'text-white group-hover:text-amber-100'}`}>
                  {item.q}
                </span>
                <span className={`grid place-items-center w-10 h-10 shrink-0 rounded-full border transition-colors duration-300 ${isOpen ? 'border-amber-200 bg-amber-200 text-black' : 'border-amber-200/35 text-amber-200 group-hover:border-amber-200'}`}>
                  {isOpen ? <Minus aria-hidden="true" className="w-4 h-4" strokeWidth={1.5} /> : <Plus aria-hidden="true" className="w-4 h-4" strokeWidth={1.5} />}
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-8 md:pb-10 pr-12 md:pr-24 max-w-3xl text-base md:text-lg leading-relaxed text-white/70">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/* ───────────── Closing call to action ───────────── */

export function ClosingCta() {
  const { t } = useI18n();
  return (
    <section className="relative py-24 md:py-40 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(900px,120vw)] h-[420px] rounded-full bg-amber-500/[0.07] blur-[120px] pointer-events-none"
      />
      <div className="hm-container relative">
        <div className="hm-rule-center mb-16 md:mb-24" />
        <Reveal stagger={0.09} className="flex flex-col items-center text-center">
          <p className="hm-eyebrow mb-8">{t.cta.eyebrow}</p>
          <h2 className="font-display text-[clamp(2.5rem,6.4vw,5.5rem)] leading-[1] text-white max-w-5xl text-balance">
            <Title text={t.cta.title} />
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/65">{t.cta.text}</p>
          <div className="mt-12 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Button to="/offerte">{t.common.cta}</Button>
            <Button to="/pakketten" variant="secondary">{t.common.viewPackages}</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
