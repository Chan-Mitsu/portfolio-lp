import { useReveal } from '../hooks/useReveal';

type CapabilityScopeSectionProps = {
  canDo: string[];
  cannotDo: string[];
};

export function CapabilityScopeSection({
  canDo,
  cannotDo,
}: CapabilityScopeSectionProps) {
  const headerReveal = useReveal<HTMLDivElement>();
  const gridReveal = useReveal<HTMLDivElement>();

  if (canDo.length === 0 && cannotDo.length === 0) {
    return null;
  }

  return (
    <section
      id="capability-scope"
      aria-labelledby="capability-scope-heading"
      className="border-t border-line bg-surface scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-5xl px-6 py-20 md:px-10 md:py-24">
        <div
          ref={headerReveal.ref}
          className={`reveal-item ${headerReveal.isVisible ? 'is-visible' : ''} mb-10 md:mb-12`}
        >
          <h2
            id="capability-scope-heading"
            className="text-2xl md:text-[2rem] font-bold text-ink tracking-[0.02em]"
          >
            できること・できないこと
          </h2>
        </div>

        <div
          ref={gridReveal.ref}
          className={`reveal-item ${gridReveal.isVisible ? 'is-visible' : ''} grid grid-cols-1 gap-6 md:grid-cols-2`}
        >
          {canDo.length > 0 && (
            <div className="rounded-xl border border-line bg-canvas p-6 md:p-7 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
              <h3 className="border-b border-line pb-4 text-lg font-bold text-ink">
                できること
              </h3>
              <ul className="m-0 list-none divide-y divide-line p-0">
                {canDo.map((item) => (
                  <li
                    key={item}
                    className="py-3.5 text-base text-ink leading-[1.7]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {cannotDo.length > 0 && (
            <div className="rounded-xl border border-line bg-canvas p-6 md:p-7 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
              <h3 className="border-b border-line pb-4 text-lg font-bold text-ink">
                できないこと
              </h3>
              <ul className="m-0 list-none divide-y divide-line p-0">
                {cannotDo.map((item) => (
                  <li
                    key={item}
                    className="py-3.5 text-base text-ink leading-[1.7]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
