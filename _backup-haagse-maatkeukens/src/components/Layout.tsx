import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { company, hasPlaceholders, mailtoHref, phoneHref } from '../content/company';
import { LANGS, LANG_NAMES, useI18n } from '../i18n';
import { PageTransitions, ScrollProgress, SmoothScroll } from '../fx/Engine';
import { currentScroll, gsap, lockScroll, reducedMotion } from '../fx/core';
import { JsonLd } from './Seo';

/* ───────────── Brand mark ───────────── */

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" onClick={onClick} className="group flex items-center gap-3" aria-label={`${company.name} — home`}>
      <span
        aria-hidden="true"
        className="grid place-items-center w-10 h-10 border border-amber-300/60 font-display text-lg leading-none text-amber-200 transition-colors duration-500 group-hover:bg-amber-200 group-hover:text-black"
      >
        HM
      </span>
      <span className="font-display text-[1.35rem] leading-none text-white whitespace-nowrap">
        Haagse <span className="italic text-amber-200">Maatkeukens</span>
      </span>
    </Link>
  );
}

/* ───────────── Language switcher: three plain buttons, keyboard friendly ───────────── */

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useI18n();
  return (
    <div role="group" aria-label={t.common.language} className={`flex items-center ${className}`}>
      {LANGS.map((code, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && <span aria-hidden="true" className="mx-1 h-3 w-px bg-white/20" />}
          <button
            type="button"
            lang={code}
            aria-pressed={lang === code}
            aria-label={LANG_NAMES[code]}
            title={LANG_NAMES[code]}
            onClick={() => setLang(code)}
            className={`min-w-9 h-9 px-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors duration-300 ${lang === code ? 'text-amber-200' : 'text-white/55 hover:text-white'}`}
          >
            {code}
          </button>
        </span>
      ))}
    </div>
  );
}

/* ───────────── Header: hides on scroll down, returns on scroll up ───────────── */

