"use client";

import { Moon, Sun } from "lucide-react";
import { toggleSiteTheme } from "@/app/lib/theme";

export function SiteThemeButton({
  ariaLabel,
  className = "",
}: {
  ariaLabel: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => toggleSiteTheme()}
      aria-label={ariaLabel}
      title={ariaLabel}
      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--site-ink-muted)] transition-[transform,background-color,color] duration-150 hover:bg-[var(--site-surface-hover)] hover:text-[var(--site-ink)] active:scale-[0.92] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--site-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--site-ring-offset)] ${className}`}
    >
      <Moon className="docs-theme-icon-moon h-[17px] w-[17px]" aria-hidden />
      <Sun className="docs-theme-icon-sun h-[17px] w-[17px]" aria-hidden />
    </button>
  );
}
