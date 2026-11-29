import { useI18n } from '../i18n';
import { useSeo } from '../components/Seo';
import { ClosingCta, FaqList, PageHero, Section } from '../components/ui';

export function Faq() {
  useSeo('faq');
  const { t } = useI18n();
  return (
    <>
      <PageHero eyebrow={t.faq.hero.eyebrow} title={t.faq.hero.title} lead={t.faq.hero.lead} />
      <Section tight>
        <FaqList items={t.faq.items} />
      </Section>
      <ClosingCta />
    </>
  );
}
