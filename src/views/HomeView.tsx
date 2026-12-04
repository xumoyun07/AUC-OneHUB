"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  CreditCard,
  Globe2,
  GraduationCap,
  Search,
  ShieldCheck,
} from "lucide-react";
import { useSite } from "@/src/components/providers/SiteProvider";
import { localizeLevel, localizeSdgTitle } from "@/src/lib/i18n";
import { formatEditorialHeadline } from "@/src/lib/utils";
import {
  HairlineFigure,
  SCHOOL_FIGURE_MAP,
  SDG_FIGURE_MAP,
} from "@/src/components/ui/HairlineShowcase";
import {
  getAllPosts,
  getAllProgrammes,
  getAllSchools,
  getSiteContent,
  QUALIFICATION_LEVELS,
} from "@/src/lib/data";
import type { QualificationLevel } from "@/src/types/alfa";

const SDG_COLOR_VARS: Record<string, string> = {
  "quality-education": "var(--sdg-4)",
  "gender-equality": "var(--sdg-5)",
  "decent-work": "var(--sdg-8)",
  "reduced-inequalities": "var(--sdg-10)",
  "responsible-consumption": "var(--sdg-12)",
  partnerships: "var(--sdg-17)",
};

const PATHWAY_INTENSITY: Record<QualificationLevel, number> = {
  Foundation: 0.25,
  Diploma: 0.45,
  Bachelor: 0.65,
  Masters: 0.85,
  PhD: 1.0,
  SKM: 0.35,
  DKM: 0.55,
};

