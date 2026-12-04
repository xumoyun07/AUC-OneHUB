"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  CreditCard,
  FileCheck2,
  Globe2,
  Landmark,
  ShieldCheck,
} from "lucide-react";
import { useSite } from "@/src/components/providers/SiteProvider";
import { getSiteContent } from "@/src/lib/data";
import {
  HairlineFigure,
  type HairlineFigureKey,
} from "@/src/components/ui/HairlineShowcase";

const LOCAL_STEP_FIGURES: HairlineFigureKey[] = ["riffle", "settle", "branches", "vault"];
const INTL_STEP_FIGURES: HairlineFigureKey[] = ["relay", "lockers", "hub", "vault"];
const SCHEME_FIGURES: Record<string, HairlineFigureKey> = {
  ptptn: "settle",
  bankRakyat: "plot",
  epf: "vault",
};

function CopyFieldButton({ value, label }: { value: string; label: string }) {
  const { dict } = useSite();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className="alfa-press inline-flex min-h-[36px] items-center gap-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--light-primary)] hover:text-[var(--light-primary)]"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[var(--light-success)]" />
          <span>{dict.admissions.copied}</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-[var(--light-primary)]" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

function BankCard() {
  const { dict } = useSite();
  const { payment } = getSiteContent().admissions;

  return (
    <div className="alfa-surface-lg p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-medium text-[var(--light-tertiary)]">
          <Landmark className="h-4 w-4" />
          <span>{dict.admissions.bankHeading}</span>
        </div>
        <HairlineFigure
          figure="vault"
          surface="card"
          label="Verified Hong Leong Bank transfer details"
          className="w-14 shrink-0"
        />
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-3.5">
          <div className="text-xs text-[var(--text-secondary)]">{dict.admissions.beneficiary}</div>
          <div className="mt-1 text-sm font-medium text-[var(--text-primary)]">
            {payment.beneficiary}
          </div>
        </div>
        <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-3.5">
          <div className="text-xs text-[var(--text-secondary)]">{dict.admissions.bankBranch}</div>
          <div className="mt-1 text-sm font-medium text-[var(--text-primary)]">
            {payment.bankName} ({payment.branch})
          </div>
        </div>
        <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-3.5">
          <div className="text-xs text-[var(--text-secondary)]">{dict.admissions.accountNo}</div>
          <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
            <span className="font-mono-code alfa-wrap-anywhere text-base font-semibold text-[var(--text-primary)]">
              {payment.accountNumber}
            </span>
            <CopyFieldButton
              value={payment.accountNumber}
              label={dict.admissions.copyAccount}
            />
          </div>
        </div>
        <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-3.5">
          <div className="text-xs text-[var(--text-secondary)]">{dict.admissions.swiftCode}</div>
          <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
            <span className="font-mono-code text-base font-semibold text-[var(--text-primary)]">
              {payment.swiftCode}
            </span>
            <CopyFieldButton
              value={payment.swiftCode}
              label={dict.admissions.copySwift}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function MalaysianAdmissionsView() {
  const { dict, href } = useSite();
  const content = getSiteContent();

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:py-10">
      <section className="alfa-surface-lg grid grid-cols-1 items-center gap-8 p-6 sm:p-8 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-6">
          <span className="alfa-eyebrow">
            {dict.admissions.localBadge}
          </span>
          <h1 className="font-display text-[32px] font-semibold leading-[40px] text-[var(--text-primary)] lg:text-[44px] lg:leading-[48px]">
            {dict.admissions.malaysianTitle}
          </h1>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href={href("/apply-now")}
              className="alfa-btn-primary h-11 gap-2 px-5 text-sm font-medium"
            >
              <span>{dict.nav.applyNow}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={href("/admissions/financial-assistance")}
              className="alfa-btn-secondary h-11 px-5 text-sm"
            >
              {dict.nav.financialAid}
            </Link>
          </div>
        </div>

        <figure className="flex flex-col gap-2 lg:col-span-6">
          <div className="aspect-video w-full overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)]">
            <img
              src={content.hero.campusImage || "/images/campus/campus-entrance.jpg"}
              alt="ALFA University College Subang Jaya Admissions"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="alfa-caption">
            ALFA University College admissions &amp; student services, USJ 1, Subang Jaya
          </figcaption>
        </figure>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {dict.admissions.localSteps.map((s, idx) => (
          <div key={s.step} className="alfa-surface p-5">
            <div className="flex items-start justify-between gap-2">
              <span className="font-mono-code text-xs text-[var(--light-primary)]">
                {s.step}
              </span>
              <HairlineFigure
                figure={LOCAL_STEP_FIGURES[idx] || "riffle"}
                surface="card"
                label={s.title}
                className="w-14 shrink-0"
              />
            </div>
            <h2 className="mt-1.5 text-base font-medium text-[var(--text-primary)]">
              {s.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {s.desc}
            </p>
          </div>
        ))}
      </div>

      <BankCard />
    </div>
  );
}

export function InternationalAdmissionsView() {
  const { dict, href } = useSite();
  const content = getSiteContent();
  const [activeTab, setActiveTab] = useState<"steps" | "emgs" | "english">("steps");
  const [openExam, setOpenExam] = useState<string>("ielts");

  const englishExams = [
    {
      id: "ielts",
      name: "IELTS (Academic)",
      diploma: "Band 4.0 - 5.0",
      bachelor: "Band 5.0 - 6.0",
      postgrad: "Band 5.5 - 6.5",
    },
    {
      id: "muet",
      name: "MUET",
      diploma: "Band 3.0",
      bachelor: "Band 3.5 - 4.0",
      postgrad: "Band 4.0",
    },
    {
      id: "toefl",
      name: "TOEFL iBT",
      diploma: "Score 30 - 45",
      bachelor: "Score 46 - 60",
      postgrad: "Score 60 - 79",
    },
    {
      id: "pte",
      name: "PTE Academic / Linguaskill",
      diploma: "PTE 36+ / Linguaskill 140+",
      bachelor: "PTE 47+ / Linguaskill 154+",
      postgrad: "PTE 55+ / Linguaskill 160+",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:py-10">
      {/* Stitch International & EMGS Split Hero */}
      <section className="alfa-surface-lg grid grid-cols-1 items-center gap-8 p-6 sm:p-8 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-6">
          <span className="alfa-eyebrow">
            <Globe2 className="h-3.5 w-3.5" />
            <span>{dict.admissions.intlBadge} · Jan · May · Sep Intakes</span>
          </span>
          <h1 className="font-display text-[32px] font-semibold leading-[40px] text-[var(--text-primary)] lg:text-[44px] lg:leading-[48px]">
            {dict.admissions.internationalTitle}
          </h1>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href={href("/apply-now")}
              className="alfa-btn-primary h-11 gap-2 px-5 text-sm font-medium"
            >
              <span>{dict.nav.applyNow}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={href("/pilc-language-center")}
              className="alfa-btn-secondary h-11 px-5 text-sm"
            >
              {dict.nav.pilc}
            </Link>
          </div>
        </div>

        <figure className="flex flex-col gap-2 lg:col-span-6">
          <div className="aspect-video w-full overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)]">
            <img
              src={content.hero.campusImage || "/images/campus/campus-entrance.jpg"}
              alt="International student arrival at ALFA University College Subang Jaya"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="alfa-caption">
            International student EMGS guidance &amp; arrival support, USJ 1, Subang Jaya
          </figcaption>
        </figure>
      </section>

      {/* Segmented Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "steps" as const, label: dict.admissions.tabSteps },
          { id: "emgs" as const, label: dict.admissions.tabEmgs },
          { id: "english" as const, label: dict.admissions.tabEnglish },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`min-h-[40px] rounded-lg px-4 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
              activeTab === tab.id
                ? "bg-[var(--light-primary)] text-[var(--light-on-primary)]"
                : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--light-primary)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "steps" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dict.admissions.intlSteps.map((text, idx) => (
            <div key={idx} className="alfa-surface flex flex-col gap-2.5 p-5">
              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[var(--light-primary)] font-mono-code text-xs text-[var(--light-on-primary)]">
                  {idx + 1}
                </span>
                <HairlineFigure
                  figure={INTL_STEP_FIGURES[idx] || "relay"}
                  surface="card"
                  label={`International admissions step ${idx + 1}`}
                  className="w-14 shrink-0"
                />
              </div>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {text}
              </p>
            </div>
          ))}
        </div>
      )}

      {activeTab === "emgs" && (
        <div className="alfa-surface-lg space-y-3 p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
              {dict.admissions.tabEmgs}
            </h2>
            <HairlineFigure
              figure="cabinet"
              surface="card"
              label="EMGS student pass dossier"
              className="w-16 shrink-0"
            />
          </div>
          {dict.admissions.emgsChecklist.map((item) => (
            <div key={item} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
              <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--light-primary)]" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      )}

      {activeTab === "english" && (
        <div id="english-requirements" className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
            {dict.admissions.englishGuideTitle}
          </h2>

          {/* Desktop Bordered Stitch Table */}
          <div className="alfa-surface-lg hidden overflow-hidden md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] text-xs text-[var(--text-secondary)]">
                <tr>
                  <th className="px-6 py-3 font-medium">Qualification / Test</th>
                  <th className="px-6 py-3 font-medium">Diploma / Foundation</th>
                  <th className="px-6 py-3 font-medium">Bachelor&apos;s Degree</th>
                  <th className="px-6 py-3 font-medium">Master / PhD</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {englishExams.map((exam) => (
                  <tr key={exam.id} className="hover:bg-[var(--bg-surface-alt)]">
                    <td className="px-6 py-4 font-medium text-[var(--text-primary)]">{exam.name}</td>
                    <td className="px-6 py-4 font-mono-code text-xs text-[var(--text-secondary)]">{exam.diploma}</td>
                    <td className="px-6 py-4 font-mono-code text-xs text-[var(--text-secondary)]">{exam.bachelor}</td>
                    <td className="px-6 py-4 font-mono-code text-xs text-[var(--text-secondary)]">{exam.postgrad}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Interactive Exam Accordions */}
          <div className="space-y-3 md:hidden">
            {englishExams.map((exam) => {
              const isOpen = openExam === exam.id;
              return (
                <div key={exam.id} className="alfa-surface overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenExam(isOpen ? "" : exam.id)}
                    className="flex min-h-[52px] w-full items-center justify-between px-4 py-3.5 text-left"
                  >
                    <span className="text-sm font-medium text-[var(--text-primary)]">
                      {exam.name}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-[var(--light-outline)] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="grid gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-4 py-3.5 text-xs">
                      <div className="flex justify-between">
                        <span className="text-[var(--text-secondary)]">Diploma / Foundation</span>
                        <span className="font-mono-code text-[var(--text-primary)]">{exam.diploma}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[var(--text-secondary)]">Bachelor&apos;s Degree</span>
                        <span className="font-mono-code text-[var(--text-primary)]">{exam.bachelor}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[var(--text-secondary)]">Master / PhD</span>
                        <span className="font-mono-code text-[var(--text-primary)]">{exam.postgrad}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <BankCard />
    </div>
  );
}

export function FinancialAssistanceView() {
  const { dict, href } = useSite();
  const content = getSiteContent();
  const [openKey, setOpenKey] = useState<string>("ptptn");

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:space-y-8 lg:py-10">
      <div className="max-w-3xl border-b border-[var(--border-subtle)] pb-6">
        <span className="alfa-eyebrow">
          PTPTN · Bank Rakyat · KWSP / EPF
        </span>
        <h1 className="mt-3 font-display text-[32px] font-semibold leading-[40px] text-[var(--text-primary)] lg:text-[44px] lg:leading-[48px]">
          {dict.admissions.financialTitle}
        </h1>
        <p className="mt-2 text-base text-[var(--text-secondary)]">
          {dict.admissions.financialSubtitle}
        </p>
      </div>

      {/* MOBILE ACCORDION CARDS */}
      <div className="space-y-3 md:hidden">
        {dict.admissions.schemes.map((scheme) => {
          const img = content.admissions.financialImages[scheme.key];
          const isOpen = openKey === scheme.key;
          return (
            <div key={scheme.title} className="alfa-surface overflow-hidden">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenKey(isOpen ? "" : scheme.key)}
                className="alfa-press flex min-h-[56px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
              >
                <div className="flex min-w-0 items-center gap-3">
                  {img && (
                    <img
                      src={img}
                      alt={scheme.title}
                      className="h-9 w-16 shrink-0 object-contain"
                    />
                  )}
                  <span className="text-sm font-medium text-[var(--text-primary)]">
                    {scheme.title}
                  </span>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--light-outline)] transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <ul className="space-y-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-4 py-3.5">
                  {scheme.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--light-primary)]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      {/* DESKTOP 3-COLUMN CARDS */}
      <div className="hidden gap-5 md:grid md:grid-cols-3">
        {dict.admissions.schemes.map((scheme) => {
          const img = content.admissions.financialImages[scheme.key];
          return (
            <div key={scheme.title} className="alfa-surface flex flex-col justify-between p-6">
              <div>
                <div className="mb-4 flex h-16 items-center justify-between gap-3">
                  {img ? (
                    <img
                      src={img}
                      alt={scheme.title}
                      className="max-h-14 w-auto object-contain"
                    />
                  ) : (
                    <span />
                  )}
                  <HairlineFigure
                    figure={SCHEME_FIGURES[scheme.key] || "settle"}
                    surface="card"
                    label={scheme.title}
                    className="w-14 shrink-0"
                  />
                </div>
                <h2 className="text-lg font-medium text-[var(--text-primary)]">
                  {scheme.title}
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {scheme.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--light-primary)]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      <div>
        <Link
          href={href("/contact-us")}
          className="alfa-btn-primary h-11 gap-2 px-6 text-sm font-medium"
        >
          <span>{dict.admissions.consultAdvisor}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

export function PaymentMethodsView() {
  const { dict } = useSite();
  const content = getSiteContent();

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:py-10">
      {/* Stitch Fees & Billplz Hosted Handoff Hero */}
      <section className="alfa-surface-lg grid grid-cols-1 items-center gap-8 p-6 sm:p-8 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-6">
          <span className="alfa-eyebrow">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{dict.admissions.billplzBadge} · Zero On-Site Card Forms</span>
          </span>
          <h1 className="font-display text-[32px] font-semibold leading-[40px] text-[var(--text-primary)] lg:text-[44px] lg:leading-[48px]">
            {dict.admissions.paymentTitle}
          </h1>
          <p className="text-base leading-relaxed text-[var(--text-secondary)]">
            {dict.admissions.paymentSubtitle}
          </p>
        </div>

        <figure className="flex flex-col gap-2 lg:col-span-6">
          <div className="aspect-video w-full overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)]">
            <img
              src={content.hero.buildingImage || content.hero.campusImage || "/images/campus/campus-entrance.jpg"}
              alt="ALFA University College student services and bursary wing, Subang Jaya"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="alfa-caption">
            Student services and official bursary counter, USJ 1, Subang Jaya
          </figcaption>
        </figure>
      </section>

      <div className="alfa-surface flex flex-col justify-between gap-4 border-l-4 border-l-[var(--light-primary)] p-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <HairlineFigure
            figure="vault"
            surface="card"
            label="Encrypted Billplz payment vault"
            className="hidden w-20 shrink-0 sm:block"
          />
          <div className="flex items-start gap-3">
            <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-[var(--light-primary)] sm:hidden" />
            <div>
              <div className="text-base font-medium text-[var(--text-primary)]">
                {dict.admissions.billplzComingSoon}
              </div>
              <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                {dict.admissions.billplzSub}
              </p>
            </div>
          </div>
        </div>
        <span className="alfa-eyebrow shrink-0">
          <ShieldCheck className="h-4 w-4" />
          <span>{dict.admissions.billplzBadge}</span>
        </span>
      </div>

      <BankCard />

      <div className="alfa-surface space-y-2 p-6 text-sm leading-relaxed text-[var(--text-secondary)]">
        <h2 className="text-base font-medium text-[var(--text-primary)]">
          {dict.admissions.paymentNoticeTitle}
        </h2>
        <p>
          {dict.admissions.paymentNoticeBody}{" "}
          <a
            href="mailto:admissions@alfa.edu.my"
            className="font-medium text-[var(--light-primary)] underline"
          >
            admissions@alfa.edu.my
          </a>
          .
        </p>
      </div>
    </div>
  );
}
