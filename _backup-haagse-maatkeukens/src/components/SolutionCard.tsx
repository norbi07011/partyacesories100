import { DIAGRAMS } from './mechanisms';
import type { Solution } from '../content/solutions';
import { useI18n } from '../i18n';
import { DrawOnView } from '../fx/Reveal';

/** One catalogue card: schematic diagram, name, plain explanation, hardware. */
export function SolutionCard({ solution }: { solution: Solution }) {
  const { t } = useI18n();
  const item = t.solutions.items[solution.id as keyof typeof t.solutions.items];
  const Diagram = DIAGRAMS[solution.diagram];

  return (
    <article className="hm-card group flex h-full flex-col p-5 sm:p-7" data-solution={solution.id}>
      <div className="hm-sheet p-3 sm:p-5 text-amber-300">
        <DrawOnView>
          <Diagram label={item.alt} />
        </DrawOnView>
      </div>

      <div className="mt-6 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-2xl md:text-[1.75rem] leading-tight text-white">{item.name}</h3>
        <span className="shrink-0 text-[10px] uppercase tracking-[0.2em] text-amber-200/70">
          {t.solutions.zones[solution.zone]}
        </span>
      </div>

      <p className="mt-4 text-[15px] leading-relaxed text-white/65">{item.text}</p>

      {solution.hardware.length > 0 && (
        <div className="mt-auto pt-6">
          <p className="hm-eyebrow mb-3">{t.solutions.hardware}</p>
          <ul className="flex flex-wrap gap-x-2 gap-y-2">
            {solution.hardware.map((h) => (
              <li
                key={`${h.maker}-${h.model}`}
                className="border border-amber-200/20 px-2.5 py-1 text-xs text-white/70"
              >
                <span className="text-amber-200/90">{h.maker}</span> {h.model}
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
