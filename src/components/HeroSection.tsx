import { useState } from 'react';
import { ArrowDown, ExternalLink } from 'lucide-react';
import type { Profile } from '../data/profile';
import { isSafeExternalUrl } from '../utils/url';

type HeroSectionProps = {
  profile: Profile;
  resolvedLink: { label: string; url: string } | null;
  hasRoadmap: boolean;
  onJumpToRoadmap: () => void;
};

export function HeroSection({
  profile,
  resolvedLink,
  hasRoadmap,
  onJumpToRoadmap,
}: HeroSectionProps) {
  const [photoFailed, setPhotoFailed] = useState(false);

  const name = profile.name.trim();
  const title = profile.title.trim();
  const headline = profile.headline.trim();
  const lead = profile.lead.trim();
  const photoUrl = profile.photoUrl.trim();
  const hasPhoto = Boolean(photoUrl) && !photoFailed;
  const validLink =
    resolvedLink && isSafeExternalUrl(resolvedLink.url) ? resolvedLink : null;
  const hasSubContent = Boolean(title || headline || lead || hasRoadmap || validLink);

  return (
    <section
      aria-label="プロフィール"
      className={`mx-auto w-full max-w-5xl px-6 md:px-10 ${
        hasRoadmap ? 'py-16 md:py-24' : 'py-16 md:py-28 flex items-center min-h-[calc(100svh-104px)]'
      }`}
    >
      <div className="grid w-full grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:gap-16">
        <div className="order-1 md:order-2 flex justify-center md:justify-end">
          {hasPhoto ? (
            <div
              className="relative w-full max-w-[360px] md:max-w-[400px] overflow-hidden rounded-2xl border border-line bg-canvas shadow-[0_2px_10px_rgba(15,23,42,0.04)] select-none [-webkit-touch-callout:none]"
              onContextMenu={(event) => event.preventDefault()}
              onDragStart={(event) => event.preventDefault()}
            >
              <img
                src={photoUrl}
                alt={profile.photoAlt || '北澤光弘の宣材写真'}
                className="block h-auto w-full pointer-events-none select-none [-webkit-user-drag:none] [-webkit-touch-callout:none]"
                draggable={false}
                decoding="async"
                referrerPolicy="no-referrer"
                onContextMenu={(event) => event.preventDefault()}
                onDragStart={(event) => event.preventDefault()}
                onError={() => setPhotoFailed(true)}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 select-none [-webkit-touch-callout:none]"
                onContextMenu={(event) => event.preventDefault()}
                onDragStart={(event) => event.preventDefault()}
              />
            </div>
          ) : (
            <div className="flex aspect-square w-full max-w-[360px] md:max-w-[400px] items-center justify-center rounded-2xl border border-line bg-surface px-6 text-center text-base text-ink-muted">
              宣材写真を添付してください
            </div>
          )}
        </div>

        <div
          className={`order-2 md:order-1 flex flex-col items-start ${
            hasSubContent ? 'gap-5' : 'gap-0'
          }`}
        >
          {name && (
            <h1 className="text-[2.25rem] md:text-[3rem] font-bold tracking-[0.04em] text-ink leading-[1.25]">
              {name}
            </h1>
          )}

          {title && (
            <p className="text-base md:text-lg font-medium text-ink-muted">
              {title}
            </p>
          )}

          {headline && (
            <p className="text-xl md:text-2xl font-bold text-ink leading-[1.5]">
              {headline}
            </p>
          )}

          {lead && (
            <p className="max-w-[34rem] text-base md:text-[1.0625rem] text-ink-muted leading-[1.85]">
              {lead}
            </p>
          )}

          {hasRoadmap && (
            <div className="pt-2">
              <a
                href="#career-roadmap"
                onClick={(event) => {
                  event.preventDefault();
                  onJumpToRoadmap();
                }}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-accent px-7 py-3 text-base font-medium text-white transition-colors duration-150 hover:bg-accent-hover whitespace-nowrap shrink-0"
              >
                <span>経歴を見る</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          )}

          {validLink && (
            <a
              href={validLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm text-accent underline underline-offset-4 decoration-accent-border transition-colors duration-150 hover:text-accent-hover hover:decoration-accent whitespace-nowrap shrink-0"
            >
              <span>{validLink.label}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
