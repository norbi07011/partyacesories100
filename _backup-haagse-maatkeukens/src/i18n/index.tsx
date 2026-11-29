import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { pricing } from '../content/pricing';
import { nl, type Dictionary } from './nl';

export type Lang = 'nl' | 'pl' | 'en';
export const LANGS: readonly Lang[] = ['nl', 'pl', 'en'];
export const LANG_NAMES: Record<Lang, string> = { nl: 'Nederlands', pl: 'Polski', en: 'English' };

/*
 * Dutch (the default and the SEO language) ships in the main bundle; Polish and
 * English are separate chunks, fetched the first time someone needs them.
 */
const LOADERS: Record<Exclude<Lang, 'nl'>, () => Promise<Dictionary>> = {
  pl: () => import('./pl').then((m) => m.pl),
  en: () => import('./en').then((m) => m.en),
};
const LOCALES: Record<Lang, string> = { nl: 'nl-NL', pl: 'pl-PL', en: 'en-GB' };
const STORAGE_KEY = 'hm-lang';

const isLang = (v: unknown): v is Lang => typeof v === 'string' && (LANGS as readonly string[]).includes(v);

const readStoredLang = (): Lang => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {
    /* localStorage unavailable (private mode): fall back to default */
  }
  return 'nl';
};

/** Replace {name} tokens; unknown tokens are left untouched. */
export const fill = (text: string, vars: Record<string, string | number>): string =>
  text.replace(/\{(\w+)\}/g, (match, key: string) => (key in vars ? String(vars[key]) : match));

const deepFill = <T,>(value: T, vars: Record<string, string | number>): T => {
  if (typeof value === 'string') return fill(value, vars) as T;
  if (Array.isArray(value)) return value.map((v) => deepFill(v, vars)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, deepFill(v, vars)])) as T;
  }
  return value;
};

type I18n = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Dictionary with all pricing.ts variables already filled in. */
  t: Dictionary;
  locale: string;
  /** 1100 -> "€ 1.100" (no decimals). */
  money: (amount: number) => string;
  /** 4.5 -> "4,5" */
  num: (value: number) => string;
};

const Ctx = createContext<I18n | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readStoredLang);
  const [dicts, setDicts] = useState<Partial<Record<Lang, Dictionary>>>({ nl });
  // While a language chunk loads, keep showing the last language that is ready (no flash of empty text).
  const [shown, setShown] = useState<Lang>('nl');

  useEffect(() => {
    if (dicts[lang]) {
      setShown(lang);
      return;
    }
    let alive = true;
    LOADERS[lang as Exclude<Lang, 'nl'>]()
      .then((d) => alive && setDicts((prev) => ({ ...prev, [lang]: d })))
      .catch(() => alive && setLang('nl'));
    return () => {
      alive = false;
    };
  }, [lang, dicts]);

  useEffect(() => {
    document.documentElement.lang = shown;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [shown]);

  // A visitor whose saved language is not Dutch waits for that chunk instead of seeing Dutch first.
  const firstPaintPending = useRef(lang !== 'nl');
  if (firstPaintPending.current && shown === lang) firstPaintPending.current = false;

  const value = useMemo<I18n>(() => {
    const lang = shown;
    const locale = LOCALES[lang];
    const moneyFmt = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: pricing.currency,
      maximumFractionDigits: 0,
    });
    const numFmt = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
    const money = (amount: number) => moneyFmt.format(amount);
    const vars = {
      weeksMin: pricing.leadTimeWeeks.min,
      weeksMax: pricing.leadTimeWeeks.max,
      deposit: pricing.payment.depositPercent,
      remainder: pricing.payment.remainderPercent,
      demolition: money(pricing.indicator.demolitionOldKitchen),
    };
    return {
      lang,
      setLang,
      t: deepFill(dicts[lang] ?? nl, vars),
      locale,
      money,
      num: (v: number) => numFmt.format(v),
    };
  }, [shown, dicts]);

  if (firstPaintPending.current) return null;
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useI18n(): I18n {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useI18n must be used within <LanguageProvider>');
  return ctx;
}
