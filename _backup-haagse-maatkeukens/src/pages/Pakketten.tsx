import { useI18n } from '../i18n';
import { useSeo } from '../components/Seo';
import { ClosingCta, PageHero, Section, SectionHead } from '../components/ui';
import { PackageCards } from '../components/Packages';
import { PriceIndicator } from '../components/PriceIndicator';
import { Reveal } from '../fx/Reveal';

export function Pakketten() {
  useSeo('pakketten');
  const { t } = useI18n();
  const p = t.pricing;

  return (
    <>
      <PageHero eyebrow={p.hero.eyebrow} title={p.hero.title} lead={p.hero.lead} />

      <Section tight>
        <SectionHead eyebrow={t.packages.keukenTitle} title={t.keukens.packages.title} lead={t.keukens.packages.lead} />
        <PackageCards type="keuken" />
      </Section>

      <Section tight>
        <SectionHead eyebrow={t.packages.kastTitle} title={t.kasten.packages.title} lead={t.kasten.packages.lead} />
        <PackageCards type="kast" />
        <Reveal className="mt-14">
          <p className="max-w-3xl border-l border-amber-300/60 pl-6 text-sm md:text-base leading-relaxed text-amber-100/90">
            {p.excludedNote}
          </p>
        </Reveal>
      </Section>

      <Section id="indicatie">
        <SectionHead eyebrow={p.indicator.eyebrow} title={p.indicator.title} lead={p.indicator.lead} />
        <PriceIndicator />
      </Section>

      <ClosingCta />
    </>
  );
}
