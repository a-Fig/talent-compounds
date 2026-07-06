import React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padded?: boolean;
  as?: "div" | "button";
}

export function Card({
  padded = true,
  className = "",
  children,
  as = "div",
  ...rest
}: CardProps) {
  const Tag = as as any;
  return (
    <Tag
      className={`bg-cream rounded-2xl shadow-soft-sm ${
        padded ? "p-4" : ""
      } ${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  );
}
