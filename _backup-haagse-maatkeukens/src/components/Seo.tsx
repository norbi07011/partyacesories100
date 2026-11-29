import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { company, isPlaceholder } from '../content/company';
import { useI18n } from '../i18n';
import type { Dictionary } from '../i18n/nl';

export type MetaKey = keyof Dictionary['meta'];

const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const OG_LOCALE = { nl: 'nl_NL', pl: 'pl_PL', en: 'en_GB' } as const;

/** Per-route <title>, description, Open Graph tags and (once the domain is known) canonical URL. */
export function useSeo(page: MetaKey, options: { noindex?: boolean } = {}) {
  const { t, lang } = useI18n();
  const { pathname } = useLocation();
  const { title, description } = t.meta[page];
  const noindex = options.noindex ?? false;

  useEffect(() => {
    document.title = title;
    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:locale"]', 'property', 'og:locale', OG_LOCALE[lang]);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMeta('meta[name="robots"]', 'name', 'robots', noindex ? 'noindex, follow' : 'index, follow');

    // Canonical + absolute URLs only once the real domain is filled in (company.ts).
    if (!isPlaceholder('siteUrl')) {
      const url = company.siteUrl.replace(/\/$/, '') + pathname;
      setMeta('meta[property="og:url"]', 'property', 'og:url', url);
      setMeta('meta[property="og:image"]', 'property', 'og:image', `${company.siteUrl.replace(/\/$/, '')}/og.png`);
      let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = url;
    }
  }, [title, description, lang, pathname, noindex]);
}

/**
 * LocalBusiness structured data, built from company.ts.
 * Fields that are still placeholders are left out on purpose.
 */
export function buildLocalBusiness(description: string): Record<string, unknown> {
  const address: Record<string, unknown> = {
    '@type': 'PostalAddress',
    addressLocality: company.city,
    addressRegion: company.region,
    addressCountry: company.country,
  };
  if (!isPlaceholder('street')) address.streetAddress = company.street;
  if (!isPlaceholder('postcode')) address.postalCode = company.postcode;

  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: company.name,
    description,
    address,
    areaServed: { '@type': 'City', name: company.city },
  };
  if (!isPlaceholder('legalName')) data.legalName = company.legalName;
  if (!isPlaceholder('siteUrl')) {
    data.url = company.siteUrl;
    data['@id'] = `${company.siteUrl.replace(/\/$/, '')}/#business`;
    data.image = `${company.siteUrl.replace(/\/$/, '')}/og.png`;
  }
  if (!isPlaceholder('phone')) data.telephone = company.phone;
  if (!isPlaceholder('email')) data.email = company.email;
  if (!isPlaceholder('btw')) data.vatID = company.btw;
  return data;
}

export function JsonLd() {
  const { t } = useI18n();
  const json = JSON.stringify(buildLocalBusiness(t.meta.home.description));
  useEffect(() => {
    let el = document.head.querySelector<HTMLScriptElement>('script#ld-business');
    if (!el) {
      el = document.createElement('script');
      el.type = 'application/ld+json';
      el.id = 'ld-business';
      document.head.appendChild(el);
    }
    el.textContent = json;
  }, [json]);
  return null;
}
