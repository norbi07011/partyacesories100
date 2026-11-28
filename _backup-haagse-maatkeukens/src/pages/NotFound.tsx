import { useI18n } from '../i18n';
import { useSeo } from '../components/Seo';
import { Button, Title } from '../components/ui';
import { Reveal } from '../fx/Reveal';

export function NotFound() {
  useSeo('notFound', { noindex: true });
  const { t } = useI18n();
  return (
    <section className="relative grid min-h-[70vh] place-items-center pt-36 pb-24">
      <div className="hm-container">
        <Reveal stagger={0.1} className="max-w-3xl">
          <p aria-hidden="true" className="font-display text-7xl md:text-8xl leading-none text-amber-200/35">
            {t.notFound.code}
          </p>
          <h1 className="mt-8 font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.02] text-white text-balance">
            <Title text={t.notFound.title} />
          </h1>
          <p className="mt-7 text-lg leading-relaxed text-white/65">{t.notFound.text}</p>
          <div className="mt-11 flex flex-col sm:flex-row gap-4">
            <Button to="/">{t.common.backHome}</Button>
            <Button to="/offerte" variant="secondary">
              {t.common.ctaShort}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
