"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Building2, ChevronRight, Clock } from "lucide-react";
import { useSite } from "@/src/components/providers/SiteProvider";
import { localizeLevel } from "@/src/lib/i18n";
import { getAllSchools, getProgrammesBySchool } from "@/src/lib/data";
import {
  HairlineFigure,
  SCHOOL_FIGURE_MAP,
} from "@/src/components/ui/HairlineShowcase";
import type { School } from "@/src/types/alfa";

export function SchoolsIndexView() {
  const { dict, href } = useSite();
  const schools = getAllSchools();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
      <div className="max-w-3xl border-b border-[var(--border-subtle)] pb-6">
        <span className="alfa-eyebrow">
          8 Specialised Schools &amp; Faculties
        </span>
        <h1 className="mt-3 font-display text-[32px] font-semibold leading-[40px] text-[var(--text-primary)] lg:text-[44px] lg:leading-[48px]">
          {dict.sections.schoolsTitle}
        </h1>
        <p className="mt-2 text-base text-[var(--text-secondary)]">
          {dict.sections.schoolsSubtitle}
        </p>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {schools.map((school, idx) => (
          <Link
            key={school.slug}
            href={href(`/schools/${school.slug}`)}
            className="alfa-surface alfa-card-hover flex flex-col overflow-hidden"
          >
            <div className="relative aspect-video w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface-alt)]">
              {school.image && (
                <img
                  src={school.image}
                  alt={school.name}
                  className="h-full w-full object-cover"
                  fetchPriority={idx === 0 ? "high" : undefined}
                />
              )}
              <span className="absolute left-3 top-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono-code text-xs text-[var(--light-primary)]">
                {school.programmeCount} {dict.sections.coursesCount}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <span className="alfa-caption font-mono-code">
                  USJ 1, Subang Jaya
                </span>
                <h2 className="mt-1 text-base font-medium text-[var(--text-primary)]">
                  {school.name}
                </h2>
                <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {school.overview[0]}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-1 text-xs font-medium text-[var(--light-primary)]">
                <span>{dict.sections.exploreSchool}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function SchoolDetailView({ school }: { school: School }) {
  const { dict, href, locale } = useSite();
  const programmes = getProgrammesBySchool(school.slug);
  const [mobileTab, setMobileTab] = useState<"programmes" | "about">("programmes");

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 lg:py-10">
      <Link
        href={href("/schools")}
        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--light-primary)]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{dict.sections.viewAllSchools}</span>
      </Link>

      {/* Stitch School Photo-Led Hero */}
      <section className="alfa-surface-lg grid grid-cols-1 items-center gap-8 p-5 sm:p-8 lg:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-6">
          <div className="alfa-eyebrow">
            <Building2 className="h-3.5 w-3.5" />
            <span>
              {programmes.length} {dict.sections.coursesCount} · USJ 1 Studios
            </span>
          </div>
          <h1 className="font-display text-[32px] font-semibold leading-[40px] text-[var(--text-primary)] lg:text-[44px] lg:leading-[48px]">
            {school.name}
          </h1>
          <p className="text-base leading-relaxed text-[var(--text-secondary)]">
            {school.overview[0]}
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1">
            <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-3 py-1 font-mono-code text-xs text-[var(--text-primary)]">
              {programmes.length} MQA Programmes
            </span>
            <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-3 py-1 text-xs text-[var(--text-primary)]">
              Intakes: Jan · May · Sep
            </span>
          </div>
        </div>

        {school.image && (
          <figure className="flex min-w-0 flex-col gap-2 lg:col-span-6">
            <div className="aspect-video w-full overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)]">
              <img
                src={school.image}
                alt={school.name}
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="alfa-caption">
              {school.name} teaching studios and labs, USJ 1, Subang Jaya
            </figcaption>
          </figure>
        )}
      </section>

      {/* Mobile Tab Switcher */}
      <div className="grid grid-cols-2 gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-1 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileTab("programmes")}
          className={`min-h-[44px] rounded py-2 text-xs font-medium transition-colors ${
            mobileTab === "programmes"
              ? "bg-[var(--light-primary)] text-[var(--light-on-primary)]"
              : "text-[var(--text-secondary)]"
          }`}
        >
          {dict.nav.programmes} ({programmes.length})
        </button>
        <button
          type="button"
          onClick={() => setMobileTab("about")}
          className={`min-h-[44px] rounded py-2 text-xs font-medium transition-colors ${
            mobileTab === "about"
              ? "bg-[var(--light-primary)] text-[var(--light-on-primary)]"
              : "text-[var(--text-secondary)]"
          }`}
        >
          {dict.pages.aboutSchool}
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div
          className={`min-w-0 space-y-4 lg:col-span-5 ${
            mobileTab === "about" ? "block" : "hidden lg:block"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
              {dict.pages.academicProfile}
            </h2>
            <HairlineFigure
              figure={SCHOOL_FIGURE_MAP[school.slug] || "hub"}
              surface="page"
              label={school.name}
              className="w-14 shrink-0"
            />
          </div>
          <div className="alfa-surface space-y-3 p-5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {school.overview.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
          <Link
            href={href("/apply-now")}
            className="alfa-btn-primary h-11 gap-2 px-6 text-sm font-medium"
          >
            <span>{dict.nav.applyNow}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div
          className={`min-w-0 lg:col-span-7 ${
            mobileTab === "programmes" ? "block" : "hidden lg:block"
          }`}
        >
          <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
            {dict.nav.programmes} ({programmes.length})
          </h2>

          {/* Mobile Compact Hairline Rows */}
          <div className="alfa-surface mt-4 divide-y divide-[var(--border-subtle)] overflow-hidden lg:hidden">
            {programmes.map((prog) => (
              <Link
                key={prog.slug}
                href={href(`/programmes/${prog.slug}`)}
                className="flex items-center justify-between gap-3 px-4 py-3.5"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded bg-[var(--light-tertiary-container)] px-2 py-0.5 text-[var(--light-on-tertiary-container)]">
                      {localizeLevel(prog.level, locale)}
                    </span>
                    <span className="font-mono-code text-[var(--light-primary)]">
                      {prog.mqaCode}
                    </span>
                  </div>
                  <div className="mt-1 text-base font-medium text-[var(--text-primary)]">
                    {prog.title}
                  </div>
                  <div className="mt-0.5 text-xs text-[var(--text-secondary)] tabular-nums">
                    {prog.duration} · {prog.studyMode}
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-[var(--light-outline)]" />
              </Link>
            ))}
          </div>

          {/* Desktop Cards */}
          <div className="mt-4 hidden space-y-3 lg:block">
            {programmes.map((prog) => (
              <Link
                key={prog.slug}
                href={href(`/programmes/${prog.slug}`)}
                className="alfa-surface alfa-card-hover flex items-center justify-between gap-4 p-4"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[var(--light-tertiary-container)] px-2 py-0.5 text-xs text-[var(--light-on-tertiary-container)]">
                      {localizeLevel(prog.level, locale)}
                    </span>
                    <span className="font-mono-code text-xs text-[var(--light-primary)]">
                      {prog.mqaCode}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-medium text-[var(--text-primary)]">
                    {prog.title}
                  </h3>
                  <div className="mt-1 flex items-center gap-4 text-xs text-[var(--text-secondary)] tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{prog.duration}</span>
                    </span>
                    <span>{prog.studyMode}</span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--light-primary)]" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
