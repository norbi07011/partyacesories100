import { useId, useState, type CSSProperties } from 'react';
import { PACKAGE_IDS, PRODUCT_TYPES, pricing, type PackageId, type ProductType } from '../content/pricing';
import { estimate } from '../lib/estimate';
import { fill, useI18n } from '../i18n';
import { Button } from './ui';

function Segmented<T extends string>({
  legend, name, value, options, onChange,
}: { legend: string; name: string; value: T; options: { value: T; label: string; hint?: string }[]; onChange: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="mb-4 text-[11px] font-medium uppercase tracking-[0.24em] text-amber-300">{legend}</legend>
      <div className={`grid gap-2 ${options.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2'}`}>
        {options.map((opt) => {
          const checked = opt.value === value;
          return (
            <label
              key={opt.value}
              className={`relative flex min-h-14 cursor-pointer flex-col justify-center border px-4 py-3 transition-colors duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-amber-200 ${checked ? 'border-amber-200 bg-amber-200/[0.09] text-amber-50' : 'border-amber-200/20 text-white/70 hover:border-amber-200/50 hover:text-white'}`}
            >
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={checked}
                onChange={() => onChange(opt.value)}
                className="sr-only"
              />
              <span className="text-[15px] font-medium">{opt.label}</span>
              {opt.hint && <span className="mt-0.5 text-xs text-white/55">{opt.hint}</span>}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/**
 * Simple price indicator. All figures come from src/content/pricing.ts,
 * the arithmetic lives in src/lib/estimate.ts.
 */
export function PriceIndicator() {
  const { t, money, num } = useI18n();
  const ti = t.pricing.indicator;
  const cfg = pricing.indicator;
  const uid = useId();

  const [type, setType] = useState<ProductType>('keuken');
  const [pkg, setPkg] = useState<PackageId>('essential');
  const [metres, setMetres] = useState<number>(cfg.defaultMetres);
  const [demolition, setDemolition] = useState(false);

  const result = estimate(type, pkg, metres, demolition);
  const percent = ((metres - cfg.minMetres) / (cfg.maxMetres - cfg.minMetres)) * 100;
  const minus = Math.round((1 - cfg.lowFactor) * 100);
  const plus = Math.round((cfg.highFactor - 1) * 100);

  const query = new URLSearchParams({ type, pakket: pkg, lengte: String(metres) });
  if (result.demolition > 0) query.set('demontage', '1');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 border border-amber-200/20" data-testid="price-indicator">
      {/* controls */}
      <form className="lg:col-span-7 space-y-10 p-6 sm:p-10 lg:p-14" onSubmit={(e) => e.preventDefault()}>
        <Segmented
          legend={ti.type}
          name={`${uid}-type`}
          value={type}
          onChange={setType}
          options={PRODUCT_TYPES.map((v) => ({ value: v, label: v === 'keuken' ? ti.typeKeuken : ti.typeKast }))}
        />
        <Segmented
          legend={ti.package}
          name={`${uid}-package`}
          value={pkg}
          onChange={setPkg}
          options={PACKAGE_IDS.map((v) => ({ value: v, label: t.packages[v].name, hint: t.packages[v].tagline }))}
        />

        <div>
          <div className="mb-2 flex items-end justify-between gap-4">
            <label htmlFor={`${uid}-length`} className="text-[11px] font-medium uppercase tracking-[0.24em] text-amber-300">
              {ti.length}
            </label>
            <output htmlFor={`${uid}-length`} className="font-display text-4xl leading-none text-white" data-testid="metres">
              {num(metres)} {t.common.metresUnit}
            </output>
          </div>
          <input
            id={`${uid}-length`}
            type="range"
            className="hm-range"
            min={cfg.minMetres}
            max={cfg.maxMetres}
            step={cfg.stepMetres}
            value={metres}
            onChange={(e) => setMetres(Number(e.target.value))}
            aria-valuetext={`${num(metres)} ${t.common.metresUnit}`}
            style={{ '--p': `${percent}%` } as CSSProperties}
          />
          <div aria-hidden="true" className="flex justify-between text-xs text-white/50">
            <span>{num(cfg.minMetres)} {t.common.metresUnit}</span>
            <span>{num(cfg.maxMetres)} {t.common.metresUnit}</span>
          </div>
        </div>

        {type === 'keuken' && (
          <label className="flex cursor-pointer items-start gap-4">
            <input
              type="checkbox"
              className="hm-check mt-0.5"
              checked={demolition}
              onChange={(e) => setDemolition(e.target.checked)}
            />
            <span>
              <span className="block text-[15px] font-medium text-white">{ti.demolition}</span>
              <span className="block text-sm text-white/55">{ti.demolitionHint}</span>
            </span>
          </label>
        )}
      </form>

      {/* result */}
      <div className="lg:col-span-5 flex flex-col border-t lg:border-t-0 lg:border-l border-amber-200/20 bg-ink-800/70 p-6 sm:p-10 lg:p-14">
        <p className="hm-eyebrow">{ti.result}</p>
        <div aria-live="polite" aria-atomic="true" className="mt-8">
          {result.low !== null && result.high !== null && result.perMetre !== null ? (
            <>
              <p className="font-display text-[clamp(2.25rem,4.2vw,3.5rem)] leading-[1.05] text-amber-100" data-testid="range">
                {fill(ti.range, { low: money(result.low), high: money(result.high) })}
              </p>
              <p className="mt-5 text-sm leading-relaxed text-white/60" data-testid="calc">
                {fill(ti.calc, { metres: num(metres), price: money(result.perMetre), minus, plus })}
                {result.demolition > 0 && <>; {fill(ti.calcDemolition, { demolition: money(result.demolition) })}</>}
                .
              </p>
            </>
          ) : (
            <>
              <p className="font-display italic text-[clamp(2.25rem,4.2vw,3.5rem)] leading-[1.05] text-amber-100" data-testid="range">
                {ti.onRequestTitle}
              </p>
              <p className="mt-5 text-sm leading-relaxed text-white/60">{ti.onRequestText}</p>
            </>
          )}
        </div>
        <p className="mt-8 border-l border-amber-300/60 pl-5 text-sm leading-relaxed text-white/70" data-testid="disclaimer">
          {ti.disclaimer}
        </p>
        <div className="mt-auto pt-10">
          <Button to={`/offerte?${query.toString()}`} className="w-full">
            {ti.cta}
          </Button>
        </div>
      </div>
    </div>
  );
}
