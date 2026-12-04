"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, ChevronDown, ExternalLink, ShieldCheck } from "lucide-react";
import { useSite } from "@/src/components/providers/SiteProvider";
import { getAllPosts, getSiteContent } from "@/src/lib/data";
import { HairlineFigure } from "@/src/components/ui/HairlineShowcase";

export function AboutAlfaView() {
  const { dict, href, locale } = useSite();
  const content = getSiteContent();
  const [storyExpanded, setStoryExpanded] = useState(false);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:py-10">
      <section className="alfa-surface-lg grid grid-cols-1 items-center gap-8 p-6 sm:p-8 lg:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-6">
          <span className="alfa-eyebrow">
            {dict.pages.establishedBadge} · {content.brand.kptCode}
          </span>
          <h1 className="font-display text-[32px] font-semibold leading-[40px] text-[var(--text-primary)] lg:text-[44px] lg:leading-[48px]">
            {dict.nav.about}
          </h1>
          <p className="text-base leading-relaxed text-[var(--text-secondary)]">
            {dict.pages.aboutSubtitle}
          </p>

          <div className="grid grid-cols-3 gap-2.5 pt-1 lg:hidden">
            {[
              { yr: "1999", desc: locale === "ms" ? "Ditubuhkan" : "Founded" },
              { yr: "2009", desc: "ALFA College" },
              { yr: "2015", desc: "ISO Quality" },
            ].map((m) => (
              <div key={m.yr} className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-3 text-center">
                <div className="font-display text-xl font-medium text-[var(--light-primary)] tabular-nums">
                  {m.yr}
                </div>
                <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  {m.desc}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href={href("/leadership-governance")}
              className="alfa-btn-primary h-11 gap-2 px-5 text-sm font-medium"
            >
              <span>{dict.nav.leadership}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={href("/programmes")}
              className="alfa-btn-secondary h-11 px-5 text-sm"
            >
              {dict.nav.programmes}
            </Link>
          </div>
        </div>

        <figure className="flex min-w-0 flex-col gap-2 lg:col-span-6">
          <div className="aspect-video w-full overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)]">
            <img
              src={content.about.subangCampus || content.about.buildingImage || "/images/campus/alfa-building.jpg"}
              alt="ALFA University College campus building in USJ 1, Subang Jaya"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="alfa-caption">
            ALFA University College main campus, USJ 1, Subang Jaya
          </figcaption>
        </figure>
      </section>

      {content.brand.logos.theImpact && (
        <div className="alfa-surface flex flex-wrap items-center justify-between gap-4 p-5">
          <div className="flex items-center gap-4">
            <img
              src={content.brand.logos.theImpact}
              alt="Times Higher Education"
              className="h-9 w-auto object-contain"
            />
            <div>
              <div className="text-sm font-medium text-[var(--text-primary)]">
                {dict.hero.theRecognised}
              </div>
              <div className="font-mono-code text-xs text-[var(--text-secondary)]">
                {content.brand.kptCode}
              </div>
            </div>
          </div>
          <Link
            href={href("/sustainable-development-goals")}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--light-primary)] hover:underline"
          >
            <span>{dict.nav.sdg}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}

      {/* Institutional Story */}
      <div className="alfa-surface-lg p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-3.5 text-base leading-relaxed text-[var(--text-secondary)]">
            {content.about.paragraphs
              .slice(0, storyExpanded ? content.about.paragraphs.length : 2)
              .map((p, i) => (
                <p key={i} className={i >= 2 && !storyExpanded ? "hidden lg:block" : ""}>
                  {p}
                </p>
              ))}
            {content.about.paragraphs.slice(2).map((p, i) => (
              <p key={`more-${i}`} className="hidden lg:block">
                {p}
              </p>
            ))}
          </div>
          <HairlineFigure
            figure="relay"
            surface="card"
            label="ALFA institutional timeline since 1999"
            className="hidden w-16 shrink-0 sm:block"
          />
        </div>
        <button
          type="button"
          onClick={() => setStoryExpanded(!storyExpanded)}
          className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[var(--light-primary)] lg:hidden"
        >
          <span>
            {storyExpanded
              ? locale === "ms"
                ? "Tutup Profil Penuh"
                : "Show Less"
              : locale === "ms"
              ? "Baca Sejarah Penuh ALFA"
              : "Read Full Institutional Profile"}
          </span>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${storyExpanded ? "rotate-180" : ""}`}
          />
        </button>
      </div>
    </div>
  );
}

export function LeadershipGovernanceView() {
  const { dict, locale } = useSite();
  const content = getSiteContent();
  const executives = content.leadership.executives;
  const [activeId, setActiveId] = useState(executives[0]?.id || "chairman");
  const [expandedMsg, setExpandedMsg] = useState(false);

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (hash && executives.some((e) => e.id === hash)) {
      setActiveId(hash);
    }
  }, [executives]);

  const activeExec = executives.find((e) => e.id === activeId) || executives[0];

  const shortRoleLabel = (id: string) => {
    if (id === "chairman") return locale === "ms" ? "Pengerusi" : "Chairman";
    if (id === "managing-director") return locale === "ms" ? "Pengarah Urusan" : "Managing Dir.";
    return locale === "ms" ? "Naib Canselor" : "Vice-Chancellor";
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:py-10">
      <div className="max-w-3xl border-b border-[var(--border-subtle)] pb-6">
        <span className="alfa-eyebrow">
          MOHE Reg: {content.brand.kptCode} · ISO Certified
        </span>
        <h1 className="mt-3 font-display text-[32px] font-semibold leading-[40px] text-[var(--text-primary)] lg:text-[44px] lg:leading-[48px]">
          {dict.nav.leadership}
        </h1>
        <p className="mt-2 text-base text-[var(--text-secondary)]">
          {dict.pages.leadershipSubtitle}
        </p>
      </div>

      {/* MOBILE SEGMENTED SWITCHER */}
      <div className="grid grid-cols-3 gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-1 lg:hidden">
        {executives.map((exec) => (
          <button
            key={exec.id}
            type="button"
            onClick={() => {
              setActiveId(exec.id);
              setExpandedMsg(false);
            }}
            className={`min-h-[44px] rounded px-2 py-2 text-xs font-medium leading-tight transition-colors ${
              activeId === exec.id
                ? "bg-[var(--light-primary)] text-[var(--light-on-primary)]"
                : "text-[var(--text-secondary)]"
            }`}
          >
            {shortRoleLabel(exec.id)}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Desktop Rail */}
        <div className="hidden min-w-0 space-y-2.5 lg:col-span-4 lg:block">
          {executives.map((exec) => (
            <button
              key={exec.id}
              id={exec.id}
              type="button"
              onClick={() => setActiveId(exec.id)}
              className={`flex w-full scroll-mt-24 items-center gap-3.5 rounded-md border p-3.5 text-left transition-colors ${
                activeId === exec.id
                  ? "border-[var(--light-primary)] bg-[var(--bg-surface)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] hover:bg-[var(--bg-surface)]"
              }`}
            >
              {exec.image && (
                <img
                  src={exec.image}
                  alt={exec.name}
                  className="h-14 w-14 shrink-0 rounded border border-[var(--border-subtle)] object-cover"
                />
              )}
              <div className="min-w-0 flex-1">
                <div className="text-xs text-[var(--light-tertiary)]">
                  {exec.role}
                </div>
                <div className="truncate text-sm font-medium text-[var(--text-primary)]">
                  {exec.name}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Executive Welcome Card */}
        <div className="min-w-0 lg:col-span-8">
          {activeExec && (
            <div className="alfa-surface-lg p-5 sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
                <div className="flex min-w-0 items-center gap-4">
                  {activeExec.image && (
                    <img
                      src={activeExec.image}
                      alt={activeExec.name}
                      className="h-16 w-16 shrink-0 rounded-md border border-[var(--border-subtle)] object-cover sm:h-20 sm:w-20"
                    />
                  )}
                  <div className="min-w-0">
                    <span className="alfa-eyebrow font-sans">
                      {dict.pages.welcomePrefix}: {activeExec.role}
                    </span>
                    <h2 className="mt-2 font-display text-2xl font-semibold leading-tight text-[var(--text-primary)] sm:text-3xl">
                      {activeExec.name}
                    </h2>
                  </div>
                </div>
                <HairlineFigure
                  figure="cabinet"
                  surface="card"
                  intensity={
                    activeId === "chairman"
                      ? 0.35
                      : activeId === "managing-director"
                      ? 0.65
                      : 0.95
                  }
                  label={`${activeExec.role} governance statement`}
                  className="hidden w-14 shrink-0 sm:block"
                />
              </div>

              <div className="mt-5 space-y-3.5 text-base leading-relaxed text-[var(--text-secondary)]">
                {activeExec.message.map((para, idx) => (
                  <p
                    key={idx}
                    className={idx >= 2 && !expandedMsg ? "hidden lg:block" : ""}
                  >
                    {para}
                  </p>
                ))}
              </div>

              {activeExec.message.length > 2 && (
                <button
                  type="button"
                  onClick={() => setExpandedMsg(!expandedMsg)}
                  className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[var(--light-primary)] lg:hidden"
                >
                  <span>
                    {expandedMsg
                      ? locale === "ms"
                        ? "Ringkaskan Perutusan"
                        : "Show Less"
                      : locale === "ms"
                      ? `Baca Perutusan Penuh (${activeExec.message.length} perenggan)`
                      : `Read Full Message (${activeExec.message.length} paragraphs)`}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      expandedMsg ? "rotate-180" : ""
                    }`}
                  />
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Board of Governors — Stitch 1:1 Portraits */}
      <div className="space-y-4">
        <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)] lg:text-3xl">
          {dict.pages.boardTitle}
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {content.leadership.board.map((member) => (
            <figure key={member.name} className="alfa-surface flex flex-col gap-2.5 p-3">
              {member.image && (
                <div className="aspect-square w-full overflow-hidden rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)]">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
              )}
              <figcaption className="flex flex-col">
                <span className="text-sm font-medium text-[var(--text-primary)]">
                  {member.name}
                </span>
                <span className="alfa-caption mt-0.5">
                  {member.role}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}

export function UniversityPartnersView() {
  const { dict } = useSite();
  const content = getSiteContent();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
      <div className="flex items-center justify-between gap-8 border-b border-[var(--border-subtle)] pb-6">
        <div className="max-w-3xl">
          <span className="alfa-eyebrow">
            Malaysia · Australia · United Kingdom · New Zealand
          </span>
          <h1 className="mt-3 font-display text-[32px] font-semibold leading-[40px] text-[var(--text-primary)] lg:text-[44px] lg:leading-[48px]">
            {dict.nav.partners}
          </h1>
          <p className="mt-2 text-base text-[var(--text-secondary)]">
            {dict.sections.partnersSubtitle}
          </p>
        </div>
        <HairlineFigure
          figure="hub"
          surface="page"
          play
          label="Global articulation hub"
          className="hidden w-36 shrink-0 md:block"
        />
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {content.partners.map((p) => (
          <div
            key={p.logo}
            className="alfa-surface flex flex-col items-center justify-center p-4 text-center"
          >
            <img
              src={p.logo}
              alt={p.name}
              className="h-14 w-auto object-contain sm:h-16"
              loading="lazy"
            />
            <span className="mt-3 line-clamp-2 text-xs text-[var(--text-secondary)]">
              {p.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LifelongLearningView() {
  const { dict } = useSite();
  const content = getSiteContent();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-10">
      <div className="alfa-eyebrow">
        <ShieldCheck className="h-3.5 w-3.5" />
        <span>{dict.pages.lifelongBadge}</span>
      </div>
      <h1 className="mt-3 font-display text-[32px] font-semibold leading-[40px] text-[var(--text-primary)] lg:text-[44px] lg:leading-[48px]">
        {dict.nav.lifelong}
      </h1>

      <div className="alfa-surface-lg mt-6 space-y-4 p-6 text-base leading-relaxed text-[var(--text-secondary)] sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <p className="flex-1">{content.lifelongLearning[0]}</p>
          <HairlineFigure
            figure="branches"
            surface="card"
            label="APEL experiential learning pathway"
            className="hidden w-16 shrink-0 sm:block"
          />
        </div>
        {content.lifelongLearning.slice(1).map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
        <div className="border-t border-[var(--border-subtle)] pt-4">
          <a
            href="https://apel.alfa.edu.my/"
            target="_blank"
            rel="noopener noreferrer"
            className="alfa-btn-primary h-11 gap-2 px-5 text-sm font-medium"
          >
            <span>{dict.pages.visitApel}</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function CareerView() {
  const { dict, href } = useSite();
  const content = getSiteContent();
  const careerPosts = getAllPosts().filter((p) =>
    p.categorySlugs.includes("career")
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
      <div className="max-w-3xl border-b border-[var(--border-subtle)] pb-6">
        <h1 className="font-display text-[32px] font-semibold leading-[40px] text-[var(--text-primary)] lg:text-[44px] lg:leading-[48px]">
          {dict.nav.career}
        </h1>
        <p className="mt-2 text-base text-[var(--text-secondary)]">
          {dict.pages.careerSubtitle}
        </p>
      </div>

      {content.career.length > 0 && (
        <div className="alfa-surface mt-6 space-y-3 p-6 text-base leading-relaxed text-[var(--text-secondary)]">
          {content.career.slice(0, 6).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      )}

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {careerPosts.map((post) => (
          <Link
            key={post.slug}
            href={href(`/news/${post.slug}`)}
            className="alfa-surface alfa-card-hover flex items-start justify-between gap-4 p-5"
          >
            <div className="min-w-0">
              <span className="inline-flex items-center gap-1.5 font-mono-code text-xs text-[var(--light-primary)]">
                <Briefcase className="h-3.5 w-3.5" />
                <span>{post.date}</span>
              </span>
              <h2 className="mt-1.5 text-base font-medium text-[var(--text-primary)]">
                {post.title}
              </h2>
              <p className="mt-1 line-clamp-2 text-sm text-[var(--text-secondary)]">
                {post.excerpt}
              </p>
            </div>
            <HairlineFigure
              figure="format"
              surface="card"
              label={post.title}
              className="w-12 shrink-0"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
