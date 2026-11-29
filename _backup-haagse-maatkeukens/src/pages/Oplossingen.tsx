import { useState } from 'react';
import { ZONES, visibleSolutions, type Zone } from '../content/solutions';
import { fill, useI18n } from '../i18n';
import { useSeo } from '../components/Seo';
import { ClosingCta, PageHero, Section } from '../components/ui';
import { SolutionCard } from '../components/SolutionCard';
import { Reveal } from '../fx/Reveal';

type Filter = Zone | 'all';

export function Oplossingen() {
  useSeo('oplossingen');
  const { t } = useI18n();
  const [filter, setFilter] = useState<Filter>('all');

  const all = visibleSolutions();
  // Only offer a zone tab when the catalogue actually has cards for it.
  const zones: Filter[] = ['all', ...ZONES.filter((z) => all.some((s) => s.zone === z))];
  const shown = filter === 'all' ? all : all.filter((s) => s.zone === filter);

  return (
    <>
      <PageHero
        eyebrow={t.solutions.hero.eyebrow}
        title={t.solutions.hero.title}
        lead={t.solutions.hero.lead}
      />

      <Section tight>
        <Reveal className="mb-12 md:mb-16">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-4">
            <p className="hm-eyebrow">{t.solutions.filter}</p>
            <p className="text-sm text-white/50">{fill(t.solutions.count, { count: shown.length })}</p>
          </div>
          <div role="group" aria-label={t.solutions.filter} className="mt-6 flex flex-wrap gap-2">
            {zones.map((zone) => {
              const active = zone === filter;
              return (
                <button
                  key={zone}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(zone)}
                  className={`min-h-11 rounded-full border px-5 text-[14px] transition-colors duration-300 ${
                    active
                      ? 'border-amber-200 bg-amber-200 text-black'
                      : 'border-amber-200/25 text-white/75 hover:border-amber-200/70 hover:text-white'
                  }`}
                >
                  {t.solutions.zones[zone]}
                </button>
              );
            })}
          </div>
        </Reveal>

        {shown.length === 0 ? (
          <p className="text-white/60">{t.solutions.empty}</p>
        ) : (
          <Reveal key={filter} stagger={0.06} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-7">
            {shown.map((solution) => (
              <SolutionCard key={solution.id} solution={solution} />
            ))}
          </Reveal>
        )}

        <Reveal className="mt-14">
          <p className="max-w-3xl border-l border-amber-300/60 pl-6 text-sm leading-relaxed text-amber-100/90">
            {t.solutions.brandNote}
          </p>
        </Reveal>
      </Section>

      <ClosingCta />
    </>
  );
}
