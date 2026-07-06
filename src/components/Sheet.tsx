import React, { useEffect, useRef } from "react";
import { useT } from "@/i18n/LanguageProvider";

// React 18's DOM typings don't yet include the `inert` boolean attribute, so
// this augmentation lets us set it as a normal JSX prop below. `inert` marks
// an entire subtree as non-interactive and out of the accessibility tree in
// one shot — it removes focusability and click-through without having to
// hand-manage tabindex on every descendant.
declare module "react" {
  interface HTMLAttributes<T> {
    inert?: "" | boolean;
  }
}

export interface SheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  /**
   * "serif" (default) matches prior screen-title treatment (large Playfair
   * Display). "caps" is the design-spec sheet-title treatment: small
   * letterspaced sans uppercase, e.g. "BOOK YOUR APPOINTMENT".
   */
  titleStyle?: "serif" | "caps";
  children: React.ReactNode;
  footer?: React.ReactNode;
}

/**
 * Full-screen slide-up modal with a close X, used by the booking flow.
 * Renders fixed over the whole viewport (matches the app's mobile-first
 * single-column shell) and locks background scroll while open.
 */
export function Sheet({ open, onClose, title, titleStyle = "serif", children, footer }: SheetProps) {
  const t = useT();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  // Make everything behind the sheet inert while open: not clickable
  // (including programmatic .click()/.focus() calls, which z-index alone
  // does not stop), not Tab-reachable, and hidden from the accessibility
  // tree. Applied to every sibling of the sheet's root node rather than a
  // single "app content" wrapper, since Sheet is rendered inline alongside
  // other screen content rather than through a portal.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !el.parentElement) return;
    if (!open) return;

    const siblings = Array.from(el.parentElement.children).filter((n) => n !== el);
    siblings.forEach((n) => n.setAttribute("inert", ""));
    return () => {
      siblings.forEach((n) => n.removeAttribute("inert"));
    };
  }, [open]);

  // Conversely, make the sheet itself inert while closed: React 18's DOM
  // renderer doesn't understand `inert` as a real boolean HTML attribute (that
  // lands in React 19), so setting it via JSX prop silently no-ops. Toggle it
  // imperatively instead, the same way the sibling inert-ing above does, so
  // the ~48 buttons inside a closed sheet drop out of tab order instead of
  // just being visually hidden via translate-y/pointer-events.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    el.toggleAttribute("inert", !open);
  }, [open]);

  // Basic focus trap: on open, move focus into the sheet; on Tab/Shift+Tab
  // at the edges, wrap around instead of escaping to (inert, but
  // belt-and-suspenders) content outside. Escape closes, matching standard
  // dialog behavior.
  useEffect(() => {
    if (!open) return;
    const el = rootRef.current;
    if (!el) return;

    const getFocusable = () =>
      Array.from(
        el.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((n) => !n.hasAttribute("disabled") && n.getAttribute("aria-hidden") !== "true");

    const focusable = getFocusable();
    (focusable[0] ?? el).focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;

      const items = getFocusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  return (
    <div
      ref={rootRef}
      tabIndex={-1}
      className={`fixed inset-0 z-50 mx-auto max-w-app bg-tan flex flex-col transition-transform duration-300 ease-out outline-none ${
        open ? "translate-y-0" : "translate-y-full pointer-events-none"
      }`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
    >
      <div className="flex-shrink-0 flex items-center justify-between px-4 pt-4 pb-2">
        {title ? (
          titleStyle === "caps" ? (
            <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-ink">
              {title}
            </h2>
          ) : (
            <h2 className="font-serif text-lg font-bold text-ink">{title}</h2>
          )
        ) : (
          <span />
        )}
        <button
          onClick={onClose}
          aria-label={t.common.close}
          className="w-9 h-9 rounded-full bg-cream border border-ink/10 shadow-soft-sm flex items-center justify-center"
        >
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
            <path
              d="M3 3l9 9M12 3l-9 9"
              stroke="#0B0B0C"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-4 no-scrollbar">{children}</div>

      {footer && (
        <div className="flex-shrink-0 border-t border-ink/10 bg-tan px-5 pt-3.5 pb-6">
          {footer}
        </div>
      )}
    </div>
  );
}
