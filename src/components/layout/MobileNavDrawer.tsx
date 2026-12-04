"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  ChevronDown,
  ChevronRight,
  Compass,
  CreditCard,
  ExternalLink,
  Globe2,
  GraduationCap,
  Landmark,
  MapPin,
  Newspaper,
  Phone,
  Search,
  ShieldCheck,
  Wallet,
  X,
} from "lucide-react";
import { useSite } from "@/src/components/providers/SiteProvider";
import { getAllPosts, getAllSchools, getSiteContent } from "@/src/lib/data";

type DrawerGroup = "schools" | "campus" | "governance" | null;

interface DrawerAccordionItem {
  label: string;
  to: string;
  badgeText?: string | number;
}

interface DrawerAccordionProps {
  groupId: Exclude<DrawerGroup, null>;
  icon: React.ReactNode;
  label: string;
  countBadge: number;
  countClassName: string;
  isExpanded: boolean;
  hasActiveChild: boolean;
  onToggle: () => void;
  topAction?: DrawerAccordionItem;
  items: DrawerAccordionItem[];
  isActive: (path: string) => boolean;
  href: (path: string) => string;
  onClose: () => void;
}

function DrawerAccordion({
  icon,
  label,
  countBadge,
  countClassName,
  isExpanded,
  hasActiveChild,
  onToggle,
  topAction,
  items,
  isActive,
  href,
  onClose,
}: DrawerAccordionProps) {
  return (
    <div>
      <button
        type="button"
        aria-expanded={isExpanded}
        onClick={onToggle}
        className={`flex min-h-[48px] w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm transition-colors ${
          hasActiveChild
            ? "border-l-[3px] border-l-[var(--light-primary)] bg-[var(--light-secondary-container)]/60 font-medium text-[var(--light-primary)]"
            : "text-[var(--text-primary)]"
        }`}
      >
        <span className="flex min-w-0 items-center gap-3">
          {icon}
          <span className="truncate">{label}</span>
        </span>
        <span className="flex shrink-0 items-center gap-2">
          <span
            className={`rounded-md px-2 py-0.5 font-mono-code text-xs font-medium ${countClassName}`}
          >
            {countBadge}
          </span>
          <ChevronDown
            className={`h-4 w-4 text-[var(--light-outline)] transition-transform duration-150 ${
              isExpanded ? "rotate-180" : ""
            }`}
          />
        </span>
      </button>

      {isExpanded && (
        <div className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-3 py-1">
          {topAction && (
            <Link
              href={href(topAction.to)}
              onClick={onClose}
              className="flex min-h-[44px] items-center justify-between px-2.5 py-2 text-xs font-medium text-[var(--light-primary)] hover:bg-[var(--bg-surface)]"
            >
              <span>{topAction.label}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
          {items.map((item) => (
            <Link
              key={item.to}
              href={href(item.to)}
              onClick={onClose}
              className={`flex min-h-[44px] items-center justify-between gap-2 px-2.5 py-2 text-xs ${
                isActive(item.to)
                  ? "font-medium text-[var(--light-primary)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span className="truncate">{item.label}</span>
              {item.badgeText !== undefined ? (
                <span className="shrink-0 font-mono-code text-xs font-medium text-[var(--light-primary)]">
                  {item.badgeText}
                </span>
              ) : (
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[var(--light-outline)]" />
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

const PORTALS = [
  { label: "APEL Center", url: "https://apel.alfa.edu.my/" },
  { label: "Research RMC", url: "https://rmc.alfa.edu.my/" },
  { label: "MyClass LMS", url: "https://myclass.alfa.edu.my/" },
] as const;

interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  normalizedPath: string;
}

export function MobileNavDrawer({
  isOpen,
  onClose,
  normalizedPath,
}: MobileNavDrawerProps) {
  const { locale, setLocale, dict, href, setSearchOpen } = useSite();
  const content = getSiteContent();
  const schools = getAllSchools();
  const postCount = getAllPosts().length;

  const [expanded, setExpanded] = useState<DrawerGroup>(null);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const mq = window.matchMedia("(min-width: 1024px)");
    const onResizeDesktop = (e: MediaQueryListEvent) => {
      if (e.matches) onClose();
    };
    mq.addEventListener("change", onResizeDesktop);

    if (normalizedPath.startsWith("/schools")) {
      setExpanded("schools");
    } else if (
      normalizedPath === "/life-at-alfa" ||
      normalizedPath === "/pilc-language-center" ||
      normalizedPath.startsWith("/sustainable-development-goals")
    ) {
      setExpanded("campus");
    } else if (
      normalizedPath === "/leadership-governance" ||
      normalizedPath === "/about-alfa" ||
      normalizedPath === "/university-partners" ||
      normalizedPath === "/lifelong-learning-access-policy" ||
      normalizedPath === "/career"
    ) {
      setExpanded("governance");
    } else {
      setExpanded(null);
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      mq.removeEventListener("change", onResizeDesktop);
    };
  }, [isOpen, normalizedPath, onClose]);

  if (!isOpen) return null;

  const isActive = (prefix: string) =>
    prefix === "/"
      ? normalizedPath === "/"
      : normalizedPath === prefix || normalizedPath.startsWith(`${prefix}/`);

  const toggleGroup = (group: Exclude<DrawerGroup, null>) => {
    setExpanded((prev) => (prev === group ? null : group));
  };

  const openSearchFromDrawer = () => {
    onClose();
    setSearchOpen(true);
  };

  const schoolItems: DrawerAccordionItem[] = schools.map((s) => ({
    label: s.name,
    to: `/schools/${s.slug}`,
    badgeText: s.programmeCount,
  }));

  const campusItems: DrawerAccordionItem[] = [
    { label: dict.nav.lifeAtAlfa, to: "/life-at-alfa" },
    { label: dict.nav.pilc, to: "/pilc-language-center" },
    { label: dict.nav.sdg, to: "/sustainable-development-goals" },
  ];

  const governanceItems: DrawerAccordionItem[] = [
    { label: dict.nav.leadership, to: "/leadership-governance" },
    { label: dict.nav.about, to: "/about-alfa" },
    { label: dict.nav.partners, to: "/university-partners" },
    { label: dict.nav.lifelong, to: "/lifelong-learning-access-policy" },
    { label: dict.nav.career, to: "/career" },
  ];

  const rowClass = (active: boolean) =>
    `flex min-h-[48px] items-center justify-between gap-3 px-4 py-3 text-sm transition-colors ${
      active
        ? "border-l-[3px] border-l-[var(--light-primary)] bg-[var(--light-secondary-container)]/60 font-medium text-[var(--light-primary)]"
        : "text-[var(--text-primary)] hover:bg-[var(--bg-surface-alt)]"
    }`;

  return (
    <div
      className="mobile-drawer-enter fixed inset-0 z-50 flex h-dvh flex-col bg-[var(--bg-page)] lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      {/* Band 1: Stitch Charcoal Campus Strip + Compact EN | BM Switch */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[var(--light-inverse-surface)] px-4 py-2 text-[var(--light-inverse-on-surface)]">
        <span className="truncate font-mono-code text-xs text-[var(--text-on-ink-muted)]">
          DKU047(B) · USJ 1, Subang Jaya
        </span>
        <div
          className="inline-flex shrink-0 items-center rounded bg-white/10 p-0.5"
          role="group"
          aria-label="Language switcher"
        >
          {(["en", "ms"] as const).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setLocale(code)}
              className={`alfa-press min-h-[28px] rounded px-2.5 text-xs font-medium ${
                locale === code
                  ? "bg-[var(--light-primary)] text-[var(--light-on-primary)]"
                  : "text-[var(--text-on-ink-muted)] hover:text-white"
              }`}
            >
              {code === "ms" ? "BM" : "EN"}
            </button>
          ))}
        </div>
      </div>

      {/* Band 2: White Drawer Bar + 1-Tap Search Trigger */}
      <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 pb-3 pt-1">
        <div className="flex h-12 items-center justify-between">
          <Link
            href={href("/")}
            onClick={onClose}
            className="flex shrink-0 items-center"
            aria-label="ALFA University College Home"
          >
            <img
              src={content.brand.logos.dark}
              alt="ALFA University College"
              width={96}
              height={36}
              className="h-8 w-auto object-contain"
            />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label={dict.nav.close}
            className="alfa-press flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-3.5 text-xs font-medium text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
            <span>{dict.nav.close}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={openSearchFromDrawer}
          className="alfa-press mt-1 flex h-11 w-full items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-3.5 text-left text-sm text-[var(--text-muted)]"
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <Search className="h-4 w-4 shrink-0 text-[var(--light-primary)]" />
            <span className="truncate">{dict.nav.searchQuickPlaceholder}</span>
          </span>
          <ChevronRight className="h-4 w-4 shrink-0 text-[var(--light-outline)]" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-4 py-4">
        {/* Band 3: Admissions & Funding Cluster */}
        <section aria-label={dict.nav.admissionsQuick}>
          <p className="mb-2 text-xs font-medium text-[var(--light-tertiary)]">
            {dict.nav.admissionsQuick}
          </p>

          <div className="grid grid-cols-2 gap-2.5">
            <Link
              href={href("/admissions/malaysian-students")}
              onClick={onClose}
              className={`alfa-surface flex min-h-[80px] flex-col justify-between p-3.5 transition-colors ${
                isActive("/admissions/malaysian-students")
                  ? "border-[var(--light-primary)] bg-[var(--light-secondary-container)]/50"
                  : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--light-on-primary-container)] text-[var(--light-primary)]">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <ChevronRight className="h-3.5 w-3.5 text-[var(--light-outline)]" />
              </div>
              <div className="mt-2">
                <div className="text-sm font-medium leading-tight text-[var(--text-primary)]">
                  {dict.nav.malaysianStudents}
                </div>
                <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  {dict.nav.malaysianHint}
                </div>
              </div>
            </Link>

            <Link
              href={href("/admissions/international-students")}
              onClick={onClose}
              className={`alfa-surface flex min-h-[80px] flex-col justify-between p-3.5 transition-colors ${
                isActive("/admissions/international-students")
                  ? "border-[var(--light-tertiary)] bg-[var(--light-tertiary-container)]/50"
                  : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--light-tertiary-container)] text-[var(--light-tertiary)]">
                  <Globe2 className="h-4 w-4" />
                </span>
                <ChevronRight className="h-3.5 w-3.5 text-[var(--light-outline)]" />
              </div>
              <div className="mt-2">
                <div className="text-sm font-medium leading-tight text-[var(--text-primary)]">
                  {dict.nav.internationalStudents}
                </div>
                <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  {dict.nav.intlHint}
                </div>
              </div>
            </Link>
          </div>

          <div className="alfa-surface mt-2.5 grid grid-cols-2 divide-x divide-[var(--border-subtle)] overflow-hidden">
            <Link
              href={href("/admissions/financial-assistance")}
              onClick={onClose}
              className={`flex min-h-[48px] items-center gap-2 px-3 py-2.5 text-xs font-medium ${
                isActive("/admissions/financial-assistance")
                  ? "bg-[var(--light-secondary-container)]/60 text-[var(--light-primary)]"
                  : "text-[var(--text-primary)]"
              }`}
            >
              <Wallet className="h-4 w-4 shrink-0 text-[var(--light-primary)]" />
              <span className="truncate">{dict.nav.financialAid}</span>
            </Link>
            <Link
              href={href("/admissions/payment-methods")}
              onClick={onClose}
              className={`flex min-h-[48px] items-center gap-2 px-3 py-2.5 text-xs font-medium ${
                isActive("/admissions/payment-methods")
                  ? "bg-[var(--light-tertiary-container)]/60 text-[var(--light-tertiary)]"
                  : "text-[var(--light-tertiary)]"
              }`}
            >
              <CreditCard className="h-4 w-4 shrink-0" />
              <span className="truncate">
                {locale === "ms" ? "Yuran & Billplz" : "Fees (Billplz)"}
              </span>
            </Link>
          </div>
        </section>

        {/* Band 4: Editorial Accordion Directory */}
        <section aria-label={dict.nav.exploreSection}>
          <p className="mb-2 text-xs font-medium text-[var(--light-tertiary)]">
            {dict.nav.exploreSection}
          </p>

          <nav className="alfa-surface divide-y divide-[var(--border-subtle)] overflow-hidden">
            <Link
              href={href("/programmes")}
              onClick={onClose}
              className={rowClass(isActive("/programmes"))}
            >
              <span className="flex min-w-0 items-center gap-3">
                <BookOpen className="h-4 w-4 shrink-0 text-[var(--light-primary)]" />
                <span className="truncate">{dict.nav.programmes}</span>
              </span>
              <span className="flex shrink-0 items-center gap-2">
                <span className="rounded-md bg-[var(--light-on-primary-container)] px-2 py-0.5 font-mono-code text-xs font-medium text-[var(--light-primary)]">
                  64
                </span>
                <ChevronRight className="h-4 w-4 text-[var(--light-outline)]" />
              </span>
            </Link>

            <DrawerAccordion
              groupId="schools"
              icon={<Building2 className="h-4 w-4 shrink-0 text-[var(--light-tertiary)]" />}
              label={dict.nav.schoolsAccordion}
              countBadge={schools.length}
              countClassName="bg-[var(--light-tertiary-container)] text-[var(--light-on-tertiary-container)]"
              isExpanded={expanded === "schools"}
              hasActiveChild={isActive("/schools")}
              onToggle={() => toggleGroup("schools")}
              topAction={{ label: dict.nav.allSchoolsLink, to: "/schools" }}
              items={schoolItems}
              isActive={isActive}
              href={href}
              onClose={onClose}
            />

            <Link
              href={href("/news")}
              onClick={onClose}
              className={rowClass(isActive("/news"))}
            >
              <span className="flex min-w-0 items-center gap-3">
                <Newspaper className="h-4 w-4 shrink-0 text-[var(--light-primary)]" />
                <span className="truncate">{dict.nav.news}</span>
              </span>
              <span className="flex shrink-0 items-center gap-2">
                <span className="rounded-md bg-[var(--bg-surface-container)] px-2 py-0.5 font-mono-code text-xs font-medium text-[var(--text-secondary)]">
                  {postCount}
                </span>
                <ChevronRight className="h-4 w-4 text-[var(--light-outline)]" />
              </span>
            </Link>

            <DrawerAccordion
              groupId="campus"
              icon={<Compass className="h-4 w-4 shrink-0 text-[var(--light-tertiary)]" />}
              label={dict.nav.campusGroup}
              countBadge={campusItems.length}
              countClassName="bg-[var(--bg-surface-container)] text-[var(--text-secondary)]"
              isExpanded={expanded === "campus"}
              hasActiveChild={campusItems.some((c) => isActive(c.to))}
              onToggle={() => toggleGroup("campus")}
              items={campusItems}
              isActive={isActive}
              href={href}
              onClose={onClose}
            />

            <DrawerAccordion
              groupId="governance"
              icon={<Landmark className="h-4 w-4 shrink-0 text-[var(--light-secondary)]" />}
              label={dict.nav.governanceGroup}
              countBadge={governanceItems.length}
              countClassName="bg-[var(--bg-surface-container)] text-[var(--text-secondary)]"
              isExpanded={expanded === "governance"}
              hasActiveChild={governanceItems.some((g) => isActive(g.to))}
              onToggle={() => toggleGroup("governance")}
              items={governanceItems}
              isActive={isActive}
              href={href}
              onClose={onClose}
            />
          </nav>
        </section>

        {/* Band 5: Institutional Portals & PDPA 2010 */}
        <section className="flex flex-wrap items-center gap-2 pb-1">
          <Link
            href={href("/privacy-pdpa")}
            onClick={onClose}
              className="alfa-press inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs text-[var(--light-tertiary)]"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>PDPA 2010</span>
          </Link>
          {PORTALS.map((portal) => (
            <a
              key={portal.url}
              href={portal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="alfa-press inline-flex min-h-[36px] items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs text-[var(--text-secondary)]"
            >
              <span>{portal.label}</span>
              <ExternalLink className="h-3 w-3 text-[var(--light-outline)]" />
            </a>
          ))}
        </section>
      </div>

      {/* Band 6: Sticky Thumb-Zone Drawer Dock */}
      <div
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 pt-2.5"
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <div className="mb-2 flex items-center justify-between text-xs text-[var(--text-secondary)]">
          <a
            href={`tel:${content.contact.phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1.5 font-mono-code font-medium text-[var(--text-primary)]"
          >
            <Phone className="h-3.5 w-3.5 text-[var(--light-primary)]" />
            <span>{content.contact.phone}</span>
          </a>
          <span>Mon–Fri · 08:30–17:30</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <Link
            href={href("/contact-us")}
            onClick={onClose}
            className="alfa-btn-secondary min-h-[48px] gap-1.5 px-3 text-sm font-medium"
          >
            <MapPin className="h-4 w-4 text-[var(--light-tertiary)]" />
            <span>{dict.nav.contactCampus}</span>
          </Link>
          <Link
            href={href("/apply-now")}
            onClick={onClose}
            className="alfa-btn-primary min-h-[48px] gap-1.5 px-3 text-sm font-medium"
          >
            <span>{dict.nav.applyNow}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
