import React from "react";
import { useNavigate } from "react-router-dom";
import { Avatar, LangToggle } from "@/components";
import { useT } from "@/i18n/LanguageProvider";

export interface StudioHeaderProps {
  name: string;
  avatar?: string;
  className?: string;
}

/**
 * Shared Studio screen header: "Welcome back," + small gold letterspaced
 * "STUDIO" badge (so every studio screen self-identifies, per
 * docs/design-language.md §"Studio identity") + serif creator name, with
 * LangToggle, a compact circular exit-to-client icon button, and the avatar
 * on the right. Used by Dashboard and the studio Menu screen.
 */
export function StudioHeader({ name, avatar, className = "" }: StudioHeaderProps) {
  const navigate = useNavigate();
  const t = useT();

  return (
    <div className={`flex items-start justify-between ${className}`.trim()}>
      <div>
        <div className="flex items-center gap-2">
          <p className="text-sm text-taupe">{t.dashboard.welcomeBack}</p>
          <span className="text-[9px] font-bold tracking-[0.2em] text-gold uppercase border border-gold/40 rounded-full px-1.5 py-0.5">
            {t.dashboard.studioBadge}
          </span>
        </div>
        <h1 className="font-serif text-2xl font-bold text-ink leading-tight mt-0.5">{name}</h1>
      </div>
      <div className="flex items-center gap-2.5">
        <LangToggle />
        <button
          type="button"
          onClick={() => navigate("/")}
          aria-label={t.dashboard.exitStudio}
          className="w-9 h-9 rounded-full bg-cream border border-ink/10 shadow-soft-sm flex items-center justify-center active:scale-95 transition-transform motion-reduce:transition-none"
        >
          {/* storefront/exit glyph: door + arrow out */}
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M6 2H3.5a1 1 0 00-1 1v10a1 1 0 001 1H6"
              stroke="currentColor"
              className="text-taupe"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M9.5 5.5L13 8l-3.5 2.5M13 8H6"
              stroke="currentColor"
              className="text-taupe"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <Avatar src={avatar} alt="" size="md" />
      </div>
    </div>
  );
}

export default StudioHeader;
