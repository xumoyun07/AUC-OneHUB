"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Calendar } from "lucide-react";
import { useSite } from "@/src/components/providers/SiteProvider";
import { getAllPosts } from "@/src/lib/data";
import { formatEditorialHeadline } from "@/src/lib/utils";
import { HairlineFigure } from "@/src/components/ui/HairlineShowcase";
import type { NewsPost } from "@/src/types/alfa";

export function NewsIndexView() {
  const { dict, href, locale } = useSite();
  const posts = useMemo(() => getAllPosts(), []);
  const [filter, setFilter] = useState("all");
  const [limit, setLimit] = useState(12);

  const filtered = useMemo(() => {
    if (filter === "all") return posts;
    if (filter === "sdg") {
      return posts.filter((p) =>
        p.categorySlugs.some((c) => c.startsWith("sdg"))
      );
    }
    return posts.filter((p) => p.categorySlugs.includes(filter));
  }, [posts, filter]);

  const leadPost = filtered[0];
  const gridPosts = filtered.slice(1, limit + 1);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:py-10">
      {/* Stitch Featured Lead Story Hero */}
      {leadPost && (
        <Link
          href={href(`/news/${leadPost.slug}`)}
          className="alfa-surface-lg alfa-card-hover grid grid-cols-1 items-center gap-8 p-5 sm:p-8 lg:grid-cols-12"
        >
          <figure className="flex flex-col gap-2 lg:col-span-7">
            <div className="aspect-video w-full overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)]">
              {leadPost.image ? (
                <img
                  src={leadPost.image}
                  alt={leadPost.title}
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-[var(--text-muted)]">
                  <BookOpen className="h-10 w-10" />
                </div>
              )}
            </div>
            <figcaption className="alfa-caption">
              ALFA University College campus update · Subang Jaya
            </figcaption>
          </figure>

          <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="alfa-eyebrow font-sans">
                {locale === "ms" ? "Kampus & Studio" : "Campus & Studios"}
              </span>
              <span className="font-mono-code text-xs text-[var(--text-secondary)] tabular-nums">
                {leadPost.date}
              </span>
            </div>
            <h1 className="font-display text-[28px] font-semibold leading-[36px] text-[var(--text-primary)] lg:text-4xl lg:leading-[40px]">
              {formatEditorialHeadline(leadPost.title)}
            </h1>
            <p className="line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {leadPost.excerpt}
            </p>
            <div className="flex items-center justify-between pt-1 text-xs font-medium text-[var(--light-primary)]">
              <span>
                {locale === "ms"
                  ? `Arkib: ${posts.length} artikel diterbitkan`
                  : `Archive: ${posts.length} published articles`}
              </span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </Link>
      )}

      {/* Editorial Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label={locale === "ms" ? "Kategori berita" : "News categories"}
        >
          {[
            { id: "all", label: `${dict.pages.allUpdates} (${posts.length})` },
            { id: "news", label: dict.nav.news },
            { id: "events", label: locale === "ms" ? "Acara" : "Events" },
            { id: "highlights", label: locale === "ms" ? "Sorotan" : "Highlights" },
            { id: "sdg", label: locale === "ms" ? "Impak SDG" : "SDG Impact" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilter(tab.id);
                setLimit(12);
              }}
              className={`min-h-[36px] rounded-lg px-4 py-1.5 text-xs font-medium transition-colors ${
                filter === tab.id
                  ? "bg-[var(--light-primary)] text-[var(--light-on-primary)]"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--light-primary)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <span className="text-xs text-[var(--text-secondary)]">
          16:9 editorial thumbnails · Factual captions
        </span>
      </div>

      {/* MOBILE COMPACT THUMBNAIL LIST */}
      <div className="alfa-surface divide-y divide-[var(--border-subtle)] overflow-hidden md:hidden">
        {gridPosts.map((post, idx) => (
          <Link
            key={post.slug}
            href={href(`/news/${post.slug}`)}
            className="flex min-w-0 items-center gap-3.5 p-3.5"
          >
            {post.image ? (
              <img
                src={post.image}
                alt={formatEditorialHeadline(post.title)}
                className="h-20 w-24 shrink-0 rounded border border-[var(--border-subtle)] object-cover"
                fetchPriority={idx === 0 ? "high" : undefined}
              />
            ) : (
              <div className="flex h-20 w-24 shrink-0 items-center justify-center rounded bg-[var(--bg-surface-alt)] text-[var(--text-muted)]">
                <BookOpen className="h-6 w-6" />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="font-mono-code text-xs text-[var(--light-primary)] tabular-nums">
                {post.date}
              </div>
              <h2 className="mt-0.5 line-clamp-2 text-sm font-medium leading-snug text-[var(--text-primary)]">
                {formatEditorialHeadline(post.title)}
              </h2>
            </div>
          </Link>
        ))}
      </div>

      {/* DESKTOP 4-COLUMN EDITORIAL NEWS GRID (Stitch NewsEventsDesktop) */}
      <div className="hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-4">
        {gridPosts.map((post) => (
          <Link
            key={post.slug}
            href={href(`/news/${post.slug}`)}
            className="alfa-surface alfa-card-hover flex flex-col overflow-hidden"
          >
            {post.image ? (
              <div className="aspect-video overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface-alt)]">
                <img
                  src={post.image}
                  alt={formatEditorialHeadline(post.title)}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div className="flex aspect-video items-center justify-center border-b border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] text-[var(--text-muted)]">
                <BookOpen className="h-8 w-8" />
              </div>
            )}
            <div className="flex flex-1 flex-col justify-between gap-2 p-4">
              <div>
                <span className="alfa-caption font-mono-code">
                  USJ 1, Subang Jaya
                </span>
                <h2 className="mt-1 line-clamp-2 text-base font-medium leading-snug text-[var(--text-primary)]">
                  {formatEditorialHeadline(post.title)}
                </h2>
              </div>
              <div className="flex items-center gap-1.5 font-mono-code text-xs text-[var(--light-primary)] tabular-nums">
                <Calendar className="h-3.5 w-3.5" />
                <span>{post.date}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length > limit + 1 && (
        <div className="pt-2 text-center">
          <button
            type="button"
            onClick={() => setLimit((prev) => prev + 12)}
            className="alfa-btn-secondary h-11 px-6 text-sm"
          >
            {dict.pages.loadMore} ({filtered.length - (limit + 1)} {dict.pages.remaining})
          </button>
        </div>
      )}
    </div>
  );
}

export function NewsDetailView({ post }: { post: NewsPost }) {
  const { dict, href } = useSite();

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-10">
      <Link
        href={href("/news")}
        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--light-primary)]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{dict.sections.viewAllNews}</span>
      </Link>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="font-mono-code text-xs text-[var(--light-primary)] tabular-nums">
          {post.date}
        </span>
        {post.categories.slice(0, 3).map((c) => (
          <span
            key={c}
            className="rounded-md bg-[var(--light-tertiary-container)] px-2.5 py-0.5 text-xs text-[var(--light-on-tertiary-container)]"
          >
            {c}
          </span>
        ))}
      </div>

      <h1 className="mt-3 font-display text-[32px] font-semibold leading-[40px] text-[var(--text-primary)] lg:text-[44px] lg:leading-[48px]">
        {formatEditorialHeadline(post.title)}
      </h1>

      {post.image && (
        <figure className="mt-6 flex flex-col gap-2">
          <div className="overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <img
              src={post.image}
              alt={formatEditorialHeadline(post.title)}
              className="max-h-[440px] w-full object-cover"
            />
          </div>
          <figcaption className="alfa-caption">
            {formatEditorialHeadline(post.title)} — Subang Jaya campus archive
          </figcaption>
        </figure>
      )}

      <div className="alfa-surface-lg mt-6 space-y-4 p-6 text-base leading-relaxed text-[var(--text-secondary)] sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <p className="flex-1">{post.paragraphs[0]}</p>
          <HairlineFigure
            figure="riffle"
            surface="card"
            label="ALFA news article archive"
            className="hidden w-14 shrink-0 sm:block"
          />
        </div>
        {post.paragraphs.slice(1).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </article>
  );
}
