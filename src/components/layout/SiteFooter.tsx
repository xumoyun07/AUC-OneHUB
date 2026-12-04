"use client";

import React from "react";
import Link from "next/link";
import { ExternalLink, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { useSite } from "@/src/components/providers/SiteProvider";
import { getSiteContent } from "@/src/lib/data";

export function SiteFooter() {
  const { dict, href } = useSite();
  const content = getSiteContent();

  return (
    <footer className="bg-[var(--light-inverse-surface)] text-[var(--light-inverse-on-surface)] pb-mobile-dock">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-4">
            <img
              src={content.brand.logos.light}
              alt="ALFA University College"
              width={118}
              height={40}
              className="h-10 w-auto object-contain"
            />
            <p className="text-sm leading-relaxed text-[var(--text-on-ink-muted)]">
              {dict.footer.tagline}
            </p>
            <div className="space-y-2 text-sm text-[var(--text-on-ink-muted)]">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--light-inverse-primary)]" />
                <span>{content.contact.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[var(--light-inverse-primary)]" />
                <a
                  href={`tel:${content.contact.phone.replace(/\s+/g, "")}`}
                  className="font-mono-code text-xs hover:text-white"
                >
                  {content.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[var(--light-inverse-primary)]" />
                <a
                  href={`mailto:${content.contact.emails.admissions}`}
                  className="hover:text-white"
                >
                  {content.contact.emails.admissions}
                </a>
              </div>
            </div>
          </div>

          {/* Stitch Institutional Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="text-xs font-medium text-[var(--text-on-ink-muted)]">
                {dict.footer.quickLinks}
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href={href("/programmes")} className="hover:underline">
                    {dict.nav.programmes}
                  </Link>
                </li>
                <li>
                  <Link href={href("/schools")} className="hover:underline">
                    {dict.nav.schools}
                  </Link>
                </li>
                <li>
                  <Link href={href("/pilc-language-center")} className="hover:underline">
                    {dict.nav.pilc}
                  </Link>
                </li>
                <li>
                  <Link href={href("/lifelong-learning-access-policy")} className="hover:underline">
                    {dict.nav.lifelong}
                  </Link>
                </li>
                <li>
                  <Link href={href("/life-at-alfa")} className="hover:underline">
                    {dict.nav.lifeAtAlfa}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-medium text-[var(--text-on-ink-muted)]">
                {dict.footer.admissionsLinks}
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href={href("/admissions/malaysian-students")} className="hover:underline">
                    {dict.nav.malaysianStudents}
                  </Link>
                </li>
                <li>
                  <Link href={href("/admissions/international-students")} className="hover:underline">
                    {dict.nav.internationalStudents}
                  </Link>
                </li>
                <li>
                  <Link href={href("/admissions/financial-assistance")} className="hover:underline">
                    {dict.nav.financialAid}
                  </Link>
                </li>
                <li>
                  <Link href={href("/admissions/payment-methods")} className="hover:underline">
                    {dict.nav.paymentMethods}
                  </Link>
                </li>
                <li>
                  <Link href={href("/apply-now")} className="hover:underline">
                    {dict.nav.applyNow}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-medium text-[var(--text-on-ink-muted)]">
                {dict.footer.legal} &amp; {dict.footer.portals}
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href={href("/about-alfa")} className="hover:underline">
                    {dict.nav.about}
                  </Link>
                </li>
                <li>
                  <Link href={href("/leadership-governance")} className="hover:underline">
                    {dict.nav.leadership}
                  </Link>
                </li>
                <li>
                  <Link href={href("/sustainable-development-goals")} className="hover:underline">
                    {dict.nav.sdg}
                  </Link>
                </li>
                <li>
                  <a
                    href="https://apel.alfa.edu.my/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    <span>APEL Center</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://rmc.alfa.edu.my/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    <span>Research (RMC)</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://myclass.alfa.edu.my/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    <span>MyClass LMS</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <Link
                    href={href("/privacy-pdpa")}
                    className="inline-flex items-center gap-1.5 text-[var(--light-inverse-primary)] hover:underline"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>{dict.footer.pdpaNotice}</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-[var(--text-on-ink-muted)]">
          <p className="text-xs text-[var(--text-on-ink-muted)]">
            © {new Date().getFullYear()} {dict.footer.rightsReserved} · {content.brand.kptCode}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href={content.contact.socials.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Facebook
            </a>
            <a href={content.contact.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Instagram
            </a>
            <a href={content.contact.socials.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              TikTok
            </a>
            <a href={content.contact.socials.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              YouTube
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
