import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { makers, systems, type System } from '../content/systems';
import { ZONES, type Zone } from '../content/solutions';
import { fill, useI18n } from '../i18n';
import { useSeo } from '../components/Seo';
import { ClosingCta, PageHero, Section } from '../components/ui';
import { Reveal } from '../fx/Reveal';

type ZoneFilter = Zone | 'all';
type MakerFilter = string | 'all';

function Chips<T extends string>({
  label, value, options, render, onChange,
}: { label: string; value: T; options: T[]; render: (v: T) => string; onChange: (v: T) => void }) {
  return (
    <div>
      <p className="hm-eyebrow mb-4">{label}</p>
      <div role="group" aria-label={label} className="flex flex-wrap gap-2">
        {options.map((option) => {
          const active = option === value;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(option)}
              className={`min-h-10 rounded-full border px-4 text-[13px] transition-colors duration-300 ${
                active
                  ? 'border-amber-200 bg-amber-200 text-black'
                  : 'border-amber-200/25 text-white/70 hover:border-amber-200/70 hover:text-white'
              }`}
            >
              {render(option)}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SystemRow({ system }: { system: System }) {
  const { t } = useI18n();
  return (
    <article className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-4 border-b border-amber-200/15 py-7">
      <div className="md:col-span-4">
        <p className="text-[11px] uppercase tracking-[0.22em] text-amber-300/80">{system.maker}</p>
        <h3 className="mt-2 font-display text-2xl md:text-[1.6rem] leading-tight text-white">
          {system.model}
          {system.isNew && (
            <span className="ml-3 align-middle border border-amber-300/60 px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] text-amber-200">
              {t.systems.newBadge}
            </span>
          )}
        </h3>
      </div>

      <dl className="md:col-span-5 flex flex-wrap gap-x-8 gap-y-3 self-center">
        {system.specs.length === 0 ? (
          <span aria-hidden="true" className="text-white/25">—</span>
        ) : (
          system.specs.map((spec) => (
            <div key={spec.k}>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-white/45">{t.systems.spec[spec.k]}</dt>
              <dd className="mt-1 text-[15px] text-white/85 tabular-nums">{spec.v}</dd>
            </div>
          ))
        )}
      </dl>

      <div className="md:col-span-3 self-center md:text-right">
        <p className="text-sm text-white/50">{t.solutions.zones[system.zone]}</p>
        {system.url && (
          <a
            href={system.url}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="hm-link group mt-2 text-[13px]"
          >
            <span>{t.systems.link}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="w-3.5 h-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </a>
        )}
      </div>
    </article>
  );
}

export function Systemen() {
  useSeo('systemen');
  const { t } = useI18n();
  const [maker, setMaker] = useState<MakerFilter>('all');
  const [zone, setZone] = useState<ZoneFilter>('all');

  const shown = useMemo(
    () =>
      systems.filter((s) => (maker === 'all' || s.maker === maker) && (zone === 'all' || s.zone === zone)),
    [maker, zone],
  );

  const makerOptions: MakerFilter[] = ['all', ...makers()];
  const zoneOptions: ZoneFilter[] = ['all', ...ZONES.filter((z) => systems.some((s) => s.zone === z))];

  return (
    <>
      <PageHero eyebrow={t.systems.hero.eyebrow} title={t.systems.hero.title} lead={t.systems.hero.lead} />

      <Section tight>
        <Reveal className="mb-12 md:mb-16 flex flex-col gap-9">
          <Chips
            label={t.systems.filterMaker}
            value={maker}
            options={makerOptions}
            render={(m) => (m === 'all' ? t.systems.all : m)}
            onChange={setMaker}
          />
          <Chips
            label={t.systems.filterZone}
            value={zone}
            options={zoneOptions}
            render={(z) => (z === 'all' ? t.systems.all : t.solutions.zones[z as Zone])}
            onChange={setZone}
          />
          <p className="text-sm text-white/50">{fill(t.systems.count, { count: shown.length })}</p>
        </Reveal>

        {shown.length === 0 ? (
          <p className="text-white/60">{t.systems.empty}</p>
        ) : (
          <div className="border-t border-amber-200/15">
            {shown.map((system) => (
              <SystemRow key={`${system.maker}-${system.model}`} system={system} />
            ))}
          </div>
        )}

        <Reveal className="mt-14">
          <p className="max-w-3xl border-l border-amber-300/60 pl-6 text-sm leading-relaxed text-amber-100/90">
            {t.systems.note}
          </p>
        </Reveal>
      </Section>

      <ClosingCta />
    </>
  );
}
