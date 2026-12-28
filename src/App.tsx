import { useCallback, useMemo, useState } from 'react';
import { CapabilityScopeSection } from './components/CapabilityScopeSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import {
  RoadmapSection,
  type GroupedChapter,
} from './components/RoadmapSection';
import { SkillsSection } from './components/SkillsSection';
import {
  StrengthsSection,
  type ResolvedStrength,
} from './components/StrengthsSection';
import { SummarySection } from './components/SummarySection';
import { chapters, entries, type CareerEntry } from './data/career';
import { profile, resolveProfileLink } from './data/profile';
import {
  canDoItems,
  cannotDoItems,
  certifications,
  skillAreas,
  technicalSkills,
} from './data/skills';
import { strengths } from './data/strengths';

function hasEntryContent(entry: CareerEntry): boolean {
  return Boolean(
    entry.title.trim() ||
      entry.summary.trim() ||
      entry.role.trim() ||
      entry.period.trim() ||
      entry.detail.trim() ||
      entry.learning.trim(),
  );
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function App() {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set());
  const [highlightedEntryId, setHighlightedEntryId] = useState<string | null>(
    null,
  );

  const resolvedLink = useMemo(() => resolveProfileLink(profile.link), []);

  const groupedChapters = useMemo<GroupedChapter[]>(() => {
    const validEntriesByChapter = new Map<string, CareerEntry[]>();

    for (const entry of entries) {
      if (!entry.id.trim() || !entry.chapterId.trim() || !hasEntryContent(entry)) {
        continue;
      }
      const list = validEntriesByChapter.get(entry.chapterId) ?? [];
      list.push(entry);
      validEntriesByChapter.set(entry.chapterId, list);
    }

    return chapters
      .filter((chapter) => chapter.id.trim() && validEntriesByChapter.has(chapter.id))
      .map((chapter) => ({
        chapter,
        entries: validEntriesByChapter.get(chapter.id) ?? [],
      }));
  }, []);

  const visibleEntryMap = useMemo(() => {
    const map = new Map<string, CareerEntry>();
    for (const group of groupedChapters) {
      for (const entry of group.entries) {
        map.set(entry.id, entry);
      }
    }
    return map;
  }, [groupedChapters]);

  const resolvedStrengths = useMemo<ResolvedStrength[]>(() => {
    const result: ResolvedStrength[] = [];

    for (const strength of strengths) {
      if (!strength.id.trim() || (!strength.title.trim() && !strength.summary.trim())) {
        continue;
      }
      const uniqueIds = Array.from(new Set(strength.evidenceIds));
      const evidenceEntries = uniqueIds
        .map((id) => visibleEntryMap.get(id))
        .filter((entry): entry is CareerEntry => Boolean(entry));

      if (evidenceEntries.length > 0) {
        result.push({ strength, evidenceEntries });
      }
      if (result.length >= 3) {
        break;
      }
    }

    return result;
  }, [visibleEntryMap]);

  const hasPrototypeApp = Boolean(profile.prototypeAppUrl.trim());
  const hasSummary = Boolean(
    profile.summary.trim() ||
      profile.workflowNote.trim() ||
      profile.introVideoUrl.trim() ||
      hasPrototypeApp,
  );
  const hasRoadmap = groupedChapters.length > 0;
  const hasStrengths = resolvedStrengths.length > 0;
  const hasSkills =
    skillAreas.length > 0 ||
    technicalSkills.length > 0 ||
    certifications.length > 0;
  const hasCapabilityScope =
    canDoItems.length > 0 || cannotDoItems.length > 0;
  const showHeader =
    hasSummary || hasRoadmap || hasStrengths || hasSkills || hasCapabilityScope;

  const handleToggleEntry = useCallback(
    (id: string) => {
      const isClosing = expandedIds.has(id);
      setExpandedIds((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          next.add(id);
        }
        return next;
      });
      if (isClosing) {
        setHighlightedEntryId((current) => (current === id ? null : current));
      }
    },
    [expandedIds],
  );

  const handleJumpToRoadmap = useCallback(() => {
    const target = document.getElementById('career-roadmap');
    if (!target) {
      return;
    }
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
  }, []);

  const handleJumpToEntry = useCallback((entryId: string) => {
    setExpandedIds((prev) => {
      if (prev.has(entryId)) {
        return prev;
      }
      const next = new Set(prev);
      next.add(entryId);
      return next;
    });
    setHighlightedEntryId(entryId);

    requestAnimationFrame(() => {
      const target = document.getElementById(`entry-${entryId}`);
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'center',
        });
      }
      const trigger = document.getElementById(`entry-trigger-${entryId}`);
      if (trigger instanceof HTMLElement) {
        trigger.focus({ preventScroll: true });
      }
    });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        本文へ移動
      </a>

      {showHeader && (
        <header className="sticky top-0 z-30 border-b border-line bg-canvas">
          <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-8 px-6 md:px-10">
            <a
              href="#top"
              className="text-base font-bold tracking-[0.02em] text-ink whitespace-nowrap shrink-0"
            >
              {profile.name}
            </a>

            <nav
              aria-label="ページ内移動"
              className="hidden lg:flex items-center gap-5"
            >
              {hasSummary && (
                <a
                  href="#career-summary"
                  className="text-sm font-medium text-ink-muted transition-colors duration-150 hover:text-accent whitespace-nowrap shrink-0"
                >
                  職務要約
                </a>
              )}
              {hasPrototypeApp && (
                <a
                  href="#prototype-app"
                  className="text-sm font-medium text-ink-muted transition-colors duration-150 hover:text-accent whitespace-nowrap shrink-0"
                >
                  AI導入チェック ＋ 90日試行プラン
                </a>
              )}
              {hasRoadmap && (
                <a
                  href="#career-roadmap"
                  className="text-sm font-medium text-ink-muted transition-colors duration-150 hover:text-accent whitespace-nowrap shrink-0"
                >
                  ロードマップ
                </a>
              )}
              {hasStrengths && (
                <a
                  href="#career-strengths"
                  className="text-sm font-medium text-ink-muted transition-colors duration-150 hover:text-accent whitespace-nowrap shrink-0"
                >
                  強み
                </a>
              )}
              {hasSkills && (
                <a
                  href="#skills"
                  className="text-sm font-medium text-ink-muted transition-colors duration-150 hover:text-accent whitespace-nowrap shrink-0"
                >
                  スキル・資格
                </a>
              )}
              {hasCapabilityScope && (
                <a
                  href="#capability-scope"
                  className="text-sm font-medium text-ink-muted transition-colors duration-150 hover:text-accent whitespace-nowrap shrink-0"
                >
                  できること・できないこと
                </a>
              )}
            </nav>
          </div>
        </header>
      )}

      <main id="main-content" className="flex-1">
        <div id="top">
          <HeroSection
            profile={profile}
            resolvedLink={resolvedLink}
            hasRoadmap={hasRoadmap}
            onJumpToRoadmap={handleJumpToRoadmap}
          />
        </div>

        <SummarySection
          summary={profile.summary}
          workflowLabel={profile.workflowLabel}
          workflowNote={profile.workflowNote}
          introVideoLabel={profile.introVideoLabel}
          introVideoUrl={profile.introVideoUrl}
          prototypeAppLabel={profile.prototypeAppLabel}
          prototypeAppDescription={profile.prototypeAppDescription}
          prototypeAppUrl={profile.prototypeAppUrl}
        />

        <RoadmapSection
          groups={groupedChapters}
          expandedIds={expandedIds}
          highlightedEntryId={highlightedEntryId}
          onToggleEntry={handleToggleEntry}
        />

        <StrengthsSection
          items={resolvedStrengths}
          onJumpToEntry={handleJumpToEntry}
        />

        <SkillsSection
          skillAreas={skillAreas}
          technicalSkills={technicalSkills}
          certifications={certifications}
        />

        <CapabilityScopeSection
          canDo={canDoItems}
          cannotDo={cannotDoItems}
        />
      </main>

      <Footer
        name={profile.name}
        copyright={profile.copyright}
        resolvedLink={resolvedLink}
      />
    </div>
  );
}
