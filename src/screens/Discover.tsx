import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Avatar, Chip, LangToggle, SectionHeader, Stars, VerifiedBadge, Wordmark } from "@/components";
import { creators } from "@/data";
import { useLanguage } from "@/i18n/LanguageProvider";
import { FeaturedCard } from "./discover/FeaturedCard";

// Filter keys are matched against the English tag text regardless of the
// active language (data is bilingual, matching logic isn't) — the chip
// LABEL is localized via t.discover.filters, but the match key stays a
// stable English anchor so filtering doesn't depend on which language the
// tags are currently rendered in.
const FILTER_KEYS = ["all", "threeDArt", "gel", "french", "chrome", "bridal", "pressOns"] as const;
type FilterKey = (typeof FILTER_KEYS)[number];

const FILTER_MATCH: Record<FilterKey, string | null> = {
  all: null,
  threeDArt: "3d art",
  gel: "gel",
  french: "french",
  chrome: "chrome",
  bridal: "bridal",
  pressOns: null, // special-cased below (product kind, not a tag)
};

// Filter chips are broader marketing categories than the raw creator tags in
// src/data/creators.ts (e.g. "Gel" should match "Luxury Gel" / "Gel-X",
// "Press-ons" has no tag equivalent at all — it's a product kind). Tags are
// matched on their English text since that's the stable identifier; only
// the chip's on-screen label is localized.
function matchesFilter(creator: (typeof creators)[number], filter: FilterKey): boolean {
  if (filter === "all") return true;

  if (filter === "pressOns") {
    return creator.products.some((p) => p.kind === "press-ons");
  }

  const haystack = creator.tags.map((t) => t.en.toLowerCase());
  const needle = FILTER_MATCH[filter]!;
  return haystack.some((tag) => tag.includes(needle));
}

/**
 * Discover — client home. Header wordmark + bell/menu, pill search bar,
 * scrollable filter chips (client-side tag filtering), Featured Creators
 * snap carousel, and Top Nail Creators vertical list.
 */
export function Discover() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());

  const filtered = useMemo(
    () => creators.filter((c) => matchesFilter(c, activeFilter)),
    [activeFilter]
  );
  const featured = filtered.filter((c) => c.featured);

  function toggleSaved(id: string) {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar pb-6">
      {/* Header */}
      <div className="relative flex items-center justify-center px-4 pt-5 pb-1">
        <Wordmark size="sm" />
        <div className="absolute right-4 top-4 flex items-center gap-3">
          <LangToggle />
          <button aria-label={t.discover.notifications} className="relative active:scale-90 transition-transform motion-reduce:transition-none">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path
                d="M5 8.5a6 6 0 1112 0c0 4 1.4 5.4 1.6 5.9H3.4C3.6 13.9 5 12.5 5 8.5z"
                stroke="#A89A8B"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M8.7 17.3a2.2 2.2 0 004.6 0"
                stroke="#A89A8B"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-gold" aria-hidden="true" />
          </button>
          <button aria-label={t.discover.menu} className="active:scale-90 transition-transform motion-reduce:transition-none">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path
                d="M3.5 6h15M3.5 11h15M3.5 16h15"
                stroke="#A89A8B"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Search pill */}
      <div className="px-4 pt-4">
        <button
          className="w-full flex items-center gap-3 h-14 px-5 rounded-full bg-cream shadow-soft-sm active:scale-[0.99] transition-transform motion-reduce:transition-none"
          aria-label={t.discover.searchPlaceholder}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="flex-shrink-0">
            <circle cx="8" cy="8" r="6" stroke="#0B0B0C" strokeWidth="1.6" />
            <path d="M12.5 12.5L16 16" stroke="#0B0B0C" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <span className="flex-1 text-left text-sm font-medium text-taupe truncate">
            {t.discover.searchPlaceholder}
          </span>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="flex-shrink-0">
            <path
              d="M3 5h12M5.5 9h7M8 13h2"
              stroke="#0B0B0C"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* Filter chips */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 pt-4 pb-1">
        {FILTER_KEYS.map((f) => (
          <Chip
            key={f}
            label={t.discover.filters[f]}
            selected={activeFilter === f}
            onClick={() => setActiveFilter(f)}
            className="flex-shrink-0"
          />
        ))}
      </div>

      {/* Featured Creators */}
      <div className="pt-6">
        <SectionHeader title={t.discover.featuredCreators} className="px-4 mb-3" />
        {featured.length > 0 ? (
          <div className="flex gap-4 overflow-x-auto no-scrollbar px-4 pb-2 snap-x snap-mandatory">
            {featured.map((c) => (
              <FeaturedCard
                key={c.id}
                creator={c}
                saved={savedIds.has(c.id)}
                onToggleSave={() => toggleSaved(c.id)}
                onOpen={() => navigate(`/creator/${c.id}`)}
              />
            ))}
          </div>
        ) : (
          <p className="px-4 text-sm text-taupe">{t.discover.noFeaturedMatch}</p>
        )}
      </div>

      {/* Top Nail Creators */}
      <div className="pt-8">
        <SectionHeader title={t.discover.topNailCreators} className="px-4 mb-2" />
        {filtered.length > 0 ? (
          <div className="flex flex-col px-4">
            {filtered.map((c, i) => (
              <button
                key={c.id}
                onClick={() => navigate(`/creator/${c.id}`)}
                aria-label={t.discover.viewProfile(c.name)}
                className={`flex items-center gap-3 py-3.5 text-left active:bg-ink/[0.03] transition-colors motion-reduce:transition-none ${
                  i > 0 ? "border-t border-ink/10" : ""
                }`}
              >
                <Avatar src={c.avatar} alt="" size="lg" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="font-semibold text-sm text-ink truncate">{c.name}</p>
                    {c.verified && <VerifiedBadge size={15} className="flex-shrink-0" />}
                  </div>
                  <p className="text-xs text-taupe mt-0.5">
                    {c.city}, {c.state}
                  </p>
                </div>
                <Stars rating={c.rating} className="flex-shrink-0" />
              </button>
            ))}
          </div>
        ) : (
          <p className="px-4 text-sm text-taupe">{t.discover.noCreatorsMatch}</p>
        )}
      </div>
    </div>
  );
}

export default Discover;
