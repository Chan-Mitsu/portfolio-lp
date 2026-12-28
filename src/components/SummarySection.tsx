import { useReveal } from '../hooks/useReveal';
import { getYouTubeEmbedUrl } from '../utils/url';

type SummarySectionProps = {
  summary: string;
  workflowLabel: string;
  workflowNote: string;
  introVideoLabel?: string;
  introVideoUrl?: string;
};

export function SummarySection({
  summary,
  workflowLabel,
  workflowNote,
  introVideoLabel = '',
  introVideoUrl = '',
}: SummarySectionProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  const trimmedSummary = summary.trim();
  const trimmedWorkflowLabel = workflowLabel.trim();
  const trimmedWorkflowNote = workflowNote.trim();
  const trimmedVideoLabel = introVideoLabel.trim();
  const embedUrl = getYouTubeEmbedUrl(introVideoUrl);

  if (!trimmedSummary && !trimmedWorkflowNote && !embedUrl) {
    return null;
  }

  const hasContentAboveVideo = Boolean(trimmedSummary || trimmedWorkflowNote);

  return (
    <section
      id="career-summary"
      aria-labelledby="summary-heading"
      className="border-t border-line bg-surface scroll-mt-16"
    >
      <div
        ref={ref}
        className={`reveal-item ${isVisible ? 'is-visible' : ''} mx-auto w-full max-w-5xl px-6 py-16 md:px-10 md:py-24`}
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-12">
          <div>
            <h2
              id="summary-heading"
              className="text-xl md:text-2xl font-bold text-ink tracking-[0.02em]"
            >
              職務要約
            </h2>
          </div>

          <div className="max-w-[44rem]">
            {trimmedSummary && (
              <p className="text-base md:text-[1.0625rem] text-ink leading-[1.9]">
                {trimmedSummary}
              </p>
            )}

            {trimmedWorkflowNote && (
              <div
                className={
                  trimmedSummary ? 'mt-8 border-t border-line pt-6' : ''
                }
              >
                {trimmedWorkflowLabel && (
                  <p className="text-sm font-bold text-accent">
                    {trimmedWorkflowLabel}
                  </p>
                )}
                <p className="mt-1.5 text-base text-ink leading-[1.85]">
                  {trimmedWorkflowNote}
                </p>
              </div>
            )}

            {embedUrl && (
              <div
                className={
                  hasContentAboveVideo ? 'mt-8 border-t border-line pt-6' : ''
                }
              >
                {trimmedVideoLabel && (
                  <p className="text-sm font-bold text-accent">
                    {trimmedVideoLabel}
                  </p>
                )}
                <div className="mt-3 aspect-video w-full overflow-hidden rounded-xl border border-line bg-canvas shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
                  <iframe
                    src={embedUrl}
                    title={trimmedVideoLabel || 'AIアバター動画で自己紹介'}
                    className="h-full w-full border-0"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
