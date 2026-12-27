import { ExternalLink } from 'lucide-react';
import { isSafeExternalUrl } from '../utils/url';

type FooterProps = {
  name: string;
  copyright: string;
  resolvedLink: { label: string; url: string } | null;
};

export function Footer({ name, copyright, resolvedLink }: FooterProps) {
  const displayName = name.trim();
  const displayCopyright = copyright.trim();
  const validLink =
    resolvedLink && isSafeExternalUrl(resolvedLink.url) ? resolvedLink : null;

  return (
    <footer className="border-t border-line bg-canvas">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-6 py-8 md:flex-row md:items-center md:justify-between md:px-10">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
          {displayName && (
            <span className="text-sm font-medium text-ink">{displayName}</span>
          )}
          {displayCopyright && (
            <span className="text-sm text-ink-subtle">{displayCopyright}</span>
          )}
        </div>

        {validLink && (
          <a
            href={validLink.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm text-accent underline underline-offset-4 decoration-accent-border transition-colors duration-150 hover:text-accent-hover hover:decoration-accent whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>{validLink.label}</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        )}
      </div>
    </footer>
  );
}
