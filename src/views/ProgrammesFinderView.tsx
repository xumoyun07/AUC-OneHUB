"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  ChevronRight,
  Clock,
  Filter,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useSite } from "@/src/components/providers/SiteProvider";
import { localizeLevel } from "@/src/lib/i18n";
import { HairlineFigure } from "@/src/components/ui/HairlineShowcase";
import {
  getAllProgrammes,
  getAllSchools,
  QUALIFICATION_LEVELS,
} from "@/src/lib/data";

export function ProgrammesFinderView() {
  const { dict, href, locale } = useSite();
  const programmes = useMemo(() => getAllProgrammes(), []);
  const schools = useMemo(() => getAllSchools(), []);

  const [query, setQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("");
  const [selectedSchool, setSelectedSchool] = useState("");
  const [selectedMode, setSelectedMode] = useState("");
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    const lvl = params.get("level");
    const sch = params.get("school");
    if (q) setQuery(q);
    if (lvl) setSelectedLevel(lvl);
    if (sch) setSelectedSchool(sch);
  }, []);

  const studyModes = useMemo(() => {
    const modes = new Set<string>();
    programmes.forEach((p) => {
      if (p.studyMode) modes.add(p.studyMode);
    });
    return Array.from(modes);
  }, [programmes]);

  const levelCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    programmes.forEach((p) => {
      counts[p.level] = (counts[p.level] || 0) + 1;
    });
    return counts;
  }, [programmes]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return programmes.filter((p) => {
      if (selectedLevel && p.level !== selectedLevel) return false;
      if (selectedSchool && p.schoolSlug !== selectedSchool) return false;
      if (selectedMode && p.studyMode !== selectedMode) return false;
      if (q) {
        const hay = `${p.title} ${p.mqaCode} ${p.kptCode} ${p.courseCode} ${p.schoolName} ${p.level}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [programmes, query, selectedLevel, selectedSchool, selectedMode]);

  const activeFilterCount =
    (selectedLevel ? 1 : 0) + (selectedSchool ? 1 : 0) + (selectedMode ? 1 : 0);

  const resetAll = () => {
    setQuery("");
    setSelectedLevel("");
    setSelectedSchool("");
    setSelectedMode("");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-10">
      {/* Header */}
      <div className="border-b border-[var(--border-subtle)] pb-6">
        <span className="alfa-eyebrow">
          MQA &amp; JPK Registered Directory
        </span>
        <div className="mt-3 max-w-3xl">
          <h1 className="font-display text-[32px] font-semibold leading-[40px] text-[var(--text-primary)] lg:text-[44px] lg:leading-[48px]">
            {dict.programmes.title}
          </h1>
          <p className="mt-2 text-base text-[var(--text-secondary)]">
            {dict.programmes.subtitle}
          </p>
        </div>

        {/* Desktop Level Tabs */}
        <div className="mt-5 hidden flex-wrap gap-2 lg:flex">
          <button
            type="button"
            onClick={() => setSelectedLevel("")}
            className={`alfa-press min-h-[40px] rounded-lg px-4 py-1.5 text-xs font-medium tabular-nums ${
              selectedLevel === ""
                ? "bg-[var(--light-inverse-surface)] text-[var(--light-inverse-on-surface)]"
                : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--light-primary)]"
            }`}
          >
            {dict.programmes.allLevels} ({programmes.length})
          </button>
          {QUALIFICATION_LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setSelectedLevel(selectedLevel === lvl ? "" : lvl)}
              className={`alfa-press min-h-[40px] rounded-lg px-4 py-1.5 text-xs font-medium tabular-nums ${
                selectedLevel === lvl
                  ? "bg-[var(--light-primary)] text-[var(--light-on-primary)]"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--light-primary)]"
              }`}
            >
              {localizeLevel(lvl, locale)} ({levelCounts[lvl] || 0})
            </button>
          ))}
        </div>
      </div>

      {/* MOBILE STICKY SEARCH + CHIPS */}
      <div className="sticky top-14 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-page)] pb-3 pt-3 lg:hidden">
        <div className="flex items-center gap-2">
          <div className="flex flex-1 items-center gap-2 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2">
            <Search className="h-4 w-4 shrink-0 text-[var(--light-primary)]" />
            <input
              type="search"
              enterKeyHint="search"
              autoCapitalize="none"
              autoCorrect="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={dict.programmes.mobileSearchPlaceholder}
              aria-label={dict.nav.search}
              className="w-full bg-transparent text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={locale === "ms" ? "Kosongkan carian" : "Clear search"}
                className="alfa-press rounded p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => setMobileSheetOpen(true)}
            className="alfa-press flex min-h-[44px] shrink-0 items-center gap-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)]"
          >
            <SlidersHorizontal className="h-4 w-4 text-[var(--light-primary)]" />
            <span>{dict.programmes.filters}</span>
            {activeFilterCount > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded bg-[var(--light-primary)] font-mono-code text-xs text-[var(--light-on-primary)]">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        <div className="mt-2.5 flex gap-1.5 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setSelectedLevel("")}
            className={`min-h-[36px] shrink-0 rounded-lg px-3.5 py-1 text-xs font-medium ${
              selectedLevel === ""
                ? "bg-[var(--light-inverse-surface)] text-[var(--light-inverse-on-surface)]"
                : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
            }`}
          >
            {dict.programmes.allLevels}
          </button>
          {QUALIFICATION_LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setSelectedLevel(selectedLevel === lvl ? "" : lvl)}
              className={`min-h-[36px] shrink-0 rounded-lg px-3.5 py-1 text-xs font-medium ${
                selectedLevel === lvl
                  ? "bg-[var(--light-primary)] text-[var(--light-on-primary)]"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
              }`}
            >
              {localizeLevel(lvl, locale)}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN FILTER RAIL + RESULTS */}
      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="alfa-surface sticky top-24 space-y-5 p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
                <Filter className="h-4 w-4 text-[var(--light-primary)]" />
                <span>{dict.programmes.filters}</span>
              </span>
              <div className="flex items-center gap-2">
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={resetAll}
                    className="text-xs font-medium text-[var(--light-primary)] hover:underline"
                  >
                    {dict.programmes.resetFilters}
                  </button>
                )}
                <HairlineFigure
                  figure="branches"
                  surface="card"
                  intensity={0.25 + activeFilterCount * 0.25}
                  label="Programme filter progression"
                  className="w-12 shrink-0"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="desktop-prog-search"
                className="mb-1.5 block text-xs text-[var(--text-secondary)]"
              >
                {dict.nav.search}
              </label>
              <div className="flex items-center gap-2 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-3 py-2">
                <Search className="h-4 w-4 text-[var(--light-outline)]" />
                <input
                  id="desktop-prog-search"
                  type="search"
                  enterKeyHint="search"
                  autoCapitalize="none"
                  autoCorrect="off"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={dict.programmes.mobileSearchPlaceholder}
                  className="w-full bg-transparent text-base focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label={locale === "ms" ? "Kosongkan carian" : "Clear search"}
                    className="alfa-press rounded p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="desktop-school-filter"
                className="mb-1.5 block text-xs text-[var(--text-secondary)]"
              >
                {dict.nav.schools}
              </label>
              <select
                id="desktop-school-filter"
                value={selectedSchool}
                onChange={(e) => setSelectedSchool(e.target.value)}
                className="w-full rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-3 py-2.5 text-sm text-[var(--text-primary)]"
              >
                <option value="">{dict.programmes.allSchools}</option>
                {schools.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.shortName} ({s.programmeCount})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="desktop-mode-filter"
                className="mb-1.5 block text-xs text-[var(--text-secondary)]"
              >
                {dict.programmes.studyMode}
              </label>
              <select
                id="desktop-mode-filter"
                value={selectedMode}
                onChange={(e) => setSelectedMode(e.target.value)}
                className="w-full rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-3 py-2.5 text-sm text-[var(--text-primary)]"
              >
                <option value="">{dict.programmes.allModes}</option>
                {studyModes.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </aside>

        {/* Results */}
        <div className="min-w-0 lg:col-span-9">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm text-[var(--text-secondary)]">
            <div className="flex flex-wrap items-center gap-2">
              <span>
                <strong className="font-mono-code text-[var(--text-primary)]">{filtered.length}</strong>{" "}
                {dict.programmes.showingCount}
              </span>
              {selectedLevel && (
                <button
                  type="button"
                  onClick={() => setSelectedLevel("")}
                  className="alfa-press inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-xs text-[var(--text-primary)] hover:border-[var(--light-primary)]"
                >
                  <span>{localizeLevel(selectedLevel, locale)}</span>
                  <X className="h-3 w-3 shrink-0 text-[var(--text-muted)]" />
                </button>
              )}
              {selectedSchool && (
                <button
                  type="button"
                  onClick={() => setSelectedSchool("")}
                  className="alfa-press inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-xs text-[var(--text-primary)] hover:border-[var(--light-primary)]"
                >
                  <span
                    className="max-w-[180px] truncate"
                    title={schools.find((s) => s.slug === selectedSchool)?.name || selectedSchool}
                  >
                    {schools.find((s) => s.slug === selectedSchool)?.shortName || selectedSchool}
                  </span>
                  <X className="h-3 w-3 shrink-0 text-[var(--text-muted)]" />
                </button>
              )}
              {selectedMode && (
                <button
                  type="button"
                  onClick={() => setSelectedMode("")}
                  className="alfa-press inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-xs text-[var(--text-primary)] hover:border-[var(--light-primary)]"
                >
                  <span>{selectedMode}</span>
                  <X className="h-3 w-3 shrink-0 text-[var(--text-muted)]" />
                </button>
              )}
            </div>
            {(activeFilterCount > 0 || query.trim().length > 0) && (
              <button
                type="button"
                onClick={resetAll}
                className="text-xs font-medium text-[var(--light-primary)] hover:underline"
              >
                {dict.programmes.resetFilters}
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="alfa-surface p-8 text-center sm:p-10">
              <HairlineFigure
                figure="query"
                surface="card"
                play
                label="No matching programmes found"
                className="mx-auto mb-3 w-36"
              />
              <p className="text-base text-[var(--text-secondary)]">
                {dict.programmes.noResults}
              </p>
              <button
                type="button"
                onClick={resetAll}
                className="alfa-btn-primary mt-4 h-11 px-5 text-sm font-medium"
              >
                {dict.programmes.resetFilters}
              </button>
            </div>
          ) : (
            <>
              {/* MOBILE COMPACT BORDERED ROWS */}
              <div className="alfa-surface divide-y divide-[var(--border-subtle)] overflow-hidden lg:hidden">
                {filtered.map((prog) => (
                  <Link
                    key={prog.slug}
                    href={href(`/programmes/${prog.slug}`)}
                    className="flex w-full min-w-0 items-center justify-between gap-3 px-4 py-3.5 active:bg-[var(--bg-surface-alt)]"
                  >
                    <div className="min-w-0 flex-1 overflow-hidden">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded bg-[var(--light-tertiary-container)] px-2 py-0.5 text-[var(--light-on-tertiary-container)]">
                          {localizeLevel(prog.level, locale)}
                        </span>
                        <span className="font-mono-code text-[var(--light-primary)]">
                          {prog.mqaCode}
                        </span>
                        <span className="text-[var(--text-secondary)] tabular-nums">{prog.duration}</span>
                      </div>
                      <h2 className="mt-1 line-clamp-2 text-base font-medium leading-snug text-[var(--text-primary)]" title={prog.title}>
                        {prog.title}
                      </h2>
                      <div className="mt-0.5 truncate text-xs text-[var(--text-secondary)]" title={prog.schoolName}>
                        {prog.schoolName} · {prog.studyMode}
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-[var(--light-outline)]" />
                  </Link>
                ))}
              </div>

              {/* DESKTOP STITCH 2-COL BORDERED CARDS */}
              <div className="hidden gap-4 lg:grid lg:grid-cols-2">
                {filtered.map((prog) => (
                  <div
                    key={prog.slug}
                    className="alfa-surface alfa-card-hover flex flex-col justify-between p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex min-w-0 flex-1 items-center gap-2">
                          <span className="shrink-0 rounded-md bg-[var(--light-tertiary-container)] px-2 py-0.5 text-xs text-[var(--light-on-tertiary-container)]">
                            {localizeLevel(prog.level, locale)}
                          </span>
                          <span
                            className="truncate text-xs text-[var(--text-secondary)]"
                            title={prog.schoolName}
                          >
                            {prog.schoolName.replace("School of ", "").replace("Faculty of ", "")}
                          </span>
                        </div>
                        <span className="shrink-0 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-2 py-0.5 font-mono-code text-xs text-[var(--light-primary)]">
                          {prog.mqaCode}
                        </span>
                      </div>

                      <Link href={href(`/programmes/${prog.slug}`)}>
                        <h2
                          className="mt-3 text-base font-medium leading-snug text-[var(--text-primary)] hover:text-[var(--light-primary)]"
                          title={prog.title}
                        >
                          {prog.title}
                        </h2>
                      </Link>

                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {prog.overview[0]}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs">
                      <div className="flex items-center gap-3 text-[var(--text-secondary)] tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          <span>{prog.duration}</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>{prog.studyMode}</span>
                        </span>
                      </div>
                      <Link
                        href={href(`/programmes/${prog.slug}`)}
                        className="inline-flex items-center gap-1 font-medium text-[var(--light-primary)] hover:underline"
                      >
                        <span>{locale === "ms" ? "Butiran" : "Details"}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* MOBILE FILTER BOTTOM SHEET */}
      {mobileSheetOpen && (
        <div
          className="alfa-sheet-backdrop fixed inset-0 z-50 flex items-end bg-[var(--scrim-backdrop)] lg:hidden"
          onClick={() => setMobileSheetOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={dict.programmes.filters}
        >
          <div
            className="alfa-sheet-panel w-full rounded-t-2xl border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-xl"
            style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="text-base font-medium text-[var(--text-primary)]">
                {dict.programmes.filters}
              </span>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                aria-label={dict.nav.close}
                className="alfa-press flex h-10 w-10 items-center justify-center rounded text-[var(--text-muted)] hover:bg-[var(--bg-surface-alt)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[62dvh] space-y-5 overflow-y-auto overscroll-contain pb-4">
              <div>
                <div className="mb-2 text-xs text-[var(--light-tertiary)]">
                  {dict.nav.schools}
                </div>
                <div className="space-y-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedSchool("")}
                    className={`flex min-h-[44px] w-full items-center justify-between rounded border px-3.5 py-2.5 text-left text-sm ${
                      selectedSchool === ""
                        ? "border-[var(--light-primary)] bg-[var(--light-secondary-container)] text-[var(--light-primary)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] text-[var(--text-primary)]"
                    }`}
                  >
                    <span>{dict.programmes.allSchools}</span>
                    <span className="font-mono-code text-xs">{programmes.length}</span>
                  </button>
                  {schools.map((s) => (
                    <button
                      key={s.slug}
                      type="button"
                      onClick={() =>
                        setSelectedSchool(selectedSchool === s.slug ? "" : s.slug)
                      }
                      className={`flex min-h-[44px] w-full items-center justify-between rounded border px-3.5 py-2.5 text-left text-sm ${
                        selectedSchool === s.slug
                          ? "border-[var(--light-primary)] bg-[var(--light-secondary-container)] text-[var(--light-primary)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] text-[var(--text-primary)]"
                      }`}
                    >
                      <span className="pr-2">{s.shortName}</span>
                      <span className="shrink-0 font-mono-code text-xs text-[var(--text-secondary)]">
                        {s.programmeCount}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2 text-xs text-[var(--light-tertiary)]">
                  {dict.programmes.studyMode}
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedMode("")}
                    className={`min-h-[44px] rounded-lg px-4 py-2 text-xs font-medium ${
                      selectedMode === ""
                        ? "bg-[var(--light-inverse-surface)] text-[var(--light-inverse-on-surface)]"
                        : "border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {dict.programmes.allModes}
                  </button>
                  {studyModes.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setSelectedMode(selectedMode === m ? "" : m)}
                      className={`min-h-[44px] rounded-lg px-4 py-2 text-xs font-medium ${
                        selectedMode === m
                          ? "bg-[var(--light-primary)] text-[var(--light-on-primary)]"
                          : "border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] text-[var(--text-secondary)]"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-[var(--border-subtle)] pt-4">
              <button
                type="button"
                onClick={resetAll}
                className="alfa-btn-secondary h-11 px-4 text-sm"
              >
                {dict.programmes.resetFilters}
              </button>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                className="alfa-btn-primary h-11 px-4 text-sm font-medium"
              >
                {dict.programmes.applyFilters} ({filtered.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
