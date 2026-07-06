import React from "react";
import { Photo } from "./Photo";

export interface AvatarProps {
  src?: string;
  alt: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeMap: Record<NonNullable<AvatarProps["size"]>, string> = {
  sm: "w-9 h-9",
  md: "w-12 h-12",
  lg: "w-16 h-16",
  xl: "w-24 h-24",
};

export function Avatar({ src, alt, size = "md", className = "" }: AvatarProps) {
  return (
    <div className={`${sizeMap[size]} rounded-full overflow-hidden flex-shrink-0 ${className}`.trim()}>
      <Photo src={src} alt={alt} aspectRatio="1/1" rounded="rounded-full" />
    </div>
  );
}
