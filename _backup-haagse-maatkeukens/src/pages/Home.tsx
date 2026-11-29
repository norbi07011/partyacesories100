import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useI18n } from '../i18n';
import { useSeo } from '../components/Seo';
import { Button, ClosingCta, FaqList, MaterialGrid, Section, SectionHead, TextLink, Title } from '../components/ui';
import { Visual } from '../components/visuals';
import { PackageCards } from '../components/Packages';
import { SolutionCard } from '../components/SolutionCard';
import { featuredSolutions } from '../content/solutions';
import { makers, newSystems, systems } from '../content/systems';
import { ProcessRow } from '../components/Process';
import { Reveal } from '../fx/Reveal';

const WORK_LINKS = ['/keukens', '/kasten', '/kasten'] as const;
const WORK_SLOTS = ['kitchen', 'wardrobe', 'mediaWall'] as const;

function Hero() {
  const { t } = useI18n();
  const h = t.home.hero;
  return (
    <section className="relative pt-36 pb-20 md:pt-48 md:pb-28">
      <div className="hm-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-16 items-end">
          <Reveal stagger={0.1} className="lg:col-span-7">
            <p className="hm-eyebrow mb-7 md:mb-9">{h.eyebrow}</p>
            <h1 className="font-display text-[clamp(2.75rem,7.4vw,6.5rem)] leading-[0.96] text-white text-balance">
              <Title text={h.title} />
            </h1>
            <p className="mt-9 md:mt-11 max-w-2xl text-lg md:text-xl leading-relaxed text-white/65">{h.lead}</p>
            <div className="mt-11 flex flex-col sm:flex-row gap-4">
              <Button to="/offerte">{t.common.cta}</Button>
              <Button to="/pakketten" variant="secondary">
                {t.common.viewPackages}
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.24} className="lg:col-span-5">
            <Visual slot="kitchen" />
          </Reveal>
        </div>

        <Reveal
          as="ul"
          stagger={0.08}
          className="mt-20 md:mt-28 grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-6 border-t border-amber-200/20 pt-8"
        >
          {t.home.hero.facts.map((fact) => (
            <li key={fact} className="flex items-baseline gap-3 text-[15px] text-white/70">
              <span aria-hidden="true" className="w-[5px] h-[5px] shrink-0 rounded-full bg-amber-300" />
              <span>{fact}</span>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Pillars() {
  const { t } = useI18n();
  const p = t.home.pillars;
  return (
    <Section>
      <SectionHead eyebrow={p.eyebrow} title={p.title} />
      <Reveal as="ul" stagger={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
        {p.items.map((item, i) => (
          <li key={item.title} className="border-t border-amber-200/25 pt-7">
            <p aria-hidden="true" className="font-mono text-[11px] text-amber-300/80">
              {String(i + 1).padStart(2, '0')}
            </p>
            <h3 className="mt-6 font-display text-3xl md:text-4xl text-white">{item.title}</h3>
            <p className="mt-4 leading-relaxed text-white/65">{item.text}</p>
          </li>
        ))}
      </Reveal>
    </Section>
  );
}

function Work() {
  const { t } = useI18n();
  const w = t.home.work;
  return (
    <Section>
      <SectionHead eyebrow={w.eyebrow} title={w.title} lead={w.lead} />
      <Reveal as="ul" stagger={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-14">
        {w.items.map((item, i) => (
          <li key={item.title}>
            <Link to={WORK_LINKS[i]} className="group block">
              <Visual slot={WORK_SLOTS[i]} caption={false} />
              <div className="mt-7 flex items-start justify-between gap-4">
                <h3 className="font-display text-3xl md:text-4xl text-white transition-colors duration-500 group-hover:text-amber-100">
                  {item.title}
                </h3>
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-2 w-5 h-5 shrink-0 text-amber-300/70 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1 group-hover:-translate-y-1"
                  strokeWidth={1.5}
                />
              </div>
              <p className="mt-4 leading-relaxed text-white/65">{item.text}</p>
              <span className="mt-5 inline-block text-[15px] text-amber-200/90">{item.link}</span>
            </Link>
          </li>
        ))}
      </Reveal>
    </Section>
  );
}

function Solutions() {
  const { t } = useI18n();
  const s = t.solutions.home;
  const items = featuredSolutions();
  if (items.length === 0) return null;
  return (
    <Section>
      <SectionHead
        eyebrow={s.eyebrow}
        title={s.title}
        lead={s.lead}
        aside={<TextLink to="/oplossingen">{s.more}</TextLink>}
      />
      <Reveal stagger={0.08} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-7">
        {items.map((solution) => (
          <SolutionCard key={solution.id} solution={solution} />
        ))}
      </Reveal>
    </Section>
  );
}

function SystemsTeaser() {
  const { t } = useI18n();
  const s = t.systems.home;
  const fresh = newSystems().slice(0, 8);
  return (
    <Section>
      <SectionHead
        eyebrow={s.eyebrow}
        title={s.title}
        lead={s.lead}
        aside={<TextLink to="/systemen">{s.more}</TextLink>}
      />
      <Reveal stagger={0.05} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-8">
        {makers().map((maker) => (
          <p key={maker} className="border-t border-amber-200/20 pt-4 text-[15px] text-white/70">
            {maker}
          </p>
        ))}
      </Reveal>
      <Reveal className="mt-14 flex flex-wrap items-baseline gap-x-3 gap-y-3">
        <span className="hm-eyebrow mr-2">{t.systems.newBadge}</span>
        {fresh.map((system) => (
          <span key={`${system.maker}-${system.model}`} className="border border-amber-200/20 px-2.5 py-1 text-xs text-white/70">
            <span className="text-amber-200/90">{system.maker}</span> {system.model}
          </span>
        ))}
        <span className="text-xs text-white/40">+{systems.length - fresh.length}</span>
      </Reveal>
    </Section>
  );
}

function Materials() {
  const { t } = useI18n();
  const m = t.home.materials;
  return (
    <Section>
      <SectionHead eyebrow={m.eyebrow} title={m.title} lead={m.lead} />
      <MaterialGrid ids={['laminate', 'lacquer', 'veneer', 'stone']} />
    </Section>
  );
}

function Process() {
  const { t } = useI18n();
  const p = t.home.process;
  return (
    <Section>
      <SectionHead
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        aside={<TextLink to="/werkwijze">{p.more}</TextLink>}
      />
      <ProcessRow />
    </Section>
  );
}

function Packages() {
  const { t } = useI18n();
  const p = t.home.packages;
  return (
    <Section>
      <SectionHead
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        aside={<TextLink to="/pakketten">{p.more}</TextLink>}
      />
      <PackageCards type="keuken" compact />
    </Section>
  );
}

function FaqTeaser() {
  const { t } = useI18n();
  const f = t.home.faq;
  return (
    <Section>
      <SectionHead eyebrow={f.eyebrow} title={f.title} aside={<TextLink to="/faq">{f.more}</TextLink>} />
      <FaqList items={t.faq.items.slice(0, 4)} />
    </Section>
  );
}

export function Home() {
  useSeo('home');
  return (
    <>
      <Hero />
      <Pillars />
      <Work />
      <Solutions />
      <SystemsTeaser />
      <Materials />
      <Process />
      <Packages />
      <FaqTeaser />
      <ClosingCta />
    </>
  );
}
