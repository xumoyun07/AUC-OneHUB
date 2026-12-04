"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  CreditCard,
  Menu,
  Search,
} from "lucide-react";
import { MobileNavDrawer } from "@/src/components/layout/MobileNavDrawer";
import { useSite } from "@/src/components/providers/SiteProvider";
import { getAllSchools, getSiteContent } from "@/src/lib/data";

type DropdownId = "schools" | "admissions" | "about" | "campus" | null;

export function SiteHeader() {
  const { locale, setLocale, dict, href, setSearchOpen } = useSite();
  const pathname = usePathname() || "/";
  const normalizedPath = pathname.replace(/^\/ms(?=\/|$)/, "") || "/";

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<DropdownId>(null);
  const navRef = useRef<HTMLElement>(null);
  const content = getSiteContent();
  const schools = getAllSchools();

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
  }, []);

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const navLinkClass = (active: boolean) =>
    active
      ? "border-b-2 border-[var(--light-primary)] pb-1 text-sm font-medium text-[var(--light-primary)] whitespace-nowrap"
      : "text-sm font-medium text-[var(--light-on-surface)] transition-colors hover:text-[var(--light-primary)] whitespace-nowrap";

  return (
    <>
      {/* Stitch Dark Inverse Utility Bar (Desktop >= 1024px without burger drawer) */}
      <div className="hidden border-b border-[var(--border-subtle)] bg-[var(--light-inverse-surface)] text-[var(--light-inverse-on-surface)] lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2">
          <div className="flex items-center gap-5">
            <span className="text-xs tracking-[0.02em]">
              USJ 1, Subang Jaya · {content.contact.phone}
            </span>
            <div
              className="inline-flex items-center overflow-hidden rounded border border-[var(--border-strong)]"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`px-2.5 py-0.5 text-xs transition-colors ${
                  locale === "en"
                    ? "bg-[var(--light-primary)] text-[var(--light-on-primary)]"
                    : "text-[var(--light-inverse-on-surface)] hover:bg-white/10"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLocale("ms")}
                className={`px-2.5 py-0.5 text-xs transition-colors ${
                  locale === "ms"
                    ? "bg-[var(--light-primary)] text-[var(--light-on-primary)]"
                    : "text-[var(--light-inverse-on-surface)] hover:bg-white/10"
                }`}
              >
                BM
              </button>
            </div>
          </div>

          <nav aria-label="Quick portals" className="flex items-center gap-5">
            <Link
              href={href("/admissions/malaysian-students")}
              className="text-xs hover:underline"
            >
              {dict.nav.malaysianStudents}
            </Link>
            <Link
              href={href("/admissions/international-students")}
              className="text-xs hover:underline"
            >
              {dict.nav.internationalStudents}
            </Link>
            <Link
              href={href("/admissions/financial-assistance")}
              className="hidden text-xs text-[var(--light-inverse-primary)] hover:underline lg:inline"
            >
              {dict.nav.financialAid}
            </Link>
            <Link
              href={href("/admissions/payment-methods")}
              className="inline-flex items-center gap-1.5 rounded bg-[var(--light-primary)] px-2.5 py-1 text-xs text-[var(--light-on-primary)] transition-colors hover:bg-[var(--light-primary-container)]"
            >
              <CreditCard className="h-3.5 w-3.5" />
              <span>{locale === "ms" ? "Yuran & Billplz" : "Fees (Billplz)"}</span>
            </Link>
          </nav>
        </div>
      </div>

      {/* Stitch Crisp White Sticky Primary Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 md:h-20 md:gap-6 md:px-6">
          <Link
            href={href("/")}
            onClick={closeAll}
            className="flex shrink-0 items-center"
            aria-label="ALFA University College Home"
          >
            <img
              src={content.brand.logos.dark}
              alt="ALFA University College"
              width={116}
              height={48}
              decoding="sync"
              fetchPriority="high"
              className="h-8 w-auto object-contain md:h-12"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            ref={navRef}
            aria-label="Main navigation"
            className="hidden items-center gap-3.5 lg:flex xl:gap-6"
          >
            <Link
              href={href("/programmes")}
              onClick={closeAll}
              className={navLinkClass(normalizedPath.startsWith("/programmes"))}
            >
              {dict.nav.programmes}
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("schools")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <div className="flex items-center gap-1">
                <Link
                  href={href("/schools")}
                  onClick={closeAll}
                  className={navLinkClass(normalizedPath.startsWith("/schools"))}
                >
                  {dict.nav.schools}
                </Link>
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={openMenu === "schools"}
                  aria-label={`${dict.nav.schools} submenu`}
                  onClick={() =>
                    setOpenMenu(openMenu === "schools" ? null : "schools")
                  }
                  className="p-1 text-[var(--text-secondary)] hover:text-[var(--light-primary)]"
                >
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      openMenu === "schools" ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
              {openMenu === "schools" && (
                <div className="absolute left-0 top-full w-80 pt-2">
                  <div className="alfa-surface alfa-dropdown-panel space-y-0.5 p-2 shadow-sm">
                    {schools.map((s) => (
                      <Link
                        key={s.slug}
                        href={href(`/schools/${s.slug}`)}
                        onClick={closeAll}
                        className="flex items-center justify-between rounded px-3 py-2 text-sm text-[var(--text-primary)] hover:bg-[var(--bg-surface-alt)] hover:text-[var(--light-primary)]"
                      >
                        <span className="line-clamp-1">{s.name}</span>
                        <span className="ml-2 shrink-0 font-mono-code text-xs font-semibold text-[var(--light-primary)]">
                          {s.programmeCount}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("admissions")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={openMenu === "admissions"}
                onClick={() =>
                  setOpenMenu(openMenu === "admissions" ? null : "admissions")
                }
                className={`flex items-center gap-1 ${navLinkClass(
                  normalizedPath.startsWith("/admissions")
                )}`}
              >
                <span>{dict.nav.admissions}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openMenu === "admissions" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openMenu === "admissions" && (
                <div className="absolute left-0 top-full w-64 pt-2">
                  <div className="alfa-surface alfa-dropdown-panel space-y-0.5 p-2 shadow-sm">
                    <Link
                      href={href("/admissions/malaysian-students")}
                      onClick={closeAll}
                      className="block rounded px-3 py-2 text-sm hover:bg-[var(--bg-surface-alt)]"
                    >
                      {dict.nav.malaysianStudents}
                    </Link>
                    <Link
                      href={href("/admissions/international-students")}
                      onClick={closeAll}
                      className="block rounded px-3 py-2 text-sm hover:bg-[var(--bg-surface-alt)]"
                    >
                      {dict.nav.internationalStudents}
                    </Link>
                    <Link
                      href={href("/admissions/financial-assistance")}
                      onClick={closeAll}
                      className="block rounded px-3 py-2 text-sm hover:bg-[var(--bg-surface-alt)]"
                    >
                      {dict.nav.financialAid}
                    </Link>
                    <Link
                      href={href("/admissions/payment-methods")}
                      onClick={closeAll}
                      className="block rounded px-3 py-2 text-sm hover:bg-[var(--bg-surface-alt)]"
                    >
                      {dict.nav.paymentMethods}
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("campus")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={openMenu === "campus"}
                onClick={() =>
                  setOpenMenu(openMenu === "campus" ? null : "campus")
                }
                className={`flex items-center gap-1 ${navLinkClass(
                  normalizedPath === "/life-at-alfa" ||
                    normalizedPath === "/pilc-language-center" ||
                    normalizedPath.startsWith("/sustainable-development-goals")
                )}`}
              >
                <span>{dict.nav.lifeAtAlfa}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openMenu === "campus" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openMenu === "campus" && (
                <div className="absolute left-0 top-full w-64 pt-2">
                  <div className="alfa-surface alfa-dropdown-panel space-y-0.5 p-2 shadow-sm">
                    <Link
                      href={href("/life-at-alfa")}
                      onClick={closeAll}
                      className="block rounded px-3 py-2 text-sm hover:bg-[var(--bg-surface-alt)]"
                    >
                      {dict.nav.lifeAtAlfa}
                    </Link>
                    <Link
                      href={href("/pilc-language-center")}
                      onClick={closeAll}
                      className="block rounded px-3 py-2 text-sm hover:bg-[var(--bg-surface-alt)]"
                    >
                      {dict.nav.pilc}
                    </Link>
                    <Link
                      href={href("/sustainable-development-goals")}
                      onClick={closeAll}
                      className="block rounded px-3 py-2 text-sm hover:bg-[var(--bg-surface-alt)]"
                    >
                      {dict.nav.sdg}
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("about")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <div className="flex items-center gap-1">
                <Link
                  href={href("/leadership-governance")}
                  onClick={closeAll}
                  className={navLinkClass(
                    normalizedPath === "/about-alfa" ||
                      normalizedPath === "/leadership-governance" ||
                      normalizedPath === "/university-partners"
                  )}
                >
                  {locale === "ms" ? "Tadbir Urus" : "Governance"}
                </Link>
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={openMenu === "about"}
                  aria-label={locale === "ms" ? "Submenu Tadbir Urus" : "Governance submenu"}
                  onClick={() =>
                    setOpenMenu(openMenu === "about" ? null : "about")
                  }
                  className="p-1 text-[var(--text-secondary)] hover:text-[var(--light-primary)]"
                >
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      openMenu === "about" ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
              {openMenu === "about" && (
                <div className="absolute left-0 top-full w-64 pt-2">
                  <div className="alfa-surface alfa-dropdown-panel space-y-0.5 p-2 shadow-sm">
                    <Link
                      href={href("/about-alfa")}
                      onClick={closeAll}
                      className="block rounded px-3 py-2 text-sm hover:bg-[var(--bg-surface-alt)]"
                    >
                      {dict.nav.about}
                    </Link>
                    <Link
                      href={href("/leadership-governance")}
                      onClick={closeAll}
                      className="block rounded px-3 py-2 text-sm hover:bg-[var(--bg-surface-alt)]"
                    >
                      {dict.nav.leadership}
                    </Link>
                    <Link
                      href={href("/university-partners")}
                      onClick={closeAll}
                      className="block rounded px-3 py-2 text-sm hover:bg-[var(--bg-surface-alt)]"
                    >
                      {dict.nav.partners}
                    </Link>
                    <Link
                      href={href("/lifelong-learning-access-policy")}
                      onClick={closeAll}
                      className="block rounded px-3 py-2 text-sm hover:bg-[var(--bg-surface-alt)]"
                    >
                      {dict.nav.lifelong}
                    </Link>
                    <Link
                      href={href("/career")}
                      onClick={closeAll}
                      className="block rounded px-3 py-2 text-sm hover:bg-[var(--bg-surface-alt)]"
                    >
                      {dict.nav.career}
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href={href("/news")}
              onClick={closeAll}
              className={navLinkClass(normalizedPath.startsWith("/news"))}
            >
              {dict.nav.news}
            </Link>
          </nav>

          {/* Desktop Right Stitch Actions */}
          <div className="hidden shrink-0 items-center gap-2 whitespace-nowrap lg:flex xl:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="alfa-btn-secondary h-10 gap-2 px-2.5 py-2 text-sm xl:px-3"
              aria-label={dict.nav.search}
            >
              <Search className="h-4 w-4 text-[var(--light-outline)]" />
              <span className="hidden xl:inline">{dict.nav.search}</span>
              <kbd className="alfa-kbd hidden xl:inline-flex">Ctrl K</kbd>
            </button>
            <Link
              href={href("/contact-us")}
              className="alfa-btn-secondary h-10 px-3 py-2 text-sm xl:px-4"
            >
              {dict.nav.contact}
            </Link>
            <Link
              href={href("/apply-now")}
              className="alfa-btn-primary h-10 px-3.5 py-2 text-sm font-medium xl:px-5"
            >
              {dict.nav.applyNow}
            </Link>
          </div>

          {/* Tablet & Mobile Right Bar (< 1024px): Single Shared Menu Button (Search + EN/BM live inside Drawer) */}
          <div className="flex items-center gap-3 lg:hidden">
            <nav aria-label="Tablet navigation" className="hidden items-center gap-4 text-sm md:flex">
              <Link
                href={href("/programmes")}
                onClick={closeAll}
                className={navLinkClass(normalizedPath.startsWith("/programmes"))}
              >
                {dict.nav.programmes}
              </Link>
              <Link
                href={href("/schools")}
                onClick={closeAll}
                className={navLinkClass(normalizedPath.startsWith("/schools"))}
              >
                {dict.nav.schools}
              </Link>
              <Link
                href={href("/admissions/malaysian-students")}
                onClick={closeAll}
                className={navLinkClass(normalizedPath.startsWith("/admissions"))}
              >
                {dict.nav.admissions}
              </Link>
            </nav>
            <Link
              href={href("/apply-now")}
              className="alfa-btn-primary hidden h-10 px-4 text-sm font-medium md:inline-flex"
            >
              {dict.nav.applyNow}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={dict.nav.menu}
              aria-expanded={mobileOpen}
              className="alfa-press flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--light-inverse-surface)] text-[var(--light-inverse-on-surface)] md:h-10 md:w-10"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavDrawer
        isOpen={mobileOpen}
        onClose={closeMobile}
        normalizedPath={normalizedPath}
      />
    </>
  );
}
