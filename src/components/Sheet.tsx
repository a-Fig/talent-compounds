import React, { useEffect } from "react";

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
  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  return (
    <div
      className={`fixed inset-0 z-50 mx-auto max-w-app bg-tan flex flex-col transition-transform duration-300 ease-out ${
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
          aria-label="Close"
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
