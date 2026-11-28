import { useI18n } from '../i18n';
import { useSeo } from '../components/Seo';
import { ClosingCta, MaterialGrid, PageHero, ScopeLists, Section, SectionHead } from '../components/ui';
import { CabinetSection, Visual } from '../components/visuals';
import { PackageCards } from '../components/Packages';
import { Reveal } from '../fx/Reveal';

export function Keukens() {
  useSeo('keukens');
  const { t } = useI18n();
  const k = t.keukens;

  return (
    <>
      <PageHero
        eyebrow={k.hero.eyebrow}
        title={k.hero.title}
        lead={k.hero.lead}
        visual={<Visual slot="kitchen" />}
      />

      <Section tight>
        <SectionHead eyebrow={k.scope.eyebrow} title={k.scope.title} />
        <ScopeLists included={k.scope.included} excluded={k.scope.excluded} note={k.scope.gasNote} />
      </Section>

      <Section>
        <SectionHead eyebrow={k.anatomy.eyebrow} title={k.anatomy.title} />
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-10 items-center">
          <div className="lg:col-span-7">
            <CabinetSection label={t.media.labels.section} />
          </div>
          <ol className="lg:col-span-5 space-y-5">
            {k.anatomy.parts.map((part, i) => (
              <li key={part} className="flex items-baseline gap-5 border-b border-amber-200/15 pb-5">
                <span aria-hidden="true" className="font-mono text-[11px] text-amber-300/80">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-2xl md:text-3xl text-white">{part}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </Section>

      <Section>
        <SectionHead eyebrow={k.options.eyebrow} title={k.options.title} lead={k.options.lead} />
        <MaterialGrid ids={['laminate', 'lacquer', 'veneer']} />
      </Section>

      <Section>
        <SectionHead eyebrow={k.packages.eyebrow} title={k.packages.title} lead={k.packages.lead} />
        <PackageCards type="keuken" />
      </Section>

      <ClosingCta />
    </>
  );
}
