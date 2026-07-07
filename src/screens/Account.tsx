import React from "react";
import { useNavigate } from "react-router-dom";
import { Avatar, Card } from "@/components";
import { useT } from "@/i18n/LanguageProvider";

interface MenuRowDef {
  key: string;
  label: string;
  icon: React.ReactNode;
}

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

function MenuRow({ label, icon, onClick }: { label: string; icon: React.ReactNode; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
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
 * Client Account screen (/account) — reached from the BottomNav Profile tab.
 * Serif "Profile" title, guest identity card, a few inert menu rows, and the
 * centerpiece dark crossover CTA into OAK Studio (Airbnb "Switch to hosting"
 * pattern) — per docs/design-language.md §"Two-app split". Stays light: no
 * .theme-studio here, this is a client route.
 */
export function Account() {
  const navigate = useNavigate();
  const t = useT();

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-5 pb-6">
      <h1 className="font-serif text-2xl font-bold text-ink mb-5">{t.account.title}</h1>

      <Card className="flex items-center gap-3 mb-6">
        <Avatar alt={t.account.guestName} size="lg" />
        <div className="min-w-0">
          <p className="font-semibold text-base text-ink truncate">{t.account.guestName}</p>
          <p className="text-sm text-taupe">{t.account.guestSubtitle}</p>
        </div>
      </Card>

      <Card padded={false} className="px-4 mb-6">
        <MenuRow
          label={t.account.rows.settings}
          icon={
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.4" />
              <path
                d="M8 1.8v1.6M8 12.6v1.6M14.2 8h-1.6M3.4 8H1.8M12.1 3.9l-1.1 1.1M5 11l-1.1 1.1M12.1 12.1L11 11M5 5 3.9 3.9"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          }
        />
        <div className="border-t border-ink/10" />
        <MenuRow
          label={t.account.rows.paymentMethods}
          icon={
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <rect x="1.5" y="3.5" width="13" height="9" rx="1.4" stroke="currentColor" strokeWidth="1.4" />
              <path d="M1.5 6.5h13" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          }
        />
        <div className="border-t border-ink/10" />
        <MenuRow
          label={t.account.rows.help}
          icon={
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="6.3" stroke="currentColor" strokeWidth="1.4" />
              <path
                d="M6.2 6.2a1.8 1.8 0 013.5.5c0 1.3-1.7 1.3-1.7 2.6"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <circle cx="8" cy="11.4" r="0.15" fill="currentColor" stroke="currentColor" strokeWidth="1" />
            </svg>
          }
        />
      </Card>

      {/* Crossover CTA — dark, gold-accented, previews the Studio side. */}
      <button
        type="button"
        onClick={() => navigate("/dashboard")}
        className="theme-studio w-full text-left rounded-2xl bg-tan p-5 shadow-soft active:scale-[0.99] transition-transform motion-reduce:transition-none"
      >
        <span className="inline-block text-[10px] font-bold tracking-[0.2em] text-gold uppercase mb-2">
          {t.account.studioBadge}
        </span>
        <p className="font-serif text-xl font-bold text-ink leading-tight">{t.account.studioCardTitle}</p>
        <p className="text-sm text-taupe mt-1.5 mb-4 leading-relaxed">{t.account.studioCardBody}</p>
        <span className="inline-flex items-center justify-center w-full rounded-full bg-gold text-ink text-[15px] font-semibold py-3">
          {t.account.switchToStudio}
        </span>
      </button>
    </div>
  );
}

export default Account;
