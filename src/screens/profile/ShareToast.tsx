import React from "react";

export interface ShareToastProps {
  visible: boolean;
  message: string;
}

/** Small transient confirmation toast for the share button ("Link copied"). */
export function ShareToast({ visible, message }: ShareToastProps) {
  return (
    <div
      className={`pointer-events-none fixed left-1/2 z-50 -translate-x-1/2 transition-all duration-300 ${
        visible ? "top-6 opacity-100" : "-top-4 opacity-0"
      }`}
    >
      <div className="rounded-full bg-ink text-cream text-xs font-semibold px-4 py-2 shadow-soft whitespace-nowrap">
        {message}
      </div>
    </div>
  );
}

export default ShareToast;
