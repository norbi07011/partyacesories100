import { useI18n } from '../i18n';
import { useSeo } from '../components/Seo';
import { ClosingCta, MaterialGrid, PageHero, ScopeLists, Section, SectionHead } from '../components/ui';
import { MediaWallElevation, Visual, WardrobeElevation } from '../components/visuals';
import { PackageCards } from '../components/Packages';
import { Reveal } from '../fx/Reveal';

export function Kasten() {
  useSeo('kasten');
  const { t } = useI18n();
  const k = t.kasten;

  const typeVisuals = [
    <WardrobeElevation key="w" label={t.media.labels.wardrobe} />,
    <MediaWallElevation key="m" label={t.media.labels.mediaWall} />,
    null,
  ];

  return (
    <>
      <PageHero
        eyebrow={k.hero.eyebrow}
        title={k.hero.title}
        lead={k.hero.lead}
        visual={<Visual slot="wardrobe" />}
      />

      <Section tight>
        <SectionHead eyebrow={k.types.eyebrow} title={k.types.title} />
        <Reveal as="ul" stagger={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
          {k.types.items.map((item, i) => (
            <li key={item.title} className="flex flex-col">
              {typeVisuals[i] ? (
                <div className="mb-7">{typeVisuals[i]}</div>
              ) : (
                <div aria-hidden="true" className="mb-7 hidden md:block" />
              )}
              <h3 className="font-display text-3xl md:text-4xl text-white">{item.title}</h3>
              <p className="mt-4 leading-relaxed text-white/65">{item.text}</p>
            </li>
          ))}
        </Reveal>
      </Section>

      <Section>
        <SectionHead eyebrow={k.scope.eyebrow} title={k.scope.title} />
        <ScopeLists included={k.scope.included} excluded={k.scope.excluded} note={k.scope.note} />
      </Section>

      <Section>
        <SectionHead eyebrow={k.options.eyebrow} title={k.options.title} lead={k.options.lead} />
        <MaterialGrid ids={['laminate', 'lacquer', 'veneer']} />
      </Section>

      <Section>
        <SectionHead eyebrow={k.packages.eyebrow} title={k.packages.title} lead={k.packages.lead} />
        <PackageCards type="kast" />
      </Section>

      <ClosingCta />
    </>
  );
}
