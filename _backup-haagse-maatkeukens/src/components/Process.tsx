import { useI18n } from '../i18n';
import { Reveal } from '../fx/Reveal';

/** Compact five-step row for the home page. */
export function ProcessRow() {
  const { t } = useI18n();
  return (
    <Reveal as="ol" stagger={0.09} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-8 gap-y-10 lg:gap-x-6">
      {t.process.steps.map((step, i) => (
        <li key={step.title} className="relative border-t border-amber-200/25 pt-6">
          <span aria-hidden="true" className="absolute -top-[3px] left-0 w-[5px] h-[5px] rounded-full bg-amber-300" />
          <p aria-hidden="true" className="font-display text-5xl leading-none text-amber-200/35">
            {String(i + 1).padStart(2, '0')}
          </p>
          <h3 className="mt-6 font-display text-2xl text-white">{step.title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-white/60">{step.text}</p>
        </li>
      ))}
    </Reveal>
  );
}

/** Detailed vertical timeline for the "Werkwijze" page. */
export function ProcessTimeline() {
  const { t } = useI18n();
  return (
    <ol className="relative">
      {t.process.steps.map((step, i) => (
        <Reveal
          as="li"
          key={step.title}
          className="grid grid-cols-[3.25rem_1fr] md:grid-cols-12 gap-x-4 md:gap-x-12 border-t border-amber-200/20 py-10 md:py-14"
        >
          <p aria-hidden="true" className="md:col-span-2 font-display text-4xl md:text-7xl leading-none text-amber-200/40">
            {String(i + 1).padStart(2, '0')}
          </p>
          <div className="md:col-span-10 grid grid-cols-1 md:grid-cols-10 gap-x-12 gap-y-4">
            <div className="md:col-span-4">
              <h3 className="font-display text-3xl md:text-4xl text-white">{step.title}</h3>
              <p className="mt-3 text-amber-100/85">{step.text}</p>
            </div>
            <p className="md:col-span-6 text-base md:text-lg leading-relaxed text-white/65">{step.detail}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
