import { Check } from 'lucide-react';
import { pricing } from '../content/pricing';
import { useI18n } from '../i18n';
import { useSeo } from '../components/Seo';
import { ClosingCta, PageHero, Section, SectionHead } from '../components/ui';
import { ProcessTimeline } from '../components/Process';
import { Reveal } from '../fx/Reveal';

export function Werkwijze() {
  useSeo('werkwijze');
  const { t } = useI18n();
  const w = t.werkwijze;

  return (
    <>
      <PageHero eyebrow={w.hero.eyebrow} title={w.hero.title} lead={w.hero.lead} />

      <Section tight>
        <ProcessTimeline />
      </Section>

      <Section>
        <SectionHead eyebrow={w.leadTime.eyebrow} title={w.leadTime.title} />
        <Reveal className="max-w-3xl">
          <p className="text-lg leading-relaxed text-white/70">{w.leadTime.text}</p>
        </Reveal>
      </Section>

      <Section>
        <SectionHead eyebrow={w.prepare.eyebrow} title={w.prepare.title} />
        <Reveal as="ul" stagger={0.08} className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
          {w.prepare.items.map((item) => (
            <li key={item} className="flex gap-4 border-b border-amber-200/15 pb-6 text-white/75 leading-relaxed">
              <span className="mt-1 grid place-items-center w-5 h-5 shrink-0 rounded-full border border-amber-300/60 text-amber-300">
                <Check aria-hidden="true" className="w-3 h-3" strokeWidth={2} />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </Reveal>
      </Section>

      <Section>
        <SectionHead eyebrow={w.payment.eyebrow} title={w.payment.title} lead={w.payment.text} />
        <Reveal stagger={0.12} className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
          <div className="hm-card p-8 sm:p-10">
            <p className="font-display text-6xl md:text-7xl leading-none text-amber-100">
              {pricing.payment.depositPercent}%
            </p>
            <p className="mt-6 text-white/70">{w.payment.deposit}</p>
          </div>
          <div className="hm-card p-8 sm:p-10">
            <p className="font-display text-6xl md:text-7xl leading-none text-amber-100">
              {pricing.payment.remainderPercent}%
            </p>
            <p className="mt-6 text-white/70">{w.payment.remainder}</p>
          </div>
        </Reveal>
      </Section>

      <ClosingCta />
    </>
  );
}
