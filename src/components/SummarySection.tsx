import { ExternalLink } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { getYouTubeEmbedUrl, isSafeExternalUrl } from '../utils/url';

type SummarySectionProps = {
  summary: string;
  workflowLabel: string;
  workflowNote: string;
  introVideoLabel?: string;
  introVideoUrl?: string;
  prototypeAppLabel?: string;
  prototypeAppDescription?: string;
  prototypeAppUrl?: string;
};

export function SummarySection({
  summary,
  workflowLabel,
  workflowNote,
  introVideoLabel = '',
  introVideoUrl = '',
  prototypeAppLabel = '',
  prototypeAppDescription = '',
  prototypeAppUrl = '',
}: SummarySectionProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  const trimmedSummary = summary.trim();
  const trimmedWorkflowLabel = workflowLabel.trim();
  const trimmedWorkflowNote = workflowNote.trim();
  const trimmedVideoLabel = introVideoLabel.trim();
  const embedUrl = getYouTubeEmbedUrl(introVideoUrl);
  const trimmedAppLabel = prototypeAppLabel.trim();
  const trimmedAppDescription = prototypeAppDescription.trim();
  const trimmedAppUrl = prototypeAppUrl.trim();
  const validAppUrl = isSafeExternalUrl(trimmedAppUrl) ? trimmedAppUrl : '';

  if (!trimmedSummary && !trimmedWorkflowNote && !embedUrl && !validAppUrl) {
    return null;
  }

  const hasContentAboveVideo = Boolean(trimmedSummary || trimmedWorkflowNote);
  const hasContentAboveApp = Boolean(hasContentAboveVideo || embedUrl);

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

            {validAppUrl && (
              <div
                id="prototype-app"
                className={`scroll-mt-24 ${
                  hasContentAboveApp ? 'mt-8 border-t border-line pt-6' : ''
                }`}
              >
                {trimmedAppLabel && (
                  <p className="text-sm font-bold text-accent">
                    {trimmedAppLabel}
                  </p>
                )}
                {trimmedAppDescription && (
                  <p className="mt-1.5 text-base text-ink leading-[1.85]">
                    {trimmedAppDescription}
                  </p>
                )}
                <div className="mt-5">
                  <a
                    href={validAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-accent px-6 py-3 text-base font-medium text-white transition-colors duration-150 hover:bg-accent-hover whitespace-nowrap shrink-0"
                  >
                    <span>試作アプリを開く</span>
                    <ExternalLink
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
