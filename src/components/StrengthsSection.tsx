import { ArrowUp } from 'lucide-react';
import type { CareerEntry } from '../data/career';
import type { Strength } from '../data/strengths';
import { useReveal } from '../hooks/useReveal';

export type ResolvedStrength = {
  strength: Strength;
  evidenceEntries: CareerEntry[];
};

type StrengthsSectionProps = {
  items: ResolvedStrength[];
  onJumpToEntry: (entryId: string) => void;
};

type StrengthCardProps = {
  item: ResolvedStrength;
  onJumpToEntry: (entryId: string) => void;
};

function StrengthCard({ item, onJumpToEntry }: StrengthCardProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const { strength, evidenceEntries } = item;
  const title = strength.title.trim();
  const summary = strength.summary.trim();

  return (
    <article
      ref={ref}
      className={`reveal-item ${isVisible ? 'is-visible' : ''} flex flex-col rounded-xl border border-line bg-canvas p-6 md:p-7 shadow-[0_1px_3px_rgba(15,23,42,0.03)]`}
    >
      <div className="space-y-3">
        {title && (
          <h3 className="text-lg md:text-xl font-bold text-ink leading-[1.45]">
            {title}
          </h3>
        )}
        {summary && (
          <p className="text-base text-ink-muted leading-[1.85]">
            {summary}
          </p>
        )}
      </div>

      <div className="mt-auto pt-5 border-t border-line space-y-2">
        <p className="text-xs font-medium text-ink-subtle">根拠となる経歴</p>
        <ul className="list-none p-0 m-0 space-y-1">
          {evidenceEntries.map((entry) => {
            const period = entry.period.trim();
            const entryLabel = entry.title.trim() || entry.role.trim();
            return (
              <li key={entry.id}>
                <button
                  type="button"
                  onClick={() => onJumpToEntry(entry.id)}
                  className="inline-flex min-h-[40px] w-full items-center justify-between gap-2 py-1 text-left text-sm md:text-base text-accent transition-colors duration-150 hover:text-accent-hover group"
                >
                  <span className="underline underline-offset-4 decoration-accent-border group-hover:decoration-accent">
                    {period && entryLabel ? (
                      <>
                        <span className="tabular-nums">{period}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{entryLabel}</span>
                      </>
                    ) : (
                      <span className={period ? 'tabular-nums' : undefined}>
                        {entryLabel || period}
                      </span>
                    )}
                  </span>
                  <ArrowUp
                    className="h-3.5 w-3.5 shrink-0 opacity-75 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </article>
  );
}

export function StrengthsSection({
  items,
  onJumpToEntry,
}: StrengthsSectionProps) {
  const headerReveal = useReveal<HTMLDivElement>();

  if (items.length === 0) {
    return null;
  }

  const displayedItems = items.slice(0, 3);
  const gridColsClass =
    displayedItems.length === 1
      ? 'md:grid-cols-1 max-w-2xl'
      : displayedItems.length === 2
        ? 'md:grid-cols-2'
        : 'md:grid-cols-3';

  return (
    <section
      id="career-strengths"
      aria-labelledby="strengths-heading"
      className="border-t border-line bg-surface scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-5xl px-6 py-20 md:px-10 md:py-28">
        <div
          ref={headerReveal.ref}
          className={`reveal-item ${headerReveal.isVisible ? 'is-visible' : ''} mb-12 md:mb-14 max-w-2xl`}
        >
          <h2
            id="strengths-heading"
            className="text-2xl md:text-[2rem] font-bold text-ink tracking-[0.02em]"
          >
            キャリアの強み
          </h2>
          <p className="mt-4 text-base md:text-[1.0625rem] text-ink-muted leading-[1.8]">
            これまでの経歴から見える強みと、その根拠となる時期をまとめています。
          </p>
        </div>

        <div className={`grid grid-cols-1 gap-6 ${gridColsClass}`}>
          {displayedItems.map((item) => (
            <StrengthCard
              key={item.strength.id}
              item={item}
              onJumpToEntry={onJumpToEntry}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