export function HomeView() {
  const { dict, href, locale } = useSite();
  const router = useRouter();
  const content = getSiteContent();
  const schools = getAllSchools();
  const programmes = getAllProgrammes();
  const posts = getAllPosts().slice(0, 4);

  const [quickQuery, setQuickQuery] = useState("");
  const [quickLevel, setQuickLevel] = useState("");
  const [applicantMode, setApplicantMode] = useState<"local" | "intl">("local");
  const [activePathway, setActivePathway] = useState<QualificationLevel>("Bachelor");
  const [kpiRevealed, setKpiRevealed] = useState(false);
  const mobileKpiRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = mobileKpiRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setKpiRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setKpiRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const heroStats = [
    { val: dict.stats.establishedVal, lbl: locale === "ms" ? "Ditubuhkan" : "Founded" },
    { val: dict.stats.programmesVal, lbl: dict.nav.programmes },
    { val: dict.stats.schoolsVal, lbl: dict.nav.schools },
    { val: "Jan · May · Sep", lbl: dict.programmes.intakes },
  ];

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (quickQuery.trim()) params.set("q", quickQuery.trim());
    if (quickLevel) params.set("level", quickLevel);
    const qs = params.toString();
    router.push(href(`/programmes${qs ? `?${qs}` : ""}`));
  };

  const pathwayProgrammes = useMemo(
    () => programmes.filter((p) => p.level === activePathway).slice(0, 6),
    [programmes, activePathway]
  );

  const topFourSchools = schools.slice(0, 4);
  const directoryFourSchools = schools.slice(4, 8);

  return (
    <div className="overflow-x-clip">
      {/* =================================================================== */}
      {/* EDITORIAL ARCHITECTURAL HERO (Mobile -> Tablet Studio -> Desktop)   */}
      {/* =================================================================== */}
      <section
        aria-label={locale === "ms" ? "Pengenalan Utama ALFA" : "ALFA Hero Overview"}
        className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 py-6 sm:px-6 md:grid-cols-12 md:items-center md:gap-x-6 md:gap-y-5 md:py-8 lg:gap-x-8 lg:gap-y-4 lg:py-6 xl:gap-x-10 xl:gap-y-6 xl:py-12">
          {/* Left Editorial Column (Mobile order-1 / Tablet 7-col / Desktop 6-col) */}
          <div className="contents lg:col-span-6 lg:order-1 lg:flex lg:flex-col lg:gap-5">
            {/* Headline + Subtitle + Direct Dual CTAs */}
            <div className="order-1 flex min-w-0 flex-col gap-3.5 md:col-span-7 lg:order-none lg:gap-4">
              <div className="alfa-eyebrow whitespace-nowrap lg:px-3 lg:py-1.5">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                <span>{dict.hero.badge}</span>
              </div>

              <h1 className="font-display text-[28px] font-semibold leading-[34px] tracking-[-0.015em] text-[var(--text-primary)] text-balance md:text-[38px] md:leading-[42px] lg:text-[42px] lg:leading-[46px] xl:text-[52px] xl:leading-[56px] xl:tracking-[-0.02em]">
                {dict.hero.title}
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] text-pretty sm:text-base xl:text-[17px] xl:leading-7">
                {dict.hero.subtitle}
              </p>

              {/* Direct Primary + Secondary CTA Hierarchy */}
              <div className="flex flex-wrap items-center gap-2.5 pt-0.5 sm:gap-3">
                <Link
                  href={href("/apply-now")}
                  className="alfa-btn-primary h-12 flex-1 gap-2 px-5 text-sm font-medium sm:flex-initial lg:px-6"
                >
                  <span>{dict.hero.ctaPrimary}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
                <Link
                  href={href("/programmes")}
                  className="alfa-btn-secondary h-12 flex-1 gap-2 px-4 text-sm font-medium sm:flex-initial lg:px-5"
                >
                  <span>{dict.hero.ctaSecondary}</span>
                </Link>
              </div>
            </div>

            {/* Instant Programme Search Bar with All Levels Selector */}
            <form
              onSubmit={handleQuickSearch}
              className="order-2 flex flex-row items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-1.5 sm:gap-2 sm:p-2 md:col-span-12 md:order-3 lg:order-none"
            >
              <div className="flex min-w-0 flex-1 items-center gap-2 px-2">
                <Search className="hidden h-4 w-4 shrink-0 text-[var(--light-outline)] sm:block" />
                <input
                  type="search"
                  enterKeyHint="search"
                  autoCapitalize="none"
                  autoCorrect="off"
                  value={quickQuery}
                  onChange={(e) => setQuickQuery(e.target.value)}
                  placeholder={dict.hero.searchPlaceholder}
                  className="h-11 w-full min-w-0 border-0 bg-transparent text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-0 lg:text-sm xl:text-base"
                />
              </div>
              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                <select
                  aria-label="Qualification level"
                  value={quickLevel}
                  onChange={(e) => setQuickLevel(e.target.value)}
                  className="h-11 max-w-[132px] rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 text-sm text-[var(--text-primary)] sm:max-w-none sm:px-2.5 sm:text-xs xl:px-3 xl:text-sm"
                >
                  <option value="">{dict.hero.allLevels}</option>
                  {QUALIFICATION_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {localizeLevel(lvl, locale)}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  aria-label={dict.hero.findProgramme}
                  className="alfa-press inline-flex h-11 shrink-0 items-center justify-center rounded-[var(--radius-btn)] bg-[var(--light-inverse-surface)] px-3.5 text-sm font-medium text-[var(--light-inverse-on-surface)] hover:bg-[var(--bg-ink-elevated)] sm:px-3.5 xl:px-5"
                >
                  <Search className="h-4 w-4 sm:hidden" />
                  <span className="hidden sm:inline">{dict.hero.findProgramme}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right Framed Architectural Campus Card + Integrated 50/50 Local/Intl Switcher */}
          <div className="order-3 min-w-0 md:col-span-5 md:order-2 lg:col-span-6 lg:order-2">
            <div className="alfa-surface-lg overflow-hidden bg-[var(--bg-surface)]">
              <figure className="flex flex-col">
                <div className="aspect-video w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] md:aspect-[4/3] lg:aspect-[16/10]">
                  <img
                    src={content.hero.campusImage || "/images/campus/campus-entrance.jpg"}
                    alt={dict.hero.campusCaption}
                    decoding="sync"
                    fetchPriority="high"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <figcaption className="alfa-caption border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5">
                  {dict.hero.campusCaption}
                </figcaption>
              </figure>

              {/* 50/50 Applicant Pathway Switcher attached seamlessly inside Campus Frame (Mobile + Desktop; Tablet renders dedicated twin dock below) */}
              <div className="bg-[var(--bg-surface-alt)] p-4 md:hidden lg:block">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div
                      role="group"
                      aria-label={locale === "ms" ? "Laluan pemohon" : "Applicant pathway"}
                      className="inline-flex w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 sm:w-auto"
                    >
                      {(["local", "intl"] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          aria-pressed={applicantMode === mode}
                          onClick={() => setApplicantMode(mode)}
                          className={`alfa-press min-h-[36px] flex-1 rounded-md px-3 text-xs font-medium sm:flex-initial ${
                            applicantMode === mode
                              ? mode === "local"
                                ? "bg-[var(--light-primary)] text-[var(--light-on-primary)]"
                                : "bg-[var(--light-tertiary)] text-[var(--light-on-tertiary)]"
                              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          {mode === "local" ? dict.hero.trackLocalTab : dict.hero.trackIntlTab}
                        </button>
                      ))}
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                      {applicantMode === "local" ? dict.hero.trackLocalDesc : dict.hero.trackIntlDesc}
                    </p>
                  </div>
                  <HairlineFigure
                    figure={applicantMode === "local" ? "settle" : "relay"}
                    surface="alt"
                    intensity={applicantMode === "local" ? 0.5 : 0.85}
                    label={applicantMode === "local" ? dict.hero.trackLocalTab : dict.hero.trackIntlTab}
                    className="hidden w-14 shrink-0 sm:block"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5 text-xs">
                  <span className="font-mono-code font-medium text-[var(--light-tertiary)]">
                    {dict.hero.intakeBadge}
                  </span>
                  <Link
                    href={href(
                      applicantMode === "local"
                        ? "/admissions/malaysian-students"
                        : "/admissions/international-students"
                    )}
                    className="inline-flex items-center gap-1 font-medium text-[var(--light-primary)] hover:underline"
                  >
                    <span>
                      {applicantMode === "local" ? dict.hero.trackLocalCta : dict.hero.trackIntlCta}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Dedicated Tablet Mode 50/50 Dual-Track Architectural Cards (768px–1023px ONLY) */}
          <div className="hidden grid-cols-2 gap-3.5 md:col-span-12 md:order-4 md:grid lg:hidden">
            <Link
              href={href("/admissions/malaysian-students")}
              className="alfa-surface alfa-press flex items-center justify-between gap-3 p-4 hover:border-[var(--light-primary)]"
            >
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--light-primary)]">
                  <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                  <span>{dict.hero.trackLocalTab}</span>
                </div>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {dict.hero.trackLocalDesc}
                </p>
              </div>
              <HairlineFigure
                figure="settle"
                surface="card"
                label={dict.hero.trackLocalTab}
                className="w-12 shrink-0"
              />
            </Link>

            <Link
              href={href("/admissions/international-students")}
              className="alfa-surface alfa-press flex items-center justify-between gap-3 p-4 hover:border-[var(--light-tertiary)]"
            >
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--light-tertiary)]">
                  <Globe2 className="h-3.5 w-3.5 shrink-0" />
                  <span>{dict.hero.trackIntlTab}</span>
                </div>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {dict.hero.trackIntlDesc}
                </p>
              </div>
              <HairlineFigure
                figure="relay"
                surface="card"
                label={dict.hero.trackIntlTab}
                className="w-12 shrink-0"
              />
            </Link>
          </div>

          {/* Desktop Bottom Institutional KPI Row (Above-the-fold anchor on lg+) */}
          <dl className="hidden grid-cols-[1fr_1fr_1fr_1.45fr] gap-4 border-t border-[var(--border-subtle)] pt-4 lg:col-span-12 lg:order-3 lg:grid">
            {heroStats.map((s) => (
              <div key={s.lbl} className="min-w-0">
                <dd className="font-display text-xl font-medium leading-tight text-[var(--light-primary)] tabular-nums whitespace-nowrap xl:text-[22px]">
                  {s.val}
                </dd>
                <dt className="mt-0.5 text-xs text-[var(--text-secondary)] sm:text-sm">
                  {s.lbl}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* =================================================================== */}
      {/* STITCH MOBILE COMPACT 2x2 TASK GRID (< 768px)                       */}
      {/* =================================================================== */}
      <section className="px-4 pt-5 md:hidden">
        <div className="grid grid-cols-2 gap-3">
          <Link
            href={href("/programmes")}
            className="alfa-surface flex min-h-[76px] flex-col justify-between p-4"
          >
            <span className="text-base font-medium text-[var(--text-primary)]">
              {dict.nav.programmes} (64)
            </span>
            <span className="text-xs text-[var(--text-secondary)]">
              {locale === "ms" ? "Asasi hingga PhD" : "Foundation to PhD"}
            </span>
          </Link>
          <Link
            href={href("/admissions/payment-methods")}
            className="alfa-surface flex min-h-[76px] flex-col justify-between p-4"
          >
            <span className="text-base font-medium text-[var(--light-tertiary)]">
              {locale === "ms" ? "Yuran & Billplz" : "Fees & Billplz"}
            </span>
            <span className="text-xs text-[var(--text-secondary)]">
              {locale === "ms" ? "Akaun Rasmi & PTPTN" : "Bank & PTPTN Info"}
            </span>
          </Link>
          <Link
            href={href("/admissions/international-students")}
            className="alfa-surface flex min-h-[76px] flex-col justify-between p-4"
          >
            <span className="text-base font-medium text-[var(--text-primary)]">
              EMGS Visa
            </span>
            <span className="text-xs text-[var(--text-secondary)]">
              {locale === "ms" ? "Panduan Antarabangsa" : "International Guide"}
            </span>
          </Link>
          <Link
            href={href("/contact-us")}
            className="alfa-surface flex min-h-[76px] flex-col justify-between p-4"
          >
            <span className="text-base font-medium text-[var(--text-primary)]">
              {dict.nav.contact}
            </span>
            <span className="text-xs text-[var(--text-secondary)]">
              USJ 1, Subang Jaya
            </span>
          </Link>
        </div>
      </section>

      {/* =================================================================== */}
      {/* STITCH FULL-BLEED CAMPUS SHOWCASE BAND (16:9 Mobile / 21:9 Desktop) */}
      {/* =================================================================== */}
      <section
        id="campus-life"
        className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface-alt)]"
      >
        <figure className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 sm:px-6 lg:py-8">
          <div className="aspect-video w-full overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:aspect-[21/9] lg:rounded-lg">
            <img
              src={content.hero.subangCampus || content.hero.buildingImage || "/images/campus/alfa-building.jpg"}
              alt="ALFA University College Subang Jaya campus studios and student spaces"
              className="h-full w-full object-cover object-center"
            />
          </div>
          <figcaption className="alfa-caption">
            {dict.sections.campusShowcaseSub}
          </figcaption>
        </figure>
      </section>

      {/* =================================================================== */}
      {/* SCROLL-REVEALED INSTITUTIONAL KPI BAND (Mobile & Tablet < 1024px)   */}
      {/* =================================================================== */}
      <section
        ref={mobileKpiRef}
        aria-label={locale === "ms" ? "Fakta Utama ALFA" : "ALFA Key Facts"}
        className={`alfa-kpi-reveal border-b border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-6 transition-[opacity,transform] duration-300 ease-[var(--ease-out)] sm:px-6 lg:hidden ${
          kpiRevealed ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-3 md:grid-cols-4">
          {heroStats.map((s) => (
            <div key={s.lbl} className="alfa-surface p-3.5">
              <dd className="font-display text-xl font-medium leading-tight text-[var(--light-primary)] tabular-nums whitespace-nowrap">
                {s.val}
              </dd>
              <dt className="mt-1 text-xs text-[var(--text-secondary)]">
                {s.lbl}
              </dt>
            </div>
          ))}
        </dl>
      </section>

      {/* =================================================================== */}
      {/* STITCH 8 ACADEMIC SCHOOLS: 4 PHOTO-LED CARDS + 4 DIRECTORY CARDS    */}
      {/* + MOBILE SINGLE-TAP NATIVE <details> ACCORDION                      */}
      {/* =================================================================== */}
      <section
        id="schools"
        className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] py-8 lg:py-12"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-semibold leading-8 text-[var(--text-primary)] lg:text-4xl lg:leading-[40px]">
                {dict.sections.schoolsTitle}
              </h2>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)] sm:text-base">
                {dict.sections.schoolsSubtitle}
              </p>
            </div>
            <Link
              href={href("/schools")}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--light-primary)] hover:underline"
            >
              <span>{dict.sections.viewAllSchools}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile Single-Tap School Accordions (Matches Stitch Mobile Spec) */}
          <div className="alfa-surface divide-y divide-[var(--border-subtle)] overflow-hidden lg:hidden">
            {schools.map((school) => (
              <details key={school.slug} className="group">
                <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-base font-medium text-[var(--text-primary)]">
                  <span className="line-clamp-1">{school.name}</span>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="font-mono-code text-xs text-[var(--light-primary)]">
                      {school.programmeCount}
                    </span>
                    <ChevronDown className="h-4 w-4 text-[var(--light-outline)] transition-transform group-open:rotate-180" />
                  </div>
                </summary>
                <div className="bg-[var(--bg-surface-alt)] px-4 pb-4 pt-2">
                  <p className="line-clamp-3 text-sm text-[var(--text-secondary)]">
                    {school.overview[0]}
                  </p>
                  <Link
                    href={href(`/schools/${school.slug}`)}
                    className="mt-2.5 inline-flex items-center gap-1 text-sm font-medium text-[var(--light-primary)]"
                  >
                    <span>{dict.sections.exploreSchool}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </details>
            ))}
          </div>

          {/* Desktop / Tablet: Top 4 Photo-Led Feature Cards (16:9) */}
          <div className="hidden grid-cols-1 gap-5 md:grid md:grid-cols-2 lg:grid-cols-4">
            {topFourSchools.map((school) => (
              <Link
                key={school.slug}
                href={href(`/schools/${school.slug}`)}
                className="alfa-surface alfa-card-hover flex flex-col overflow-hidden"
              >
                <div className="aspect-video w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface-alt)]">
                  {school.image && (
                    <img
                      src={school.image}
                      alt={school.name}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between gap-2 p-4">
                  <div>
                    <span className="alfa-caption font-mono-code">
                      USJ 1 Campus · {school.programmeCount} {dict.sections.coursesCount}
                    </span>
                    <h3 className="mt-1 text-base font-medium text-[var(--text-primary)]">
                      {school.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm text-[var(--text-secondary)]">
                      {school.overview[0]}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--light-primary)]">
                    <span>{dict.sections.exploreSchool}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Desktop / Tablet: Bottom 4 Structured Directory Cards */}
          <div className="hidden grid-cols-1 gap-4 md:grid md:grid-cols-2 lg:grid-cols-4">
            {directoryFourSchools.map((school) => (
              <Link
                key={school.slug}
                href={href(`/schools/${school.slug}`)}
                className="alfa-surface alfa-card-hover flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono-code text-xs text-[var(--light-tertiary)]">
                      {school.programmeCount} {dict.sections.coursesCount}
                    </span>
                    <HairlineFigure
                      figure={SCHOOL_FIGURE_MAP[school.slug] || "plot"}
                      surface="card"
                      label={school.name}
                      className="w-16 shrink-0"
                    />
                  </div>
                  <h3 className="mt-1 text-base font-medium text-[var(--text-primary)]">
                    {school.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-sm text-[var(--text-secondary)]">
                    {school.overview[0]}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[var(--light-primary)]">
                  <span>{dict.sections.exploreSchool}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* QUALIFICATION PATHWAYS EXPLORER (Structured Tabbed Catalogue)       */}
      {/* =================================================================== */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-center gap-4">
              <HairlineFigure
                figure="stack"
                surface="alt"
                intensity={PATHWAY_INTENSITY[activePathway] ?? 0.6}
                label={`${activePathway} qualification level`}
                className="hidden w-16 shrink-0 sm:block"
              />
              <div>
                <h2 className="font-display text-2xl font-semibold leading-8 text-[var(--text-primary)] lg:text-4xl lg:leading-[40px]">
                  {dict.sections.pathwaysTitle}
                </h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)] sm:text-base">
                  {dict.sections.pathwaysSubtitle}
                </p>
              </div>
            </div>
            <Link
              href={href("/programmes")}
              className="alfa-btn-primary h-10 gap-2 px-5 text-sm font-medium"
            >
              <span>{dict.sections.viewAllProgrammes}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {QUALIFICATION_LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setActivePathway(lvl)}
                className={`alfa-press min-h-[40px] rounded-lg px-4 py-1.5 text-sm font-medium ${
                  activePathway === lvl
                    ? "bg-[var(--light-primary)] text-[var(--light-on-primary)]"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--light-primary)]"
                }`}
              >
                {localizeLevel(lvl, locale)}
              </button>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
            {pathwayProgrammes.map((prog) => (
              <Link
                key={prog.slug}
                href={href(`/programmes/${prog.slug}`)}
                className="alfa-surface alfa-card-hover flex items-start justify-between gap-4 p-4 sm:p-5"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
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
                  <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                    {prog.schoolName}
                  </p>
                </div>
                <div className="shrink-0 text-right tabular-nums">
                  <div className="text-sm font-medium text-[var(--text-primary)]">
                    {prog.duration}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {prog.studyMode}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CAMPUS NEWS & UN SDG IMPACT HIGHLIGHTS                              */}
      {/* =================================================================== */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] py-8 lg:py-12">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
          {/* Campus News 4-Col Editorial Grid */}
          <div>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-semibold leading-8 text-[var(--text-primary)] lg:text-4xl lg:leading-[40px]">
                  {dict.sections.newsTitle}
                </h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)] sm:text-base">
                  {dict.sections.newsSubtitle}
                </p>
              </div>
              <Link
                href={href("/news")}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--light-primary)] hover:underline"
              >
                <span>{dict.sections.viewAllNews}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={href(`/news/${post.slug}`)}
                  className="alfa-surface alfa-card-hover flex items-center gap-3 overflow-hidden p-3 sm:flex-col sm:items-stretch sm:gap-0 sm:p-0"
                >
                  {post.image ? (
                    <div className="h-20 w-24 shrink-0 overflow-hidden rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] sm:h-auto sm:w-full sm:rounded-none sm:border-0 sm:border-b sm:aspect-video">
                      <img
                        src={post.image}
                        alt={formatEditorialHeadline(post.title)}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex h-20 w-24 shrink-0 items-center justify-center rounded bg-[var(--bg-surface-alt)] text-[var(--text-muted)] sm:h-auto sm:w-full sm:rounded-none sm:aspect-video">
                      <BookOpen className="h-7 w-7" />
                    </div>
                  )}
                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-1 sm:p-4">
                    <span className="font-mono-code text-xs text-[var(--light-primary)] tabular-nums">
                      {post.date}
                    </span>
                    <h3 className="line-clamp-2 text-base font-medium leading-snug text-[var(--text-primary)]">
                      {formatEditorialHeadline(post.title)}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* UN SDG Goals + University Partners */}
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex items-end justify-between gap-3">
                <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                  {dict.sections.sdgTitle}
                </h2>
                <Link
                  href={href("/sustainable-development-goals")}
                  className="shrink-0 text-xs font-medium text-[var(--light-primary)] hover:underline"
                >
                  {dict.nav.sdg}
                </Link>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {content.sdg.goals.map((goal) => (
                  <Link
                    key={goal.slug}
                    href={href(`/sustainable-development-goals/${goal.slug}`)}
                    className="alfa-surface alfa-card-hover flex flex-col justify-between p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className="inline-block rounded px-2 py-0.5 text-xs font-medium text-white"
                        style={{
                          backgroundColor:
                            SDG_COLOR_VARS[goal.slug] || "var(--light-primary)",
                        }}
                      >
                        {goal.code}
                      </span>
                      <HairlineFigure
                        figure={SDG_FIGURE_MAP[goal.slug] || "hub"}
                        surface="card"
                        label={goal.title}
                        className="w-12 shrink-0"
                      />
                    </div>
                    <h3 className="mt-2 text-sm font-medium text-[var(--text-primary)]">
                      {localizeSdgTitle(
                        goal.slug,
                        goal.title.replace(/^Goal \d+\s*/i, ""),
                        locale
                      )}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="flex items-end justify-between gap-3">
                <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                  {dict.sections.partnersTitle}
                </h2>
                <Link
                  href={href("/university-partners")}
                  className="shrink-0 text-xs font-medium text-[var(--light-primary)] hover:underline"
                >
                  {dict.sections.viewAllPartners}
                </Link>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
                {content.partners.slice(0, 8).map((partner) => (
                  <div
                    key={partner.logo}
                    className="alfa-surface flex h-20 items-center justify-center p-2.5"
                  >
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="max-h-11 w-auto object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* STITCH GOVERNANCE, ADMISSIONS & BILLPLZ TRUST BAND (3 Cards)        */}
      {/* =================================================================== */}
      <section className="bg-[var(--bg-surface-alt)] py-10 lg:py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 sm:px-6 md:grid-cols-3">
          <Link
            href={href("/admissions/payment-methods")}
            className="alfa-surface alfa-card-hover flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--light-tertiary)]">
                  <CreditCard className="h-4 w-4" />
                  <span>{dict.nav.paymentMethods}</span>
                </span>
                <HairlineFigure
                  figure="vault"
                  surface="card"
                  label="Official payment verification"
                  className="w-16 shrink-0"
                />
              </div>
              <h3 className="mt-2 text-lg font-medium text-[var(--text-primary)]">
                {dict.admissions.paymentTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {dict.admissions.billplzSub}
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--light-primary)]">
              <span>{dict.nav.financialAid} &amp; Billplz</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>

          <Link
            href={href("/admissions/international-students")}
            className="alfa-surface alfa-card-hover flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--light-primary)]">
                  <GraduationCap className="h-4 w-4" />
                  <span>{dict.nav.admissions}</span>
                </span>
                <HairlineFigure
                  figure="riffle"
                  surface="card"
                  label="Admissions requirement guides"
                  className="w-16 shrink-0"
                />
              </div>
              <h3 className="mt-2 text-lg font-medium text-[var(--text-primary)]">
                {dict.sections.localCardCta} &amp; {dict.sections.intlCardCta}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {dict.sections.intlCardDesc}
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--light-primary)]">
              <span>EMGS &amp; PTPTN Requirements</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>

          <Link
            href={href("/privacy-pdpa")}
            className="alfa-surface alfa-card-hover flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--light-tertiary)]">
                  <Globe2 className="h-4 w-4" />
                  <span>PDPA 2010 &amp; MQA</span>
                </span>
                <HairlineFigure
                  figure="cabinet"
                  surface="card"
                  label="PDPA 2010 protected student records"
                  className="w-16 shrink-0"
                />
              </div>
              <h3 className="mt-2 text-lg font-medium text-[var(--text-primary)]">
                {dict.footer.pdpaNotice}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {locale === "ms"
                  ? "Pematuhan Akta Perlindungan Data Peribadi 2010, keselamatan HTTP ketat dan pelaporan MQA/KPT rasmi."
                  : "Zero tracking scripts before consent, strict security headers, and full Malaysia PDPA 2010 data protection."}
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--light-primary)]">
              <span>{dict.nav.leadership}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
