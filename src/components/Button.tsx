import React from "react";

type ButtonVariant = "primary" | "secondary" | "link";
type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  pill?: boolean;
  fullWidth?: boolean;
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: "text-sm px-4 py-2",
  md: "text-[15px] px-6 py-3",
  lg: "text-base px-7 py-4",
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-ink text-cream hover:opacity-90 active:scale-[0.98] disabled:opacity-40",
  secondary:
    "bg-transparent text-ink border border-ink/15 hover:bg-ink/5 active:scale-[0.98] disabled:opacity-40",
  link: "bg-transparent text-ink underline underline-offset-4 px-0 py-0 font-semibold",
};

export function Button({
  variant = "primary",
  size = "md",
  pill = true,
  fullWidth = false,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const shape = pill ? "rounded-full" : "rounded-xl";
  const width = fullWidth ? "w-full" : "";
  const base =
    variant === "link"
      ? ""
      : `${shape} ${sizeClasses[size]} font-semibold font-sans transition-transform`;

  return (
    <button
      className={`${base} ${variantClasses[variant]} ${width} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}
