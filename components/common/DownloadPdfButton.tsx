"use client";

import React, { useState } from "react";
import { FileDown, Check, Loader2 } from "lucide-react";
import { downloadWeddingInvitationPdf } from "@/lib/pdf";

interface DownloadPdfButtonProps {
  label?: string;
  variant?: "primary" | "outline" | "gold";
  className?: string;
}

const variantClasses: Record<NonNullable<DownloadPdfButtonProps["variant"]>, string> = {
  primary:
    "bg-maroon text-ivory border border-maroon hover:bg-maroon-deep shadow-sm",
  outline:
    "bg-ivory text-maroon border border-maroon/40 hover:border-maroon hover:bg-ivory-deep",
  gold:
    "bg-gold text-maroon-deep border border-gold-deep/60 hover:bg-gold-bright shadow-sm",
};

export function DownloadPdfButton({
  label = "Download Invitation PDF",
  variant = "outline",
  className = "",
}: DownloadPdfButtonProps) {
  const [status, setStatus] = useState<"idle" | "generating" | "done">("idle");

  const handleDownload = async () => {
    if (status === "generating") return;
    setStatus("generating");
    try {
      await downloadWeddingInvitationPdf();
      setStatus("done");
      window.setTimeout(() => setStatus("idle"), 2600);
    } catch {
      setStatus("idle");
    }
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={status === "generating"}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 font-serif text-xs font-medium tracking-wide transition-all duration-300 active:scale-[0.98] disabled:opacity-70 sm:text-sm ${variantClasses[variant]} ${className}`}
    >
      {status === "generating" ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          <span>Preparing PDF...</span>
        </>
      ) : status === "done" ? (
        <>
          <Check className="h-4 w-4" aria-hidden="true" />
          <span>PDF Downloaded</span>
        </>
      ) : (
        <>
          <FileDown className="h-4 w-4" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
