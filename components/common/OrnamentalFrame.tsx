import React from "react";
import { CornerOrnament } from "@/components/common/Motifs";

interface OrnamentalFrameProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  showCorners?: boolean;
}

/**
 * Mirrors the physical wedding invitation's signature double-border frame:
 * outer rounded deep-maroon border + inner rounded antique-gold border
 * over warm handmade ivory paper.
 */
export function OrnamentalFrame({
  children,
  className = "",
  innerClassName = "",
  showCorners = true,
}: OrnamentalFrameProps) {
  return (
    <div
      className={`relative rounded-[26px] border-2 border-maroon bg-ivory p-2.5 sm:p-3.5 royal-card-shadow ${className}`}
    >
      <div
        className={`relative rounded-[18px] border border-gold/85 bg-ivory/90 px-5 py-8 sm:px-10 sm:py-12 ${innerClassName}`}
      >
        {showCorners && (
          <>
            <CornerOrnament className="pointer-events-none absolute top-2.5 left-2.5 h-8 w-8 opacity-75 sm:h-10 sm:w-10" />
            <CornerOrnament className="pointer-events-none absolute top-2.5 right-2.5 h-8 w-8 rotate-90 opacity-75 sm:h-10 sm:w-10" />
            <CornerOrnament className="pointer-events-none absolute bottom-2.5 left-2.5 h-8 w-8 -rotate-90 opacity-75 sm:h-10 sm:w-10" />
            <CornerOrnament className="pointer-events-none absolute right-2.5 bottom-2.5 h-8 w-8 rotate-180 opacity-75 sm:h-10 sm:w-10" />
          </>
        )}
        {children}
      </div>
    </div>
  );
}
