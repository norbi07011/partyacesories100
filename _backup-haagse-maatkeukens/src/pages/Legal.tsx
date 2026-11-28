import { AlertTriangle } from 'lucide-react';
import { company, isPlaceholder } from '../content/company';
import { useI18n } from '../i18n';
import { useSeo, type MetaKey } from '../components/Seo';
import { PageHero, Section } from '../components/ui';
import { Reveal } from '../fx/Reveal';

type LegalDoc = {
  title: string;
  intro: string;
  sections: readonly { readonly title: string; readonly text: string }[];
};

/** Shared layout for the two draft legal pages. Both are noindex until checked by a lawyer. */
function LegalPage({ page, doc }: { page: MetaKey; doc: LegalDoc }) {
  useSeo(page, { noindex: true });
  const { t } = useI18n();
  return (
    <>
      <PageHero eyebrow={t.common.draft} title={doc.title} lead={doc.intro} />
      <Section tight>
        <Reveal className="mb-12 flex gap-3 border border-amber-300/40 bg-amber-300/[0.06] p-5 text-sm leading-relaxed text-amber-100/90">
          <AlertTriangle aria-hidden="true" className="mt-0.5 w-4 h-4 shrink-0" strokeWidth={1.5} />
          <span>{t.common.draft}</span>
        </Reveal>

        <div className="max-w-3xl">
          {doc.sections.map((section, i) => (
            <Reveal key={section.title} as="section" className="border-t border-amber-200/20 py-9">
              <div className="flex items-baseline gap-5">
                <span aria-hidden="true" className="font-mono text-[11px] text-amber-300/80">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h2 className="font-display text-2xl md:text-3xl text-white">{section.title}</h2>
              </div>
              <p className="mt-5 pl-0 sm:pl-10 leading-relaxed text-white/70">{section.text}</p>
            </Reveal>
          ))}

          <Reveal className="border-t border-amber-200/20 pt-9 text-sm leading-relaxed text-white/55">
            <p>
              {company.name}
              {!isPlaceholder('kvk') && ` · ${t.footer.kvk} ${company.kvk}`}
              {!isPlaceholder('btw') && ` · ${t.footer.btw} ${company.btw}`}
            </p>
            {!isPlaceholder('email') && <p className="mt-2">{company.email}</p>}
          </Reveal>
        </div>
      </Section>
    </>
  );
}

export function Privacy() {
  const { t } = useI18n();
  return <LegalPage page="privacy" doc={t.legal.privacy} />;
}

export function Voorwaarden() {
  const { t } = useI18n();
  return <LegalPage page="voorwaarden" doc={t.legal.terms} />;
}
