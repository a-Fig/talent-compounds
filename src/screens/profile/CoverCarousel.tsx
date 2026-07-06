import React, { useState } from "react";
import { Photo } from "@/components";
import { useT } from "@/i18n/LanguageProvider";

export interface CoverCarouselProps {
  photos: string[];
  alt: string;
  onBack: () => void;
  onShare: () => void;
  liked: boolean;
  onToggleLike: () => void;
}

/**
 * Photo-forward header for Creator Profile: horizontal snap-scroll cover
 * strip (~4:3, full-bleed within the column) with floating circular cream
 * back / share / heart buttons overlaid top. Heart toggles gold fill.
 */
export function CoverCarousel({
  photos,
  alt,
  onBack,
  onShare,
  liked,
  onToggleLike,
}: CoverCarouselProps) {
  const t = useT();
  const [index, setIndex] = useState(0);
  const slides = photos.length > 0 ? photos : [undefined];

  function handleScroll(e: React.UIEvent<HTMLDivElement>) {
    const el = e.currentTarget;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== index) setIndex(i);
  }

  return (
    <div className="relative w-full">
      <div
        className="flex w-full overflow-x-auto no-scrollbar snap-x snap-mandatory"
        style={{ scrollSnapType: "x mandatory" }}
        onScroll={handleScroll}
      >
        {slides.map((src, i) => (
          <div
            key={i}
            className="w-full flex-shrink-0 snap-start"
            style={{ scrollSnapAlign: "start" }}
          >
            <Photo
              src={src}
              alt={`${alt} photo ${i + 1}`}
              aspectRatio="4/3"
              rounded="rounded-none"
            />
          </div>
        ))}
      </div>

      {slides.length > 1 && (
        <div className="absolute bottom-3 left-0 right-0 flex items-center justify-center gap-1.5">
          {slides.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-4 bg-cream" : "w-1.5 bg-cream/60"
              }`}
            />
          ))}
        </div>
      )}

      <button
        onClick={onBack}
        aria-label={t.profile.back}
        className="absolute top-4 left-4 w-9 h-9 rounded-full bg-cream shadow-soft-sm flex items-center justify-center active:scale-95 transition-transform"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M10 3l-5 5 5 5"
            stroke="#0B0B0C"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div className="absolute top-4 right-4 flex items-center gap-2">
        <button
          onClick={onShare}
          aria-label={t.profile.share}
          className="w-9 h-9 rounded-full bg-cream shadow-soft-sm flex items-center justify-center active:scale-95 transition-transform"
        >
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
            <path
              d="M8 2v8M8 2L5.5 4.5M8 2l2.5 2.5M4 8v4.5A1.5 1.5 0 005.5 14h5a1.5 1.5 0 001.5-1.5V8"
              stroke="#0B0B0C"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          onClick={onToggleLike}
          aria-label={liked ? t.profile.unsave : t.profile.save}
          className="w-9 h-9 rounded-full bg-cream shadow-soft-sm flex items-center justify-center active:scale-95 transition-transform"
        >
          <svg width="16" height="16" viewBox="0 0 17 17" fill="none">
            <path
              d="M8.5 14.5S3 11 3 6.9A3.8 3.8 0 018.5 5a3.8 3.8 0 015.5 1.9c0 4.1-5.5 7.6-5.5 7.6z"
              stroke={liked ? "#D4B98A" : "#0B0B0C"}
              fill={liked ? "#D4B98A" : "none"}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default CoverCarousel;
