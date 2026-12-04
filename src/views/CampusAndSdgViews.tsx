"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Globe2, Sparkles } from "lucide-react";
import { useSite } from "@/src/components/providers/SiteProvider";
import { getAllPosts, getSiteContent } from "@/src/lib/data";
import {
  HairlineFigure,
  SDG_FIGURE_MAP,
  type HairlineFigureKey,
} from "@/src/components/ui/HairlineShowcase";
import type { SdgGoal } from "@/src/types/alfa";

const FACILITY_FIGURES: HairlineFigureKey[] = [
  "exploded",
  "terminal",
  "terrain",
  "stack",
  "riffle",
  "hub",
];

const SDG_COLOR_VARS: Record<string, string> = {
  "quality-education": "var(--sdg-4)",
  "gender-equality": "var(--sdg-5)",
  "decent-work": "var(--sdg-8)",
  "reduced-inequalities": "var(--sdg-10)",
  "responsible-consumption": "var(--sdg-12)",
  partnerships: "var(--sdg-17)",
};

export function LifeAtAlfaView() {
  const { dict, href } = useSite();
  const content = getSiteContent();

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:py-10">
      <div className="max-w-3xl border-b border-[var(--border-subtle)] pb-6">
        <span className="alfa-eyebrow">
          USJ 1 Studios, Library &amp; Campus Facilities
        </span>
        <h1 className="mt-3 font-display text-[32px] font-semibold leading-[40px] text-[var(--text-primary)] lg:text-[44px] lg:leading-[48px]">
          {dict.nav.lifeAtAlfa}
        </h1>
        <p className="mt-2 text-base text-[var(--text-secondary)]">
          {dict.pages.lifeSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {content.lifeAtAlfa.facilities.map((fac, idx) => (
          <div key={fac.name} className="alfa-surface p-5">
            <div className="flex items-start justify-between gap-2">
              <span className="text-xs font-medium text-[var(--light-tertiary)]">
                {fac.category}
              </span>
              <HairlineFigure
                figure={FACILITY_FIGURES[idx % FACILITY_FIGURES.length]}
                surface="card"
                label={fac.name}
                className="w-12 shrink-0 sm:w-14"
              />
            </div>
            <h2 className="mt-1 text-base font-medium text-[var(--text-primary)]">
              {fac.name}
            </h2>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
        {content.lifeAtAlfa.gallery.map((img, i) => (
          <figure key={img} className="alfa-surface overflow-hidden">
            <div className="aspect-[3/2] w-full overflow-hidden border-b border-[var(--border-subtle)]">
              <img
                src={img}
                alt={`ALFA Campus Facility ${i + 1}`}
                className="h-full w-full object-cover"
                fetchPriority={i === 0 ? "high" : undefined}
                loading={i === 0 ? "eager" : "lazy"}
              />
            </div>
            <figcaption className="alfa-caption p-3.5 tabular-nums">
              Campus studio &amp; student space {i + 1}, USJ 1, Subang Jaya
            </figcaption>
          </figure>
        ))}
      </div>

      <div>
        <Link
          href={href("/contact-us")}
          className="alfa-btn-primary h-11 gap-2 px-6 text-sm font-medium"
        >
          <span>{dict.pages.bookTour}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

export function PilcView() {
  const { dict, href } = useSite();
  const content = getSiteContent();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
      <div className="alfa-surface-lg grid grid-cols-1 items-center gap-8 p-6 sm:p-8 lg:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-7">
          <div className="flex items-center justify-between gap-3">
            <div className="alfa-eyebrow">
              <Globe2 className="h-3.5 w-3.5" />
              <span>{dict.pages.pilcBadge}</span>
            </div>
            <HairlineFigure
              figure="branches"
              surface="card"
              label="PILC English immersion tracks"
              className="w-14 shrink-0"
            />
          </div>
          <h1 className="font-display text-[32px] font-semibold leading-[40px] text-[var(--text-primary)] lg:text-[44px] lg:leading-[48px]">
            {dict.nav.pilc}
          </h1>
          <div className="space-y-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {content.pilc.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="pt-2">
            <Link
              href={href("/admissions/international-students")}
              className="alfa-btn-primary h-11 gap-2 px-6 text-sm font-medium"
            >
              <span>{dict.nav.internationalStudents}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <div className="min-w-0 lg:col-span-5">
          {content.pilc.image && (
            <figure className="flex flex-col gap-2">
              <div className="aspect-video w-full overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)]">
                <img
                  src={content.pilc.image}
                  alt="PILC Language Center Students"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="alfa-caption">
                PILC English language immersion seminar, USJ 1, Subang Jaya
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    </div>
  );
}

export function SdgHubView() {
  const { dict, href } = useSite();
  const content = getSiteContent();

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:py-10">
      <div className="max-w-3xl border-b border-[var(--border-subtle)] pb-6">
        <div className="alfa-eyebrow">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{dict.pages.sdgBadge}</span>
        </div>
        <h1 className="mt-3 font-display text-[32px] font-semibold leading-[40px] text-[var(--text-primary)] lg:text-[44px] lg:leading-[48px]">
          {dict.nav.sdg}
        </h1>
        <div className="mt-3 space-y-2.5 text-base text-[var(--text-secondary)]">
          {content.sdg.overview.slice(0, 3).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {content.sdg.goals.map((goal) => (
          <Link
            key={goal.slug}
            href={href(`/sustainable-development-goals/${goal.slug}`)}
            className="alfa-surface alfa-card-hover flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <span
                  className="inline-block rounded px-2.5 py-1 text-xs font-medium text-white"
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
                  className="w-16 shrink-0"
                />
              </div>
              <h2 className="mt-3 font-display text-2xl font-semibold text-[var(--text-primary)]">
                {goal.title}
              </h2>
              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {goal.paragraphs[0]}
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--light-primary)]">
              <span>{dict.pages.readImpact}</span>
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function SdgGoalDetailView({ goal }: { goal: SdgGoal }) {
  const { dict, href } = useSite();
  const catSlug = goal.code.toLowerCase().replace(/\s+/g, "-");
  const relatedPosts = getAllPosts()
    .filter((p) => p.categorySlugs.includes(catSlug))
    .slice(0, 6);

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:py-10">
      <div>
        <Link
          href={href("/sustainable-development-goals")}
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--light-primary)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{dict.nav.sdg}</span>
        </Link>
        <div className="mt-4">
          <span
            className="inline-block rounded px-3 py-1 text-xs font-medium text-white"
            style={{
              backgroundColor:
                SDG_COLOR_VARS[goal.slug] || "var(--light-primary)",
            }}
          >
            {goal.code}
          </span>
          <h1 className="mt-3 font-display text-[32px] font-semibold leading-[40px] text-[var(--text-primary)] lg:text-[44px] lg:leading-[48px]">
            {goal.title}
          </h1>
        </div>
      </div>

      <div className="alfa-surface-lg space-y-3.5 p-6 text-base leading-relaxed text-[var(--text-secondary)] sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <p className="flex-1">{goal.paragraphs[0]}</p>
          <HairlineFigure
            figure={SDG_FIGURE_MAP[goal.slug] || "hub"}
            surface="card"
            play
            label={goal.title}
            className="hidden w-20 shrink-0 sm:block"
          />
        </div>
        {goal.paragraphs.slice(1).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      {relatedPosts.length > 0 && (
        <div>
          <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
            {dict.pages.relatedSdg} ({goal.code})
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {relatedPosts.map((post) => (
              <Link
                key={post.slug}
                href={href(`/news/${post.slug}`)}
                className="alfa-surface alfa-card-hover p-4"
              >
                <div className="font-mono-code text-xs text-[var(--light-primary)] tabular-nums">
                  {post.date}
                </div>
                <h3 className="mt-1 line-clamp-2 text-base font-medium text-[var(--text-primary)]">
                  {post.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm text-[var(--text-secondary)]">
                  {post.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
