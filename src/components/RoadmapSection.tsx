import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import type { CareerChapter, CareerEntry } from '../data/career';
import { useReveal } from '../hooks/useReveal';
import { isSafeExternalUrl } from '../utils/url';

export type GroupedChapter = {
  chapter: CareerChapter;
  entries: CareerEntry[];
};

type RoadmapSectionProps = {
  groups: GroupedChapter[];
  expandedIds: Set<string>;
  highlightedEntryId: string | null;
  onToggleEntry: (id: string) => void;
};

type TimelineItemProps = {
  entry: CareerEntry;
  isExpanded: boolean;
  isHighlighted: boolean;
  isLast: boolean;
  onToggle: (id: string) => void;
};

function TimelineItem({
  entry,
  isExpanded,
  isHighlighted,
  isLast,
  onToggle,
}: TimelineItemProps) {
  const { ref, isVisible } = useReveal<HTMLLIElement>();
  const period = entry.period.trim();
  const role = entry.role.trim();
  const title = entry.title.trim();
  const summary = entry.summary.trim();
  const detail = entry.detail.trim();
  const learning = entry.learning.trim();
  const validLinks = (entry.links ?? []).filter((link) => {
    const label = link.label?.trim() ?? '';
    return Boolean(label) && isSafeExternalUrl(link.url);
  });
  const hasExpandable = Boolean(detail || learning || validLinks.length > 0);
  const panelId = `entry-detail-${entry.id}`;

  return (
    <li
      ref={ref}
      id={`entry-${entry.id}`}
      className={`reveal-item scroll-mt-24 ${isVisible ? 'is-visible' : ''} relative grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-4 md:grid-cols-[12.5rem_1.5rem_minmax(0,1fr)] md:gap-x-6`}
    >
      {/* Desktop Period Column */}
      <div className="hidden md:block pt-5 text-right">
        {period && (
          <span className="text-sm font-medium text-ink-subtle tabular-nums whitespace-nowrap">
            {period}
          </span>
        )}
      </div>

      {/* Vertical Line & Node Circle */}
      <div className="relative flex flex-col items-center">
        <span
          aria-hidden="true"
          className={`mt-6 h-3 w-3 shrink-0 rounded-full border-2 transition-colors duration-200 ${
            isHighlighted || isExpanded
              ? 'border-accent bg-accent'
              : 'border-accent bg-canvas'
          }`}
        />
        {!isLast && (
          <span
            aria-hidden="true"
            className="w-px flex-1 bg-line mt-1"
          />
        )}
      </div>

      {/* Entry Content Card */}
      <div className={isLast ? 'pb-0' : 'pb-7 md:pb-8'}>
        {/* Mobile Period */}
        {period && (
          <div className="mb-1.5 pt-4 md:hidden">
            <span className="text-sm font-medium text-ink-subtle tabular-nums">
              {period}
            </span>
          </div>
        )}

        <article
          className={`rounded-xl border transition-colors duration-200 ${
            isHighlighted
              ? 'border-accent bg-accent-soft shadow-[0_2px_10px_rgba(31,78,140,0.08)]'
              : 'border-line bg-canvas shadow-[0_1px_3px_rgba(15,23,42,0.03)]'
          }`}
        >
          {hasExpandable ? (
            <button
              id={`entry-trigger-${entry.id}`}
              type="button"
              aria-expanded={isExpanded}
              aria-controls={panelId}
              onClick={() => onToggle(entry.id)}
              className="flex w-full items-start justify-between gap-4 rounded-xl p-5 md:p-6 text-left transition-colors duration-150 hover:bg-surface/60"
            >
              <div className="min-w-0 flex-1 space-y-2">
                {isHighlighted && (
                  <p className="text-xs font-medium text-accent">
                    強みの根拠として表示中
                  </p>
                )}
                {role && (
                  <p className="text-sm font-medium text-ink-muted">{role}</p>
                )}
                {title && (
                  <h4 className="text-lg font-bold text-ink leading-[1.45]">
                    {title}
                  </h4>
                )}
                {summary && (
                  <p
                    className={`text-base text-ink-muted leading-[1.8] ${
                      isExpanded ? '' : 'line-clamp-2'
                    }`}
                  >
                    {summary}
                  </p>
                )}
              </div>
              <span className="mt-1 inline-flex shrink-0 items-center gap-1 text-sm font-medium text-accent">
                <span className="hidden sm:inline">
                  {isExpanded ? '閉じる' : '詳細'}
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isExpanded ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </span>
            </button>
          ) : (
            <div
              id={`entry-trigger-${entry.id}`}
              tabIndex={-1}
              className="p-5 md:p-6 space-y-2 outline-none"
            >
              {isHighlighted && (
                <p className="text-xs font-medium text-accent">
                  強みの根拠として表示中
                </p>
              )}
              {role && (
                <p className="text-sm font-medium text-ink-muted">{role}</p>
              )}
              {title && (
                <h4 className="text-lg font-bold text-ink leading-[1.45]">
                  {title}
                </h4>
              )}
              {summary && (
                <p className="text-base text-ink-muted leading-[1.8] line-clamp-2">
                  {summary}
                </p>
              )}
            </div>
          )}

          {hasExpandable && isExpanded && (
            <div
              id={panelId}
              className="border-t border-line px-5 pb-6 pt-5 md:px-6 space-y-5"
            >
              {detail && (
                <p className="text-base text-ink leading-[1.85] whitespace-pre-line">
                  {detail}
                </p>
              )}

              {learning && (
                <div className="space-y-1.5 pt-1">
                  <p className="text-sm font-bold text-ink">
                    この時期に身につけたこと
                  </p>
                  <p className="text-base text-ink-muted leading-[1.85] whitespace-pre-line">
                    {learning}
                  </p>
                </div>
              )}

              {validLinks.length > 0 && (
                <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
                  {validLinks.map((link) => (
                    <a
                      key={link.url}
                      href={link.url.trim()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm text-accent underline underline-offset-4 decoration-accent-border transition-colors duration-150 hover:text-accent-hover hover:decoration-accent"
                    >
                      <span>{link.label.trim()}</span>
                      <ExternalLink
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </article>
      </div>
    </li>
  );
}

export function RoadmapSection({
  groups,
  expandedIds,
  highlightedEntryId,
  onToggleEntry,
}: RoadmapSectionProps) {
  const [activeChapterId, setActiveChapterId] = useState<string>(
    groups[0]?.chapter.id ?? '',
  );
  const chapterRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const headerReveal = useReveal<HTMLDivElement>();

  useEffect(() => {
    if (groups.length === 0) {
      return;
    }
    setActiveChapterId((prev) =>
      groups.some((group) => group.chapter.id === prev)
        ? prev
        : groups[0].chapter.id,
    );

    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (observed) => {
        const visible = observed
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          );
        if (visible.length > 0) {
          const id = visible[0].target.getAttribute('data-chapter-id');
          if (id) {
            setActiveChapterId(id);
          }
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: 0,
      },
    );

    for (const group of groups) {
      const el = chapterRefs.current[group.chapter.id];
      if (el) {
        observer.observe(el);
      }
    }

    return () => observer.disconnect();
  }, [groups]);

  if (groups.length === 0) {
    return null;
  }

  return (
    <section
      id="career-roadmap"
      aria-labelledby="roadmap-heading"
      className="border-t border-line bg-canvas scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-5xl px-6 py-20 md:px-10 md:py-28">
        <div
          ref={headerReveal.ref}
          className={`reveal-item ${headerReveal.isVisible ? 'is-visible' : ''} mb-14 md:mb-16 max-w-2xl`}
        >
          <h2
            id="roadmap-heading"
            className="text-2xl md:text-[2rem] font-bold text-ink tracking-[0.02em]"
          >
            キャリアのロードマップ
          </h2>
          <p className="mt-4 text-base md:text-[1.0625rem] text-ink-muted leading-[1.8]">
            これまでの歩みと、各時期に培った経験を時系列でまとめています。
          </p>
        </div>

        <div className="space-y-16 md:space-y-20">
          {groups.map(({ chapter, entries }) => {
            const isActive = activeChapterId === chapter.id;
            const chapterTitle = chapter.title.trim();
            const chapterSummary = chapter.summary.trim();

            return (
              <div
                key={chapter.id}
                data-chapter-id={chapter.id}
                ref={(el) => {
                  chapterRefs.current[chapter.id] = el;
                }}
              >
                <div className="mb-8 pb-4 border-b border-line md:pl-[calc(12.5rem+4.5rem)]">
                  {chapterTitle && (
                    <h3
                      className={`text-xl md:text-2xl font-bold transition-colors duration-200 ${
                        isActive ? 'text-accent' : 'text-ink'
                      }`}
                    >
                      {chapterTitle}
                    </h3>
                  )}
                  {chapterSummary && (
                    <p className="mt-2.5 text-base text-ink-muted leading-[1.8]">
                      {chapterSummary}
                    </p>
                  )}
                </div>

                <ol className="list-none p-0 m-0">
                  {entries.map((entry, index) => (
                    <TimelineItem
                      key={entry.id}
                      entry={entry}
                      isExpanded={expandedIds.has(entry.id)}
                      isHighlighted={highlightedEntryId === entry.id}
                      isLast={index === entries.length - 1}
                      onToggle={onToggleEntry}
                    />
                  ))}
                </ol>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
