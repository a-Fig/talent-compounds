import React from "react";
import { useNavigate } from "react-router-dom";
import { Avatar, Card } from "@/components";
import { getCreatorById } from "@/data";
import { lunaDashboard } from "@/data/dashboard";
import { useT } from "@/i18n/LanguageProvider";
import { StudioHeader } from "./StudioHeader";

function ChevronIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0" aria-hidden="true">
      <path
        d="M6 3l5 5-5 5"
        stroke="currentColor"
        className="text-taupe"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MenuRow({ label, icon }: { label: string; icon: React.ReactNode }) {
  return (
    <button
      type="button"
      className="w-full flex items-center gap-3 py-3.5 text-left active:opacity-60 transition-opacity motion-reduce:transition-none"
    >
      <span className="w-8 h-8 rounded-full bg-tan flex items-center justify-center flex-shrink-0 text-taupe">
        {icon}
      </span>
      <span className="flex-1 text-sm font-semibold text-ink">{label}</span>
      <ChevronIcon />
    </button>
  );
}

/**
 * Studio Menu screen (/dashboard/menu, bottom-nav "Menu" destination) — a
 * real dark studio screen: small profile header, menu rows, ending in a
 * light-styled crossover card back to the client view. Per
 * docs/design-language.md §"Two-app split": crossing over is always
 * explicit, this is the mirrored counterpart to Account's Studio CTA.
 */
export function StudioMenu() {
  const navigate = useNavigate();
  const t = useT();
  const creator = getCreatorById(lunaDashboard.creatorId);

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-5 pb-6">
      <StudioHeader name={creator?.name ?? "Creator"} avatar={creator?.avatar} className="mb-5" />

      <h2 className="font-serif text-xl font-bold text-ink mb-3">{t.studioMenu.title}</h2>

      <Card className="flex items-center gap-3 mb-6">
        <Avatar src={creator?.avatar} alt="" size="lg" />
        <div className="min-w-0">
          <p className="font-semibold text-base text-ink truncate">{creator?.name ?? "Creator"}</p>
          <p className="text-sm text-taupe">{t.studioMenu.profileSubtitle}</p>
        </div>
      </Card>

      <Card padded={false} className="px-4 mb-6">
        <MenuRow
          label={t.studioMenu.rows.editProfile}
          icon={
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M11.3 2.3a1.4 1.4 0 012 2L4.8 12.8l-2.6.6.6-2.6L11.3 2.3z"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
            </svg>
          }
        />
        <div className="border-t border-ink/10" />
        <MenuRow
          label={t.studioMenu.rows.services}
          icon={
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <rect x="2" y="3" width="12" height="10" rx="1.4" stroke="currentColor" strokeWidth="1.3" />
              <path d="M2 6.5h12" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          }
        />
        <div className="border-t border-ink/10" />
        <MenuRow
          label={t.studioMenu.rows.availability}
          icon={
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="8" cy="8.5" r="6" stroke="currentColor" strokeWidth="1.3" />
              <path d="M8 5v3.5l2.4 1.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          }
        />
        <div className="border-t border-ink/10" />
        <MenuRow
          label={t.studioMenu.rows.payoutSettings}
          icon={
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <rect x="1.5" y="3.5" width="13" height="9" rx="1.4" stroke="currentColor" strokeWidth="1.3" />
              <path d="M1.5 6.5h13" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          }
        />
        <div className="border-t border-ink/10" />
        <MenuRow
          label={t.studioMenu.rows.notifications}
          icon={
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M4 6.5a4 4 0 018 0c0 2.7 1 3.6 1.1 3.9H2.9C3 10.1 4 9.2 4 6.5z"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
              <path d="M6.4 12.5a1.6 1.6 0 003.2 0" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          }
        />
        <div className="border-t border-ink/10" />
        <MenuRow
          label={t.studioMenu.rows.helpCenter}
          icon={
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="6.3" stroke="currentColor" strokeWidth="1.3" />
              <path
                d="M6.2 6.2a1.8 1.8 0 013.5.5c0 1.3-1.7 1.3-1.7 2.6"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </svg>
          }
        />
      </Card>

      {/* Mirrored crossover CTA — light-styled card on a dark screen, the
          inverse of Account's dark-on-light Studio CTA. */}
      <button
        type="button"
        onClick={() => navigate("/")}
        className="w-full text-left rounded-2xl bg-cream p-5 shadow-soft active:scale-[0.99] transition-transform motion-reduce:transition-none"
      >
        <p className="font-serif text-xl font-bold text-ink leading-tight">{t.studioMenu.crossoverTitle}</p>
        <p className="text-sm text-taupe mt-1.5 mb-4 leading-relaxed">{t.studioMenu.crossoverBody}</p>
        <span className="inline-flex items-center justify-center w-full rounded-full bg-ink text-cream text-[15px] font-semibold py-3">
          {t.studioMenu.switchToClient}
        </span>
      </button>
    </div>
  );
}

export default StudioMenu;
