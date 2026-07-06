import React from "react";
import { Photo, Stars } from "@/components";
import type { Creator } from "@/data";
import { useLanguage } from "@/i18n/LanguageProvider";

export interface FeaturedCardProps {
  creator: Creator;
  saved: boolean;
  onToggleSave: () => void;
  onOpen: () => void;
}

/**
 * Large Airbnb-anatomy card for the Featured Creators carousel: 4:3 photo,
 * heart toggle overlay (outline -> gold fill), name/city/rating below.
 */
export function FeaturedCard({ creator, saved, onToggleSave, onOpen }: FeaturedCardProps) {
  const { t } = useLanguage();
  return (
    <div
      className="flex-shrink-0 snap-start text-left"
      style={{ width: "72%" }}
    >
      <div
        onClick={onOpen}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen();
          }
        }}
        role="link"
        tabIndex={0}
        aria-label={t.discover.viewProfile(creator.name)}
        className="block w-full text-left cursor-pointer active:scale-[0.98] transition-transform motion-reduce:transition-none"
      >
        <div className="relative w-full">
          <Photo
            src={creator.coverPhotos[0]}
            alt=""
            aspectRatio="4/3"
            rounded="rounded-2xl"
            className="shadow-soft-sm"
          />
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave();
            }}
            aria-label={saved ? t.discover.unsaveCreator : t.discover.saveCreator}
            aria-pressed={saved}
            className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center active:scale-90 transition-transform motion-reduce:transition-none"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 22 22"
              fill={saved ? "#D4B98A" : "none"}
              style={{ filter: "drop-shadow(0 1px 3px rgba(0,0,0,.35))" }}
            >
              <path
                d="M11 18.5s-6.8-4.3-6.8-9.3A3.9 3.9 0 0111 6.3a3.9 3.9 0 016.8 2.9c0 5-6.8 9.3-6.8 9.3z"
                stroke={saved ? "#D4B98A" : "#FAF6EE"}
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <div className="pt-2.5 px-0.5">
          <p className="font-semibold text-[15px] text-ink leading-tight truncate">
            {creator.name}
          </p>
          <p className="text-xs text-taupe mt-0.5">
            {creator.city}, {creator.state}
          </p>
          <Stars rating={creator.rating} className="mt-1" />
        </div>
      </div>
    </div>
  );
}
