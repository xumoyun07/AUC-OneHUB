"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Send,
} from "lucide-react";
import { useSite } from "@/src/components/providers/SiteProvider";
import { localizeLevel } from "@/src/lib/i18n";
import {
  getProgrammesBySchool,
  getSchoolBySlug,
  getSiteContent,
} from "@/src/lib/data";
import {
  HairlineFigure,
  SCHOOL_FIGURE_MAP,
} from "@/src/components/ui/HairlineShowcase";
import type { Programme } from "@/src/types/alfa";

export function ProgrammeDetailView({ programme }: { programme: Programme }) {
  const { dict, href, locale } = useSite();
  const school = getSchoolBySlug(programme.schoolSlug);
  const content = getSiteContent();

  const [mobileTab, setMobileTab] = useState<
    "overview" | "structure" | "requirements" | "careers"
  >("overview");
  const [reqType, setReqType] = useState<"local" | "intl">("local");
  const [activeGroupIdx, setActiveGroupIdx] = useState(0);

  const hasModules = programme.modules.length > 0;
  const isResearch = programme.deliveryType === "Research";
  const hasCareers = programme.careerProspects.length > 0;

  // Group flat modules by Year / Semester cleanly
  const groupedModules = useMemo(() => {
    const groups: { title: string; items: string[] }[] = [];
    let current: { title: string; items: string[] } = {
      title: programme.level === "Masters" ? "Core & Electives" : "Core Subjects",
      items: [],
    };

    for (const mod of programme.modules) {
      const isHeading = /^(year\s*\d|semester\s*\d|core\s*subjects|elective|pentadbiran)/i.test(
        mod
      );
      if (isHeading) {
        if (current.items.length > 0) groups.push(current);
        current = { title: mod, items: [] };
      } else {
        current.items.push(mod);
      }
    }
    if (current.items.length > 0) groups.push(current);
    return groups;
  }, [programme.modules, programme.level]);

  const related = useMemo(
    () =>
      getProgrammesBySchool(programme.schoolSlug)
        .filter((p) => p.slug !== programme.slug)
        .slice(0, 3),
    [programme.schoolSlug, programme.slug]
  );

  const mobileTabs = [
    { id: "overview" as const, label: dict.programmes.overview },
    {
      id: "structure" as const,
      label: isResearch && !hasModules ? dict.programmes.researchLabel : dict.programmes.structure,
    },
    { id: "requirements" as const, label: dict.programmes.requirements },
    ...(hasCareers ? [{ id: "careers" as const, label: dict.programmes.careers }] : []),
  ];

  const heroImage = school?.image || content.hero.campusImage || "/images/campus/campus-entrance.jpg";
  const activeGroup = groupedModules[activeGroupIdx] || groupedModules[0];

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 lg:py-10">
      <Link
        href={href("/programmes")}
        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--light-primary)]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{dict.programmes.backToAll}</span>
      </Link>

      {/* STITCH DATA-FIRST PROGRAMME HERO SECTION (12-Col + 6-Cell Fact Grid) */}
      <section className="alfa-surface-lg grid grid-cols-1 items-center gap-8 p-5 sm:p-8 lg:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-5 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={href(`/schools/${programme.schoolSlug}`)}
              className="alfa-eyebrow font-sans hover:underline"
            >
              {programme.schoolName}
            </Link>
            <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-2.5 py-1 font-mono-code text-xs text-[var(--text-primary)]">
              {programme.mqaCode}
            </span>
            <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-2.5 py-1 text-xs text-[var(--text-primary)]">
              {localizeLevel(programme.level, locale)}
            </span>
          </div>

          <h1 className="font-display text-[32px] font-semibold leading-[40px] tracking-[-0.015em] text-[var(--text-primary)] lg:text-[44px] lg:leading-[48px]">
            {programme.title}
          </h1>

          {/* Structured 6-Cell Stitch Fact Grid */}
          <div className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-3">
            <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-3.5">
              <p className="text-xs text-[var(--text-secondary)]">{dict.programmes.duration}</p>
              <p className="mt-1 text-sm font-medium text-[var(--text-primary)] tabular-nums">
                {programme.duration}
              </p>
            </div>
            <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-3.5">
              <p className="text-xs text-[var(--text-secondary)]">{dict.programmes.studyMode}</p>
              <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                {programme.studyMode}
              </p>
            </div>
            <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-3.5">
              <p className="text-xs text-[var(--text-secondary)]">{dict.programmes.intakes}</p>
              <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                {programme.intakes}
              </p>
            </div>
            <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-3.5">
              <p className="text-xs text-[var(--text-secondary)]">{dict.programmes.mqaAccredited}</p>
              <p className="mt-1 font-mono-code text-xs font-semibold text-[var(--light-primary)]">
                {programme.mqaCode}
              </p>
            </div>
            <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-3.5">
              <p className="text-xs text-[var(--text-secondary)]">{dict.programmes.kptCode}</p>
              <p className="mt-1 font-mono-code text-xs font-semibold text-[var(--light-tertiary)]">
                {programme.kptCode || (locale === "ms" ? "Berdaftar KPT" : "KPT Registered")}
              </p>
            </div>
            <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-3.5">
              <p className="text-xs text-[var(--text-secondary)]">{dict.nav.financialAid}</p>
              <p className="mt-1 text-sm font-medium text-[var(--light-tertiary)]">
                PTPTN / EPF / Billplz
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href={href(`/apply-now?programme=${encodeURIComponent(programme.slug)}`)}
              className="alfa-btn-primary h-11 gap-2 px-5 text-sm font-medium"
            >
              <Send className="h-4 w-4" />
              <span>{dict.programmes.applyCourse}</span>
            </Link>
            <Link
              href={href("/admissions/payment-methods")}
              className="alfa-btn-secondary h-11 px-5 text-sm"
            >
              {dict.nav.paymentMethods}
            </Link>
          </div>
        </div>

        {/* School Visual Slot (16:9) */}
        <figure className="flex min-w-0 flex-col gap-2 lg:col-span-5">
          <div className="aspect-video w-full overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)]">
            <img
              src={heroImage}
              alt={programme.schoolName}
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="alfa-caption">
            {programme.schoolName}, Subang Jaya campus studios and teaching facilities
          </figcaption>
        </figure>
      </section>

      {/* MOBILE SEGMENTED TABS */}
      <div className="grid grid-cols-2 gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-1 sm:grid-cols-4 lg:hidden">
        {mobileTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMobileTab(tab.id)}
            className={`alfa-press min-h-[44px] rounded px-2 py-2 text-xs font-medium ${
              mobileTab === tab.id
                ? "bg-[var(--light-primary)] text-[var(--light-on-primary)]"
                : "text-[var(--text-secondary)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* STITCH TWO-PANEL DETAIL: ENTRY ROUTES (5 Cols) + MODULES BY SEMESTER (7 Cols) */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Overview & Entry Requirements */}
        <section
          className={`flex min-w-0 flex-col gap-5 lg:col-span-5 ${
            mobileTab === "overview" || mobileTab === "requirements" ? "block" : "hidden lg:block"
          }`}
        >
          <div
            className={`alfa-surface-lg space-y-3 p-6 ${
              mobileTab === "overview" ? "block" : "hidden lg:block"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                {dict.programmes.overview}
              </h2>
              <HairlineFigure
                figure={SCHOOL_FIGURE_MAP[programme.schoolSlug] || "hub"}
                surface="card"
                label={programme.schoolName}
                className="w-14 shrink-0"
              />
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {programme.overview.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          <div
            className={`alfa-surface-lg flex flex-col gap-4 p-6 ${
              mobileTab === "requirements" ? "flex" : "hidden lg:flex"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                  {dict.programmes.requirements}
                </h2>
                <HairlineFigure
                  figure={reqType === "local" ? "riffle" : "relay"}
                  surface="card"
                  intensity={reqType === "local" ? 0.45 : 0.85}
                  label={reqType === "local" ? "Malaysian entry requirements" : "International entry requirements"}
                  className="hidden w-12 shrink-0 sm:block"
                />
              </div>
              <div className="inline-flex overflow-hidden rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-0.5">
                <button
                  type="button"
                  onClick={() => setReqType("local")}
                  className={`rounded px-2.5 py-1 text-xs font-medium ${
                    reqType === "local"
                      ? "bg-[var(--light-primary)] text-[var(--light-on-primary)]"
                      : "text-[var(--text-secondary)]"
                  }`}
                >
                  {dict.programmes.localReq}
                </button>
                <button
                  type="button"
                  onClick={() => setReqType("intl")}
                  className={`rounded px-2.5 py-1 text-xs font-medium ${
                    reqType === "intl"
                      ? "bg-[var(--light-primary)] text-[var(--light-on-primary)]"
                      : "text-[var(--text-secondary)]"
                  }`}
                >
                  {dict.programmes.intlReq}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              {(reqType === "local"
                ? programme.entryRequirementsLocal
                : programme.entryRequirementsInternational.length > 0
                ? programme.entryRequirementsInternational
                : programme.entryRequirementsLocal
              ).map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-3.5 text-sm text-[var(--text-secondary)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--light-primary)]" />
                  <span>{item}</span>
                </div>
              ))}
              {programme.entryRequirementsLocal.length === 0 && (
                <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-4 text-sm text-[var(--text-secondary)]">
                  {dict.programmes.generalReqFallback}
                </div>
              )}
            </div>

            <div className="flex items-start gap-2.5 rounded border border-[var(--border-subtle)] bg-[var(--light-tertiary-container)] p-3.5 text-xs text-[var(--light-on-tertiary-container)]">
              <GraduationCap className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{dict.programmes.tuitionNotice}</span>
            </div>
          </div>
        </section>

        {/* Right: Modules by Year Tabbed + Career Outcomes Footer */}
        <section
          className={`alfa-surface-lg flex min-w-0 flex-col justify-between gap-5 p-6 lg:col-span-7 ${
            mobileTab === "structure" || mobileTab === "careers" ? "flex" : "hidden lg:flex"
          }`}
        >
          <div className="space-y-5">
            {(hasModules || isResearch) && (
              <div className={mobileTab === "structure" ? "block" : "hidden lg:block"}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                      {isResearch && !hasModules
                        ? dict.programmes.researchLabel
                        : dict.programmes.structure}
                    </h2>
                    <HairlineFigure
                      figure={isResearch && !hasModules ? "rebuild" : "stack"}
                      surface="card"
                      intensity={0.35 + (activeGroupIdx % 4) * 0.2}
                      label="Programme curriculum structure"
                      className="hidden w-12 shrink-0 sm:block"
                    />
                  </div>

                  {hasModules && groupedModules.length > 1 && (
                    <div className="flex flex-wrap gap-1.5">
                      {groupedModules.map((g, gIdx) => (
                        <button
                          key={g.title}
                          type="button"
                          onClick={() => setActiveGroupIdx(gIdx)}
                          className={`rounded px-3 py-1 text-xs font-medium transition-colors ${
                            activeGroupIdx === gIdx
                              ? "bg-[var(--light-primary)] text-[var(--light-on-primary)]"
                              : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--light-primary)]"
                          }`}
                        >
                          {g.title}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {hasModules && activeGroup ? (
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {activeGroup.items.map((subj, sIdx) => (
                      <div
                        key={`${subj}-${sIdx}`}
                        className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5"
                      >
                        <div className="flex items-center gap-1.5 font-mono-code text-xs text-[var(--light-primary)]">
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>MOD {String(sIdx + 1).padStart(2, "0")}</span>
                        </div>
                        <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                          {subj}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-4 space-y-3">
                    {dict.programmes.researchSteps.map((step, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-3.5 text-sm text-[var(--text-secondary)]"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[var(--light-primary)] font-mono-code text-xs text-[var(--light-on-primary)]">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {hasCareers && (
              <div className={mobileTab === "careers" ? "block" : "hidden lg:block"}>
                <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                  {dict.programmes.careers}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {programme.careerProspects.map((c, idx) => (
                    <span
                      key={idx}
                      className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-3 py-1.5 text-sm text-[var(--text-primary)]"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
            <div className="text-xs text-[var(--text-secondary)]">
              <span className="font-medium text-[var(--text-primary)]">{programme.intakes}</span> ·{" "}
              {programme.schoolName}
            </div>
            <Link
              href={href(`/apply-now?programme=${encodeURIComponent(programme.slug)}`)}
              className="alfa-btn-primary h-10 gap-2 px-5 text-sm font-medium"
            >
              <span>{dict.programmes.applyCourse}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>

      {/* Related Programmes in Same School */}
      {related.length > 0 && (
        <section className="space-y-4 border-t border-[var(--border-subtle)] pt-8">
          <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
            {dict.programmes.relatedTitle}
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={href(`/programmes/${item.slug}`)}
                className="alfa-surface alfa-card-hover flex items-center justify-between gap-3 p-4"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="text-[var(--light-tertiary)]">
                      {localizeLevel(item.level, locale)}
                    </span>
                    <span className="font-mono-code text-[var(--light-primary)]">
                      {item.mqaCode}
                    </span>
                  </div>
                  <div className="mt-1 line-clamp-2 text-sm font-medium text-[var(--text-primary)]">
                    {item.title}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--light-primary)]" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
