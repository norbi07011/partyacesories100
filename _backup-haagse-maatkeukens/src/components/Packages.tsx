import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PACKAGE_IDS, pricing, type ProductType } from '../content/pricing';
import { useI18n } from '../i18n';
import { Reveal } from '../fx/Reveal';

/** Three package cards for one product type. Prices come from src/content/pricing.ts. */
export function PackageCards({ type, compact = false }: { type: ProductType; compact?: boolean }) {
  const { t, money } = useI18n();
  return (
    <Reveal stagger={0.1} className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
      {PACKAGE_IDS.map((id, i) => {
        const pkg = t.packages[id];
        const price: number | null = pricing.fromPerMetre[type][id];
        return (
          <article key={id} className="hm-card group flex flex-col p-6 sm:p-10" data-package={`${type}-${id}`}>
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-mono text-[11px] text-amber-300/80">{String(i + 1).padStart(2, '0')}</p>
              <p className="text-[11px] uppercase tracking-[0.22em] text-amber-200/80 text-right">{pkg.tagline}</p>
            </div>
            <h3 className="mt-8 font-display text-4xl md:text-5xl text-white">{pkg.name}</h3>
            <p className="mt-4 min-h-12 leading-relaxed text-white/65">{pkg[type].text}</p>

            <div className="mt-8 border-y border-amber-200/15 py-6">
              {price !== null ? (
                <>
                  <p className="flex items-baseline gap-2">
                    <span className="text-sm text-white/60">{t.common.from}</span>
                    <span className="font-display text-5xl leading-none text-amber-100" data-price>
                      {money(price)}
                    </span>
                  </p>
                  <p className="mt-3 text-sm text-white/55">
                    {t.common.perMetre} · {t.common.inclVat}
                  </p>
                </>
              ) : (
                <>
                  <p className="font-display text-5xl leading-none text-amber-100 italic" data-price>
                    {t.common.onRequest}
                  </p>
                  <p className="mt-3 text-sm text-white/55">{pkg.tagline}</p>
                </>
              )}
            </div>

            {!compact && (
              <ul className="mt-8 space-y-3">
                {pkg[type].features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-[15px] leading-relaxed text-white/75">
                    <Check aria-hidden="true" className="mt-1 w-4 h-4 shrink-0 text-amber-300" strokeWidth={1.5} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-auto pt-10">
              <Link
                to={`/offerte?type=${type}&pakket=${id}`}
                className="hm-link group/link text-[15px]"
                aria-label={`${t.packages.choose}: ${pkg.name} (${type === 'keuken' ? t.packages.keukenTitle : t.packages.kastTitle})`}
              >
                <span>{t.packages.choose}</span>
                <ArrowRight aria-hidden="true" className="w-4 h-4 transition-transform duration-500 group-hover/link:translate-x-1" strokeWidth={1.5} />
              </Link>
            </div>
          </article>
        );
      })}
    </Reveal>
  );
}
