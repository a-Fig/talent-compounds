import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, SectionHeader, Stars, Wordmark } from "@/components";
import { creators } from "@/data";

/**
 * Stub screen — proves routing + data wiring. Screen agents replace the
 * body content but should keep relying on shared components/data as shown
 * here (Card, SectionHeader, Stars, creators list).
 */
export function Discover() {
  const navigate = useNavigate();

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-6">
      <div className="flex items-center justify-center py-2">
        <Wordmark size="sm" />
      </div>

      <p className="text-center text-xs text-taupe mt-2 mb-6">
        Discover — stub screen (foundation proof)
      </p>

      <SectionHeader title="Featured Creators" className="mb-3" />
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 mb-6">
        {creators
          .filter((c) => c.featured)
          .map((c) => (
            <Card
              key={c.id}
              as="button"
              onClick={() => navigate(`/creator/${c.id}`)}
              className="flex-shrink-0 w-40 text-left"
            >
              <p className="font-serif text-base font-semibold text-ink">{c.name}</p>
              <p className="text-xs text-taupe mt-1">{c.city}</p>
              <Stars rating={c.rating} reviewCount={c.reviewCount} className="mt-2" />
            </Card>
          ))}
      </div>

      <SectionHeader title="Top Nail Creators" className="mb-3" />
      <div className="flex flex-col gap-2">
        {creators.map((c) => (
          <Card
            key={c.id}
            as="button"
            onClick={() => navigate(`/creator/${c.id}`)}
            className="flex items-center gap-3 text-left"
          >
            <div>
              <p className="font-semibold text-sm text-ink">{c.name}</p>
              <p className="text-xs text-taupe">{c.city}</p>
            </div>
            <Stars rating={c.rating} reviewCount={c.reviewCount} className="ml-auto" />
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Discover;
