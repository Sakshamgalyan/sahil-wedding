import React from "react";

type ButtonVariant = "primary" | "outline" | "gold" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-maroon text-ivory border border-maroon hover:bg-maroon-deep active:scale-[0.98] shadow-sm",
  outline:
    "bg-ivory/90 text-maroon border border-maroon/40 hover:border-maroon hover:bg-ivory-deep active:scale-[0.98]",
  gold:
    "bg-gold text-maroon-deep border border-gold-deep/60 hover:bg-gold-bright active:scale-[0.98] shadow-sm",
  ghost:
    "bg-transparent text-maroon hover:bg-maroon/8 border border-transparent",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-xs tracking-wider",
  md: "px-5 py-2.5 text-sm tracking-wide",
  lg: "px-7 py-3.5 text-base tracking-wide",
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-serif font-medium transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