function Header() {
  const { t } = useI18n();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  // Stays true while the closing fade runs, so the overlay can animate out before it unmounts.
  const [closing, setClosing] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const overlay = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let last = currentScroll();
    const onScroll = () => {
      const y = currentScroll();
      setScrolled(y > 24);
      if (Math.abs(y - last) > 8) {
        setHidden(y > last && y > 320);
        last = y;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => {
    if (open) setClosing(true);
    setOpen(false);
  };

  // Fade the overlay in/out and stagger the links in (GSAP; instant with reduced motion).
  useLayoutEffect(() => {
    const el = overlay.current;
    if (!el) return;
    const reduce = reducedMotion();
    gsap.killTweensOf(el);
    if (open) {
      const ctx = gsap.context(() => {
        gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: reduce ? 0 : 0.35 });
        if (!reduce) {
          gsap.fromTo(
            '[data-menu-item]',
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out', delay: 0.08, stagger: 0.045 },
          );
        }
      }, el);
      return () => ctx.revert();
    }
    if (closing) {
      gsap.to(el, { opacity: 0, duration: reduce ? 0 : 0.35, onComplete: () => setClosing(false) });
    }
  }, [open, closing]);

  // Close the menu on navigation.
  useEffect(() => {
    closeMenu();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.search]);

  // Lock scroll, close on Escape and keep Tab inside the open menu.
  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const focusables = () =>
      Array.from(overlay.current?.querySelectorAll<HTMLElement>('a[href], button') ?? []).concat(
        menuButton.current ? [menuButton.current] : [],
      );
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMenu();
        menuButton.current?.focus();
        return;
      }
      if (e.key !== 'Tab') return;
      const items = focusables();
      if (!items.length) return;
      const active = document.activeElement as HTMLElement | null;
      const idx = active ? items.indexOf(active) : -1;
      if (e.shiftKey && idx <= 0) {
        e.preventDefault();
        items[items.length - 1].focus();
      } else if (!e.shiftKey && (idx === -1 || idx === items.length - 1)) {
        e.preventDefault();
        items[0].focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      lockScroll(false);
    };
  }, [open]);

  const links = [
    { href: '/keukens', label: t.nav.keukens },
    { href: '/kasten', label: t.nav.kasten },
    { href: '/oplossingen', label: t.nav.oplossingen },
    { href: '/systemen', label: t.nav.systemen },
    { href: '/pakketten', label: t.nav.pakketten },
    { href: '/werkwijze', label: t.nav.werkwijze },
    { href: '/faq', label: t.nav.faq },
  ];

  return (
    <>
      <header
        style={{ viewTransitionName: 'site-header' } as CSSProperties}
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-out border-b ${hidden && !open ? '-translate-y-full' : 'translate-y-0'} ${scrolled && !open ? 'bg-black/75 backdrop-blur-xl border-amber-200/10' : 'bg-transparent border-transparent'}`}
      >
        <div className="hm-container flex h-20 items-center justify-between gap-6">
          <Brand />

          <nav aria-label={t.common.mainNav} className="hidden xl:block">
            <ul className="flex items-center gap-9">
              {links.map((link) => {
                const active = location.pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      aria-current={active ? 'page' : undefined}
                      className={`group relative py-2 text-sm transition-colors duration-300 ${active ? 'text-amber-200' : 'text-white/75 hover:text-white'}`}
                    >
                      {link.label}
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 -bottom-0.5 h-px bg-amber-300 transition-[width] duration-500 ease-[var(--ease-out-expo)] ${active ? 'w-full' : 'w-0 group-hover:w-full'}`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden xl:flex items-center gap-6">
            <LanguageSwitcher />
            <Link
              to="/offerte"
              className="inline-flex items-center min-h-11 px-6 rounded-full border border-amber-200/40 text-sm font-medium text-amber-100 transition-colors duration-500 hover:bg-amber-200 hover:text-black hover:border-amber-200"
            >
              {t.common.ctaShort}
            </Link>
          </div>

          <button
            ref={menuButton}
            type="button"
            onClick={() => (open ? closeMenu() : setOpen(true))}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.common.menuClose : t.common.menuOpen}
            className="xl:hidden relative z-[60] grid place-items-center w-12 h-12 -mr-2 rounded-full border border-amber-200/30 text-amber-100 transition-colors hover:border-amber-200/70"
          >
            {open ? <X aria-hidden="true" className="w-5 h-5" strokeWidth={1.5} /> : <Menu aria-hidden="true" className="w-5 h-5" strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      {(open || closing) && (
          <div
            ref={overlay}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.common.menu}
            data-lenis-prevent
            className="xl:hidden fixed inset-0 z-[45] overflow-y-auto bg-black/[0.97] backdrop-blur-xl"
          >
            <div className="hm-container flex min-h-full flex-col pt-28 pb-10">
              <nav aria-label={t.common.mainNav}>
                <ul className="border-t border-amber-200/15">
                  {[{ href: '/', label: t.nav.home }, ...links].map((link, i) => (
                    <li
                      key={link.href}
                      data-menu-item
                      className="border-b border-amber-200/15"
                    >
                      <Link
                        to={link.href}
                        aria-current={location.pathname === link.href ? 'page' : undefined}
                        className={`flex items-baseline gap-5 py-4 font-display text-[2rem] leading-tight ${location.pathname === link.href ? 'text-amber-200' : 'text-white'}`}
                      >
                        <span aria-hidden="true" className="w-6 font-mono text-[11px] text-amber-300/70">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-10 flex flex-col gap-8">
                <Link
                  to="/offerte"
                  className="inline-flex items-center justify-center min-h-14 px-7 rounded-full bg-amber-200 text-black text-[15px] font-medium"
                >
                  {t.common.cta}
                </Link>
                <LanguageSwitcher className="-ml-2" />
              </div>
            </div>
          </div>
      )}
    </>
  );
}

/* ───────────── Footer (all company data comes from src/content/company.ts) ───────────── */

function Footer() {
  const { t } = useI18n();
  const nav = [
    { href: '/keukens', label: t.nav.keukens },
    { href: '/kasten', label: t.nav.kasten },
    { href: '/oplossingen', label: t.nav.oplossingen },
    { href: '/systemen', label: t.nav.systemen },
    { href: '/pakketten', label: t.nav.pakketten },
    { href: '/werkwijze', label: t.nav.werkwijze },
    { href: '/faq', label: t.nav.faq },
    { href: '/offerte', label: t.nav.offerte },
  ];
  const heading = 'mb-6 text-[11px] font-medium uppercase tracking-[0.28em] text-amber-300';
  const item = 'text-white/65 transition-colors duration-300 hover:text-amber-100';
  return (
    <footer className="relative border-t border-amber-200/15 bg-ink-900/80 overflow-hidden">
      <div className="hm-container relative pt-20 md:pt-28">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-x-10 gap-y-14">
          <div className="sm:col-span-2 lg:col-span-5">
            <Brand />
            <p className="mt-8 max-w-sm leading-relaxed text-white/60">{t.footer.tagline}</p>
            <LanguageSwitcher className="mt-8 -ml-2" />
          </div>

          <nav aria-label={t.footer.menu} className="lg:col-span-2">
            <h2 className={heading}>{t.footer.menu}</h2>
            <ul className="space-y-3">
              {nav.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className={`group inline-flex items-center gap-1 ${item}`}>
                    {link.label}
                    <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" strokeWidth={1.5} />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className={heading}>{t.footer.contact}</h2>
            <address className="not-italic space-y-3 text-white/65">
              <p className="text-white/85">{company.legalName}</p>
              <p>
                {company.street}
                <br />
                {company.postcode} {company.city}
              </p>
              <p>
                <a href={phoneHref()} className={item}>{company.phone}</a>
                <br />
                <a href={mailtoHref()} className={`${item} break-all`}>{company.email}</a>
              </p>
              <p className="text-sm text-white/50">
                {t.footer.kvk} {company.kvk}
                <br />
                {t.footer.btw} {company.btw}
              </p>
            </address>
          </div>

          <div className="lg:col-span-2">
            <h2 className={heading}>{t.footer.legal}</h2>
            <ul className="space-y-3">
              <li>
                <Link to="/privacy" className={item}>{t.footer.privacy}</Link>
                <span className="ml-2 text-[10px] uppercase tracking-[0.18em] text-amber-300/70">{t.footer.draftTag}</span>
              </li>
              <li>
                <Link to="/algemene-voorwaarden" className={item}>{t.footer.terms}</Link>
                <span className="ml-2 text-[10px] uppercase tracking-[0.18em] text-amber-300/70">{t.footer.draftTag}</span>
              </li>
            </ul>
            <p className="mt-8 text-sm text-white/50">{t.footer.area}</p>
          </div>
        </div>

        {hasPlaceholders() && (
          <p className="mt-14 border border-dashed border-amber-300/35 px-5 py-4 text-sm text-amber-100/90" data-testid="placeholder-notice">
            {t.footer.pending}
          </p>
        )}

        <div className="mt-14 border-t border-amber-200/15 py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-white/50">
          <p>
            © {new Date().getFullYear()} {company.name}. {t.footer.rights}
          </p>
          <p>{company.city}, Nederland</p>
        </div>
      </div>

      {/* large, quiet wordmark */}
      <div aria-hidden="true" className="pointer-events-none select-none px-4 pb-4 text-center font-display italic leading-[0.85] text-[15vw] text-amber-200/[0.06] whitespace-nowrap">
        Maatkeukens
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  return (
    <div className="relative flex min-h-screen flex-col font-sans text-white">
      <SmoothScroll />
      <PageTransitions />
      <ScrollProgress />
      <JsonLd />
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main-content')?.focus();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-5 focus:py-3 focus:bg-amber-200 focus:text-black focus:font-medium"
      >
        {t.common.skip}
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="relative z-10 flex-grow">
        {children}
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
