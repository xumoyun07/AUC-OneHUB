"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, BookOpen, Building2, Compass, Search, X } from "lucide-react";
import { useSite } from "@/src/components/providers/SiteProvider";
import { getAllProgrammes, getAllSchools } from "@/src/lib/data";

function HighlightMatch({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx === -1) return <>{text}</>;
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + q.length);
  const after = text.slice(idx + q.length);
  return (
    <>
      {before}
      <mark className="rounded bg-[var(--light-secondary-container)] px-0.5 text-[var(--light-primary)]">
        {match}
      </mark>
      {after}
    </>
  );
}

export function SearchCommandModal() {
  const { searchOpen, setSearchOpen, dict, href, locale } = useSite();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(-1);

  const programmes = useMemo(() => getAllProgrammes(), []);
  const schools = useMemo(() => getAllSchools(), []);

  const quickNavDestinations = useMemo(
    () => [
      {
        title: dict.nav.applyNow,
        sub: locale === "ms" ? "Borang permohonan 3 langkah" : "3-step online application",
        to: "/apply-now",
        keywords: "apply admission daftar mohon borang intake",
      },
      {
        title: dict.nav.internationalStudents,
        sub: locale === "ms" ? "Visa Pelajar EMGS & PILC" : "EMGS Student Pass & English",
        to: "/admissions/international-students",
        keywords: "emgs visa international passport ielts muet toefl",
      },
      {
        title: dict.nav.financialAid,
        sub: "PTPTN · Bank Rakyat · KWSP / EPF",
        to: "/admissions/financial-assistance",
        keywords: "ptptn epf kwsp loan pinjaman scholarship bantuan",
      },
      {
        title: dict.nav.paymentMethods,
        sub: locale === "ms" ? "Akaun Bank Rasmi & Billplz" : "Hong Leong Bank & Billplz",
        to: "/admissions/payment-methods",
        keywords: "fee tuition payment billplz bank swift account bayar yuran",
      },
    ],
    [dict, locale]
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        navHits: quickNavDestinations.slice(0, 2),
        schools: schools.slice(0, 4),
        programmes: programmes.slice(0, 6),
      };
    }
    return {
      navHits: quickNavDestinations.filter(
        (d) =>
          d.title.toLowerCase().includes(q) ||
          d.sub.toLowerCase().includes(q) ||
          d.keywords.includes(q)
      ),
      schools: schools.filter((s) => s.name.toLowerCase().includes(q)).slice(0, 4),
      programmes: programmes
        .filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.level.toLowerCase().includes(q) ||
            p.mqaCode.toLowerCase().includes(q) ||
            p.schoolName.toLowerCase().includes(q)
        )
        .slice(0, 8),
    };
  }, [query, programmes, schools, quickNavDestinations]);

  const flatUrls = useMemo(() => {
    return [
      ...results.navHits.map((n) => href(n.to)),
      ...results.schools.map((s) => href(`/schools/${s.slug}`)),
      ...results.programmes.map((p) => href(`/programmes/${p.slug}`)),
    ];
  }, [results, href]);

  useEffect(() => {
    setActiveIdx(-1);
  }, [query, searchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(!searchOpen);
      } else if (e.key === "Escape" && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen, setSearchOpen]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (flatUrls.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((prev) => (prev + 1) % flatUrls.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((prev) => (prev <= 0 ? flatUrls.length - 1 : prev - 1));
    } else if (e.key === "Enter" && activeIdx >= 0 && flatUrls[activeIdx]) {
      e.preventDefault();
      setSearchOpen(false);
      router.push(flatUrls[activeIdx]);
    }
  };

  if (!searchOpen) return null;

  const hasAnyResults =
    results.navHits.length > 0 ||
    results.schools.length > 0 ||
    results.programmes.length > 0;

  let cursor = 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--scrim-backdrop)] p-3 pt-14 sm:p-6 sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label={locale === "ms" ? "Carian program global" : "Global programme search"}
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="alfa-surface-lg w-full max-w-2xl overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-4 py-3.5">
          <Search className="h-5 w-5 shrink-0 text-[var(--light-primary)]" />
          <input
            autoFocus
            type="search"
            enterKeyHint="search"
            autoCapitalize="none"
            autoCorrect="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder={dict.nav.searchPlaceholder}
            aria-label={dict.nav.search}
            className="w-full bg-transparent text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={locale === "ms" ? "Kosongkan carian" : "Clear search"}
              className="alfa-press rounded px-2 py-1 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
            >
              {locale === "ms" ? "Padam" : "Clear"}
            </button>
          )}
          <div className="flex items-center gap-2">
            <kbd className="alfa-kbd hidden sm:inline-flex">Esc</kbd>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label={dict.nav.close}
              className="alfa-press flex h-10 w-10 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Zero open/close transition latency per high-frequency Ctrl+K rule */}
        <div className="max-h-[68dvh] space-y-4 overflow-y-auto overscroll-contain p-3 sm:p-4">
          {results.navHits.length > 0 && (
            <div>
              <div className="px-2 pb-1.5 text-xs font-medium text-[var(--light-tertiary)]">
                {locale === "ms" ? "Akses Pantas" : "Quick Destinations"}
              </div>
              <div className="grid gap-1 sm:grid-cols-2">
                {results.navHits.map((nav) => {
                  const idx = cursor++;
                  const isFocused = activeIdx === idx;
                  return (
                    <Link
                      key={nav.to}
                      href={href(nav.to)}
                      onClick={() => setSearchOpen(false)}
                      className={`flex items-center justify-between rounded-lg border px-3 py-2 text-sm transition-colors ${
                        isFocused
                          ? "border-[var(--light-primary)] bg-[var(--bg-surface-alt)]"
                          : "border-transparent hover:bg-[var(--bg-surface-alt)]"
                      }`}
                    >
                      <span className="min-w-0 flex-1 pr-2">
                        <span className="flex items-center gap-2 font-medium text-[var(--text-primary)]">
                          <Compass className="h-4 w-4 shrink-0 text-[var(--light-tertiary)]" />
                          <span className="truncate" title={nav.title}>
                            <HighlightMatch text={nav.title} query={query} />
                          </span>
                        </span>
                        <span className="mt-0.5 block truncate pl-6 text-xs text-[var(--text-secondary)]">
                          {nav.sub}
                        </span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {results.schools.length > 0 && (
            <div>
              <div className="px-2 pb-1.5 text-xs font-medium text-[var(--light-tertiary)]">
                {dict.nav.schools}
              </div>
              <div className="grid gap-1 sm:grid-cols-2">
                {results.schools.map((school) => {
                  const idx = cursor++;
                  const isFocused = activeIdx === idx;
                  return (
                    <Link
                      key={school.slug}
                      href={href(`/schools/${school.slug}`)}
                      onClick={() => setSearchOpen(false)}
                      className={`flex items-center justify-between rounded-lg border px-3 py-2.5 text-sm transition-colors ${
                        isFocused
                          ? "border-[var(--light-primary)] bg-[var(--bg-surface-alt)]"
                          : "border-transparent hover:bg-[var(--bg-surface-alt)]"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2 font-medium text-[var(--text-primary)]">
                        <Building2 className="h-4 w-4 shrink-0 text-[var(--light-primary)]" />
                        <span className="truncate" title={school.name}>
                          <HighlightMatch text={school.shortName} query={query} />
                        </span>
                      </span>
                      <span className="ml-2 shrink-0 font-mono-code text-xs text-[var(--text-muted)] tabular-nums">
                        {school.programmeCount}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          <div>
            <div className="px-2 pb-1.5 text-xs font-medium text-[var(--light-tertiary)]">
              {dict.nav.programmes}
            </div>
            {!hasAnyResults ? (
              <div className="space-y-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-5 text-center">
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  {locale === "ms"
                    ? `Tiada hasil ditemui untuk "${query}"`
                    : `No results found for "${query}"`}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {locale === "ms"
                    ? "Cuba kata kunci seperti AI, Design, Accounting, MQA atau teroka direktori penuh."
                    : "Try keywords such as AI, Design, Accounting, MQA or browse the full directory."}
                </p>
                <div className="flex flex-wrap justify-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="alfa-btn-secondary h-9 px-3.5 text-xs font-medium"
                  >
                    {dict.programmes.resetFilters}
                  </button>
                  <Link
                    href={href("/contact-us")}
                    onClick={() => setSearchOpen(false)}
                    className="alfa-btn-primary h-9 px-3.5 text-xs font-medium"
                  >
                    {dict.nav.enquire}
                  </Link>
                </div>
              </div>
            ) : results.programmes.length === 0 ? (
              <p className="px-3 py-4 text-sm text-[var(--text-muted)]">
                {dict.programmes.noResults}
              </p>
            ) : (
              <div className="space-y-1">
                {results.programmes.map((prog) => {
                  const idx = cursor++;
                  const isFocused = activeIdx === idx;
                  return (
                    <Link
                      key={prog.slug}
                      href={href(`/programmes/${prog.slug}`)}
                      onClick={() => setSearchOpen(false)}
                      className={`flex items-center justify-between gap-3 rounded-lg border px-3 py-2.5 transition-colors ${
                        isFocused
                          ? "border-[var(--light-primary)] bg-[var(--bg-surface-alt)]"
                          : "border-transparent hover:bg-[var(--bg-surface-alt)]"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <BookOpen className="h-4 w-4 shrink-0 text-[var(--light-primary)]" />
                          <span
                            className="truncate text-sm font-medium text-[var(--text-primary)]"
                            title={prog.title}
                          >
                            <HighlightMatch text={prog.title} query={query} />
                          </span>
                        </div>
                        <div className="mt-0.5 flex flex-wrap items-center gap-2 pl-6 text-xs text-[var(--text-muted)]">
                          <span>{prog.level}</span>
                          <span className="font-mono-code truncate">
                            <HighlightMatch text={prog.mqaCode} query={query} />
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-4 py-3 text-xs text-[var(--text-muted)]">
          <span className="hidden sm:inline">
            {locale === "ms"
              ? "Guna ↑↓ untuk pilih, Enter untuk buka"
              : "Use ↑↓ to navigate, Enter to open"}
          </span>
          <span className="sm:hidden">ALFA University College · Subang Jaya</span>
          <Link
            href={href("/programmes")}
            onClick={() => setSearchOpen(false)}
            className="inline-flex items-center gap-1 font-medium text-[var(--light-primary)] hover:underline"
          >
            <span>{dict.sections.viewAllProgrammes}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
