"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Edit3, Home, Phone } from "lucide-react";
import { useSite } from "@/src/components/providers/SiteProvider";
import { getSiteContent } from "@/src/lib/data";

/**
 * Stitch mobile sticky 4-item quick navigation bar (`Home`, `Programmes`, `Apply`, `Call`).
 * Touch targets strictly >= 44px with safe-area bottom inset.
 */
export function MobileBottomBar() {
  const { dict, href, locale } = useSite();
  const pathname = usePathname() || "/";
  const content = getSiteContent();

  const normalized = pathname.replace(/^\/ms(?=\/|$)/, "") || "/";

  const isHome = normalized === "/";
  const isProg = normalized.startsWith("/programmes") || normalized.startsWith("/schools");
  const isApply = normalized.startsWith("/apply-now");

  return (
    <nav
      aria-label="Quick mobile actions"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 gap-1 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 px-2 py-1.5 text-center backdrop-blur-md md:hidden"
      style={{ paddingBottom: "max(0.375rem, env(safe-area-inset-bottom))" }}
    >
      <Link
        href={href("/")}
        aria-current={isHome ? "page" : undefined}
        className={`alfa-press flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-lg text-xs ${
          isHome
            ? "bg-[var(--light-secondary-container)]/75 font-semibold text-[var(--light-primary)]"
            : "text-[var(--text-secondary)]"
        }`}
      >
        <Home className="h-5 w-5" />
        <span>{locale === "ms" ? "Utama" : "Home"}</span>
      </Link>

      <Link
        href={href("/programmes")}
        aria-current={isProg ? "page" : undefined}
        className={`alfa-press flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-lg text-xs ${
          isProg
            ? "bg-[var(--light-secondary-container)]/75 font-semibold text-[var(--light-primary)]"
            : "text-[var(--text-secondary)]"
        }`}
      >
        <BookOpen className="h-5 w-5" />
        <span>{dict.nav.programmes}</span>
      </Link>

      <Link
        href={href("/apply-now")}
        aria-current={isApply ? "page" : undefined}
        className={`alfa-press flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-lg text-xs ${
          isApply
            ? "bg-[var(--light-secondary-container)]/75 font-semibold text-[var(--light-primary)]"
            : "text-[var(--text-secondary)]"
        }`}
      >
        <Edit3 className="h-5 w-5" />
        <span>{locale === "ms" ? "Mohon" : "Apply"}</span>
      </Link>

      <a
        href={`tel:${content.contact.phone.replace(/\s+/g, "")}`}
        className="alfa-press flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-lg text-xs text-[var(--text-secondary)] active:bg-[var(--bg-surface-alt)]"
      >
        <Phone className="h-5 w-5" />
        <span>{locale === "ms" ? "Hubungi" : "Call"}</span>
      </a>
    </nav>
  );
}
