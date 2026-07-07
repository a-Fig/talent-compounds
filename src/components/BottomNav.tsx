import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useT } from "@/i18n/LanguageProvider";

export type ClientTab = "discover" | "bookings" | "messages" | "saved" | "profile";
export type CreatorTab = "home" | "bookings" | "clients" | "sales" | "menu";

export interface NavItem {
  key: string;
  href: string;
  icon: (active: boolean) => React.ReactNode;
}

export interface BottomNavProps {
  variant: "client" | "creator";
  activeKey?: string;
  className?: string;
}

// currentColor lets these icons pick up text-gold/text-taupe (both
// var-backed, so they re-theme automatically under .theme-studio) via the
// wrapping <span>'s className, rather than hardcoding a hex that would be
// wrong on the dark side.
function iconStroke(_active: boolean) {
  return "currentColor";
}

const clientItems: NavItem[] = [
  {
    key: "discover",
    href: "/",
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="10" cy="10" r="7" stroke={iconStroke(active)} strokeWidth="1.6" />
        <path d="M15 15l4 4" stroke={iconStroke(active)} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: "bookings",
    href: "/bookings",
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="4" y="4" width="14" height="15" rx="2.5" stroke={iconStroke(active)} strokeWidth="1.6" />
        <path d="M7.5 3v3M14.5 3v3M4 9h14" stroke={iconStroke(active)} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: "messages",
    href: "/messages",
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path
          d="M4 5.5A1.5 1.5 0 015.5 4h11A1.5 1.5 0 0118 5.5v7A1.5 1.5 0 0116.5 14H8l-4 4V5.5z"
          stroke={iconStroke(active)}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    key: "saved",
    href: "/saved",
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path
          d="M11 18s-6.5-4.2-6.5-9A3.5 3.5 0 0111 6a3.5 3.5 0 016.5 3c0 4.8-6.5 9-6.5 9z"
          stroke={iconStroke(active)}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    key: "profile",
    href: "/account",
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="7.5" r="3.5" stroke={iconStroke(active)} strokeWidth="1.6" />
        <path
          d="M4.5 18c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"
          stroke={iconStroke(active)}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

const creatorItems: NavItem[] = [
  {
    key: "home",
    href: "/dashboard",
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path
          d="M4 10.5L11 4l7 6.5"
          stroke={iconStroke(active)}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6 9v8h10V9"
          stroke={iconStroke(active)}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    key: "bookings",
    href: "/dashboard/bookings",
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="4" y="4" width="14" height="15" rx="2.5" stroke={iconStroke(active)} strokeWidth="1.6" />
        <path d="M7.5 3v3M14.5 3v3M4 9h14" stroke={iconStroke(active)} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: "clients",
    href: "/dashboard/clients",
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="8" cy="7.5" r="3" stroke={iconStroke(active)} strokeWidth="1.6" />
        <circle cx="15" cy="9" r="2.3" stroke={iconStroke(active)} strokeWidth="1.6" />
        <path
          d="M2.8 18c0-3.2 2.4-5.3 5.2-5.3s5.2 2.1 5.2 5.3M13.3 18c0-2.3 1.6-4.2 3.9-4.2"
          stroke={iconStroke(active)}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    key: "sales",
    href: "/dashboard/sales",
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path
          d="M4 17l4.5-5 3.5 3 6-7"
          stroke={iconStroke(active)}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M14 8h4v4" stroke={iconStroke(active)} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    key: "menu",
    href: "/dashboard/menu",
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M4 6h14M4 11h14M4 16h14" stroke={iconStroke(active)} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
];

/**
 * Two variants: client tabs (Discover/Bookings/Messages/Saved/Profile) and
 * creator tabs (Home/Bookings/Clients/Sales/Menu). Profile routes to
 * /account (client-side, see Account.tsx); the Account screen's crossover
 * CTA is the only entry point into /dashboard. Active state gold. If
 * `activeKey` is omitted, it's derived from the current route.
 */
export function BottomNav({ variant, activeKey, className = "" }: BottomNavProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const t = useT();
  const items = variant === "client" ? clientItems : creatorItems;
  const labels: Record<string, string> =
    variant === "client" ? t.nav.client : t.nav.creator;

  // Creator sub-routes (/dashboard/bookings, /dashboard/clients, ...) map
  // 1:1 to bottom-nav keys; /dashboard itself (no sub-path) is "home".
  const creatorSubRoute = location.pathname.match(/^\/dashboard\/([^/]+)/)?.[1];

  const derivedKey =
    activeKey ??
    (variant === "client"
      ? location.pathname === "/"
        ? "discover"
        : location.pathname === "/account"
        ? "profile"
        : ""
      : location.pathname === "/dashboard"
      ? "home"
      : creatorSubRoute ?? "");

  return (
    <nav
      className={`flex-shrink-0 flex items-stretch justify-around px-1.5 pt-2 pb-5 border-t border-ink/10 bg-cream/95 backdrop-blur-sm ${className}`.trim()}
    >
      {items.map((item) => {
        const active = item.key === derivedKey;
        return (
          <button
            key={item.key}
            onClick={() => navigate(item.href)}
            className={`flex-1 flex flex-col items-center gap-1 px-1.5 py-1 active:opacity-70 transition-opacity motion-reduce:transition-none ${
              active ? "text-gold" : "text-taupe"
            }`}
          >
            {item.icon(active)}
            <span className="text-[10px] font-semibold tracking-wide">
              {labels[item.key]}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
