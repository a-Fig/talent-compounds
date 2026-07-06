import React, { useState } from "react";

export interface PhotoProps {
  src?: string;
  alt: string;
  aspectRatio?: string; // e.g. "1/1", "4/3", "16/11"
  rounded?: string; // tailwind radius class, defaults to rounded-2xl
  className?: string;
}

/**
 * Wraps an <img> pointed at /photos/... (public/photos, delivered by another
 * agent). On missing src or load error, falls back to a champagne gradient
 * with a serif "OAK" monogram so the layout never looks broken pre-photos.
 */
export function Photo({
  src,
  alt,
  aspectRatio = "1/1",
  rounded = "rounded-2xl",
  className = "",
}: PhotoProps) {
  const [errored, setErrored] = useState(false);
  const showFallback = !src || errored;

  // Width defaults to full-bleed (the common case: cover photos, portfolio
  // grid tiles, carousel slides). Callers that need a fixed size (avatars,
  // thumbnails) pass an explicit w-* in className, which must win over this
  // default — so it's applied first and any caller width class is appended
  // after, ensuring Tailwind's generated stylesheet order doesn't let the
  // default clobber an explicit size.
  const hasExplicitWidth = /(^|\s)w-(?!full\b)\S/.test(className);

  return (
    <div
      className={`relative overflow-hidden ${
        hasExplicitWidth ? "" : "w-full"
      } ${rounded} ${className}`.trim()}
      style={{ aspectRatio }}
    >
      {showFallback ? (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background:
              "linear-gradient(135deg, #f0e4d3 0%, #d8bf9e 100%)",
          }}
          role="img"
          aria-label={alt}
        >
          <span
            className="font-serif text-ink/25 tracking-wide whitespace-nowrap"
            style={{ fontSize: "clamp(14px, 5vmin, 40px)" }}
          >
            OAK
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
          onError={() => setErrored(true)}
        />
      )}
    </div>
  );
}
