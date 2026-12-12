import React from "react";

interface SectionDividerProps {
  className?: string;
  variant?: "maroon" | "gold";
}

/**
 * Traditional editorial divider matching the printed card's rule-and-rosette motif.
 */
export function SectionDivider({
  className = "",
  variant = "maroon",
}: SectionDividerProps) {
  const lineColor = variant === "gold" ? "bg-gold/60" : "bg-maroon/45";
  const emblemColor = variant === "gold" ? "text-gold-deep" : "text-maroon";

  return (
    <div
      className={`mx-auto flex w-full max-w-xs items-center justify-center gap-3.5 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px flex-1 ${lineColor}`} />
      <svg
        viewBox="0 0 24 24"
        className={`h-4 w-4 shrink-0 ${emblemColor}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 2L14 9L21 7L15 12L21 17L14 15L12 22L10 15L3 17L9 12L3 7L10 9L12 2Z"
          fill="currentColor"
        />
      </svg>
      <span className={`h-px flex-1 ${lineColor}`} />
    </div>
  );
}
