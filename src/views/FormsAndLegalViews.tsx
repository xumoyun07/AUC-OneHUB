"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Mail,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
  Train,
} from "lucide-react";
import { useSite } from "@/src/components/providers/SiteProvider";
import { getAllProgrammes, getSiteContent } from "@/src/lib/data";
import { localizeLevel } from "@/src/lib/i18n";
import { HairlineFigure } from "@/src/components/ui/HairlineShowcase";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ApplyNowView() {
  const { dict, href, locale } = useSite();
  const programmes = getAllProgrammes();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [applicantType, setApplicantType] = useState<"local" | "international">("local");
  const [programmeSlug, setProgrammeSlug] = useState(programmes[0]?.slug || "");
  const [intake, setIntake] = useState("January 2027");
  const [notes, setNotes] = useState("");
  const [pdpaAccepted, setPdpaAccepted] = useState(false);
  const [websiteTrap, setWebsiteTrap] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ fullName?: string; email?: string; phone?: string }>({});
  const [refId, setRefId] = useState("");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("programme");
    if (p && programmes.some((pr) => pr.slug === p)) {
      setProgrammeSlug(p);
    }
  }, [programmes]);

  const selectedProg = programmes.find((p) => p.slug === programmeSlug);

  const validatePersonalField = (field: "fullName" | "email" | "phone", val: string) => {
    const trimmed = val.trim();
    if (field === "fullName") {
      return trimmed.length < 2
        ? locale === "ms"
          ? "Sila masukkan nama penuh (minimum 2 aksara)"
          : "Enter your full name (at least 2 characters)"
        : undefined;
    }
    if (field === "email") {
      return !EMAIL_RE.test(trimmed)
        ? locale === "ms"
          ? "Sila masukkan alamat e-mel yang sah (cth. nama@domain.com)"
          : "Enter a valid email address including @"
        : undefined;
    }
    return trimmed.length < 6
      ? locale === "ms"
        ? "Sila masukkan nombor telefon yang sah (minimum 6 digit)"
        : "Enter a valid phone number (at least 6 digits)"
      : undefined;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!pdpaAccepted) {
      setError(
        locale === "ms"
          ? "Sila sahkan persetujuan Notis Privasi PDPA 2010 untuk meneruskan."
          : "Please confirm PDPA 2010 consent to proceed."
      );
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          applicantType,
          programmeSlug,
          intake,
          notes,
          pdpaAccepted,
          websiteTrap,
        }),
      });
      const data = (await res.json()) as { error?: string; referenceId?: string };
      if (!res.ok) {
        setError(
          data.error ||
            (locale === "ms"
              ? "Sila semak semua medan wajib."
              : "Please check all required fields.")
        );
      } else {
        setRefId(data.referenceId || "AUC-REQ");
      }
    } catch {
      setError(
        locale === "ms"
          ? "Ralat rangkaian semasa menghantar. Sila cuba lagi."
          : "Network error while submitting. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (refId) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="alfa-surface-lg space-y-4 p-8 text-center">
          <HairlineFigure
            figure="settle"
            surface="card"
            play
            label="Application logged cleanly"
            className="mx-auto w-32"
          />
          <h1 className="font-display text-3xl font-semibold text-[var(--text-primary)]">
            {dict.forms.successTitle}
          </h1>
          <div className="inline-block rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-4 py-2 font-mono-code text-sm font-semibold text-[var(--light-primary)]">
            {locale === "ms" ? "Rujukan:" : "Ref:"} {refId}
          </div>
          <p className="text-base text-[var(--text-secondary)]">
            {dict.forms.successBody}
          </p>
          <div className="pt-2">
            <Link
              href={href("/programmes")}
              className="alfa-btn-primary h-11 px-6 text-sm font-medium"
            >
              {dict.sections.viewAllProgrammes}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:py-10">
      <div>
        <span className="alfa-eyebrow">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>{dict.forms.applyBadge}</span>
        </span>
        <h1 className="mt-3 font-display text-[32px] font-semibold leading-[40px] text-[var(--text-primary)] lg:text-[44px] lg:leading-[48px]">
          {dict.forms.applyTitle}
        </h1>
        <p className="mt-2 text-base text-[var(--text-secondary)]">
          {dict.forms.applySubtitle}
        </p>
      </div>

      {/* Interactive Accessible Stepper */}
      <nav aria-label={locale === "ms" ? "Langkah permohonan" : "Application steps"} className="mt-6 grid grid-cols-3 gap-2.5">
        {[
          { num: 1 as const, label: dict.forms.step1 },
          { num: 2 as const, label: dict.forms.step2 },
          { num: 3 as const, label: dict.forms.step3 },
        ].map((s) => {
          const isCompleted = step > s.num;
          const isCurrent = step === s.num;
          return (
            <button
              key={s.num}
              type="button"
              disabled={s.num > step}
              aria-current={isCurrent ? "step" : undefined}
              onClick={() => {
                if (isCompleted) {
                  setError("");
                  setStep(s.num);
                }
              }}
              className={`alfa-press flex items-center justify-center gap-1.5 rounded-md border px-3 py-3 text-center text-xs font-medium sm:justify-start sm:text-left ${
                isCurrent
                  ? "border-[var(--light-primary)] bg-[var(--light-secondary-container)] text-[var(--light-primary)]"
                  : isCompleted
                  ? "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--light-primary)]"
                  : "cursor-default border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] opacity-75"
              }`}
            >
              {isCompleted ? (
                <Check className="h-3.5 w-3.5 shrink-0 text-[var(--light-success)]" />
              ) : (
                <span className="font-mono-code">{s.num}.</span>
              )}
              <span className="truncate">{s.label}</span>
            </button>
          );
        })}
      </nav>

      <form onSubmit={handleSubmit} className="alfa-surface-lg mt-6 space-y-5 p-6 sm:p-8">
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
          <span className="font-mono-code text-xs font-medium text-[var(--light-tertiary)]">
            0{step} / 03 ·{" "}
            {step === 1
              ? dict.forms.step1
              : step === 2
              ? dict.forms.step2
              : dict.forms.step3}
          </span>
          <HairlineFigure
            figure={step === 1 ? "riffle" : step === 2 ? "branches" : "cabinet"}
            surface="card"
            intensity={step * 0.3}
            label={`Application step ${step}`}
            className="w-12 shrink-0"
          />
        </div>
        <input
          type="text"
          name="websiteTrap"
          value={websiteTrap}
          onChange={(e) => setWebsiteTrap(e.target.value)}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        {step === 1 && (
          <div className="space-y-4">
            <div role="group" aria-label={dict.forms.nationality}>
              <div className="mb-1.5 block text-xs font-medium text-[var(--text-primary)]">
                {dict.forms.nationality}
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  aria-pressed={applicantType === "local"}
                  onClick={() => setApplicantType("local")}
                  className={`alfa-press min-h-[48px] rounded border py-3 text-sm font-medium ${
                    applicantType === "local"
                      ? "border-[var(--light-primary)] bg-[var(--light-secondary-container)] text-[var(--light-primary)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] text-[var(--text-secondary)]"
                  }`}
                >
                  {dict.forms.citizenLocal}
                </button>
                <button
                  type="button"
                  aria-pressed={applicantType === "international"}
                  onClick={() => setApplicantType("international")}
                  className={`alfa-press min-h-[48px] rounded border py-3 text-sm font-medium ${
                    applicantType === "international"
                      ? "border-[var(--light-primary)] bg-[var(--light-secondary-container)] text-[var(--light-primary)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] text-[var(--text-secondary)]"
                  }`}
                >
                  {dict.forms.citizenIntl}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="apply-name"
                className="mb-1.5 block text-xs font-medium text-[var(--text-primary)]"
              >
                {dict.forms.fullName}
              </label>
              <input
                id="apply-name"
                type="text"
                required
                autoComplete="name"
                enterKeyHint="next"
                value={fullName}
                aria-invalid={Boolean(fieldErrors.fullName)}
                aria-describedby={fieldErrors.fullName ? "apply-name-err" : undefined}
                onChange={(e) => {
                  const val = e.target.value;
                  setFullName(val);
                  if (fieldErrors.fullName) {
                    setFieldErrors((prev) => ({
                      ...prev,
                      fullName: validatePersonalField("fullName", val),
                    }));
                  }
                }}
                onBlur={() =>
                  setFieldErrors((prev) => ({
                    ...prev,
                    fullName: validatePersonalField("fullName", fullName),
                  }))
                }
                className={`h-11 w-full rounded border bg-[var(--bg-surface-alt)] px-3.5 text-base focus:outline-none ${
                  fieldErrors.fullName
                    ? "border-[var(--light-error)]"
                    : "border-[var(--border-subtle)] focus:border-[var(--light-primary)]"
                }`}
              />
              {fieldErrors.fullName && (
                <p id="apply-name-err" className="mt-1 text-xs text-[var(--light-error)]">
                  {fieldErrors.fullName}
                </p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="apply-email"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-primary)]"
                >
                  {dict.forms.email}
                </label>
                <input
                  id="apply-email"
                  type="email"
                  required
                  autoComplete="email"
                  inputMode="email"
                  autoCapitalize="none"
                  autoCorrect="off"
                  enterKeyHint="next"
                  value={email}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "apply-email-err" : undefined}
                  onChange={(e) => {
                    const val = e.target.value;
                    setEmail(val);
                    if (fieldErrors.email) {
                      setFieldErrors((prev) => ({
                        ...prev,
                        email: validatePersonalField("email", val),
                      }));
                    }
                  }}
                  onBlur={() =>
                    setFieldErrors((prev) => ({
                      ...prev,
                      email: validatePersonalField("email", email),
                    }))
                  }
                  className={`h-11 w-full rounded border bg-[var(--bg-surface-alt)] px-3.5 text-base focus:outline-none ${
                    fieldErrors.email
                      ? "border-[var(--light-error)]"
                      : "border-[var(--border-subtle)] focus:border-[var(--light-primary)]"
                  }`}
                />
                {fieldErrors.email && (
                  <p id="apply-email-err" className="mt-1 text-xs text-[var(--light-error)]">
                    {fieldErrors.email}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="apply-phone"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-primary)]"
                >
                  {dict.forms.phone}
                </label>
                <input
                  id="apply-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  enterKeyHint="next"
                  value={phone}
                  aria-invalid={Boolean(fieldErrors.phone)}
                  aria-describedby={fieldErrors.phone ? "apply-phone-err" : undefined}
                  onChange={(e) => {
                    const val = e.target.value;
                    setPhone(val);
                    if (fieldErrors.phone) {
                      setFieldErrors((prev) => ({
                        ...prev,
                        phone: validatePersonalField("phone", val),
                      }));
                    }
                  }}
                  onBlur={() =>
                    setFieldErrors((prev) => ({
                      ...prev,
                      phone: validatePersonalField("phone", phone),
                    }))
                  }
                  placeholder="+60 12-345 6789"
                  className={`h-11 w-full rounded border bg-[var(--bg-surface-alt)] px-3.5 text-base focus:outline-none ${
                    fieldErrors.phone
                      ? "border-[var(--light-error)]"
                      : "border-[var(--border-subtle)] focus:border-[var(--light-primary)]"
                  }`}
                />
                {fieldErrors.phone && (
                  <p id="apply-phone-err" className="mt-1 text-xs text-[var(--light-error)]">
                    {fieldErrors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  const nextErrors = {
                    fullName: validatePersonalField("fullName", fullName),
                    email: validatePersonalField("email", email),
                    phone: validatePersonalField("phone", phone),
                  };
                  setFieldErrors(nextErrors);
                  if (nextErrors.fullName || nextErrors.email || nextErrors.phone) {
                    setError(
                      locale === "ms"
                        ? "Sila semak nama penuh, alamat e-mel, dan nombor telefon sebelum meneruskan."
                        : "Please fix highlighted personal details before continuing."
                    );
                    return;
                  }
                  setError("");
                  setStep(2);
                }}
                className="alfa-btn-primary h-11 w-full text-sm font-medium"
              >
                {dict.forms.nextStep}
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <label
                htmlFor="apply-programme"
                className="mb-1.5 block text-xs font-medium text-[var(--text-primary)]"
              >
                {dict.forms.programmeInterest}
              </label>
              <select
                id="apply-programme"
                value={programmeSlug}
                onChange={(e) => setProgrammeSlug(e.target.value)}
                className="h-11 w-full rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-3.5 text-base"
              >
                {programmes.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    [{localizeLevel(p.level, locale)}] {p.title}
                  </option>
                ))}
              </select>
            </div>

            {selectedProg && (
              <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-4 text-sm text-[var(--text-secondary)]">
                <div className="font-medium text-[var(--text-primary)]">
                  {selectedProg.title}
                </div>
                <div className="mt-1 font-mono-code text-xs text-[var(--light-primary)]">
                  {selectedProg.mqaCode} · {selectedProg.duration} · {selectedProg.studyMode}
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="apply-intake"
                className="mb-1.5 block text-xs font-medium text-[var(--text-primary)]"
              >
                {dict.forms.intakeChoice}
              </label>
              <select
                id="apply-intake"
                value={intake}
                onChange={(e) => setIntake(e.target.value)}
                className="h-11 w-full rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-3.5 text-base"
              >
                <option value="January 2027">{locale === "ms" ? "Januari 2027" : "January 2027"}</option>
                <option value="May 2027">{locale === "ms" ? "Mei 2027" : "May 2027"}</option>
                <option value="September 2027">September 2027</option>
              </select>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label
                  htmlFor="apply-notes"
                  className="text-xs font-medium text-[var(--text-primary)]"
                >
                  {dict.forms.notes}
                </label>
                <span className="font-mono-code text-xs text-[var(--text-muted)] tabular-nums">
                  {notes.length} / 1500
                </span>
              </div>
              <textarea
                id="apply-notes"
                rows={3}
                maxLength={1500}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-3.5 text-base focus:border-[var(--light-primary)] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="alfa-btn-secondary h-11 text-sm"
              >
                {dict.forms.prevStep}
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="alfa-btn-primary h-11 text-sm font-medium"
              >
                {dict.forms.nextStep}
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="space-y-2 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-4 text-sm">
              <div className="min-w-0 alfa-wrap-anywhere">
                <span className="text-[var(--text-secondary)]">
                  {locale === "ms" ? "Pemohon:" : "Applicant:"}
                </span>{" "}
                <strong>{fullName}</strong> (
                {applicantType === "local" ? dict.forms.citizenLocal : dict.forms.citizenIntl})
              </div>
              <div className="min-w-0 alfa-wrap-anywhere">
                <span className="text-[var(--text-secondary)]">
                  {locale === "ms" ? "Hubungi:" : "Contact:"}
                </span>{" "}
                <span className="font-mono-code text-xs sm:text-sm">{email} · {phone}</span>
              </div>
              <div className="min-w-0 alfa-wrap-anywhere">
                <span className="text-[var(--text-secondary)]">
                  {locale === "ms" ? "Program:" : "Programme:"}
                </span>{" "}
                <strong>{selectedProg?.title}</strong>
              </div>
              <div>
                <span className="text-[var(--text-secondary)]">
                  {locale === "ms" ? "Pengambilan:" : "Intake:"}
                </span>{" "}
                {intake}
              </div>
            </div>

            <label
              htmlFor="apply-pdpa"
              className="flex items-start gap-3 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-4 text-xs leading-relaxed text-[var(--text-secondary)]"
            >
              <input
                id="apply-pdpa"
                type="checkbox"
                checked={pdpaAccepted}
                onChange={(e) => setPdpaAccepted(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[var(--light-primary)]"
              />
              <span>
                {dict.forms.pdpaConsent}{" "}
                <Link
                  href={href("/privacy-pdpa")}
                  className="font-medium text-[var(--light-primary)] underline"
                >
                  {dict.forms.pdpaLinkText}
                </Link>
                .
              </span>
            </label>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="alfa-btn-secondary h-11 text-sm"
              >
                {dict.forms.prevStep}
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="alfa-btn-primary h-11 text-sm font-medium"
              >
                {submitting ? dict.forms.submitting : dict.forms.submitApplication}
              </button>
            </div>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="rounded border border-[var(--light-error)] bg-[var(--light-error-container)] px-4 py-3 text-sm text-[var(--light-on-error-container)]"
          >
            {error}
          </div>
        )}
      </form>
    </div>
  );
}

export function ContactUsView() {
  const { dict, href, locale } = useSite();
  const content = getSiteContent();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [pdpaAccepted, setPdpaAccepted] = useState(false);
  const [websiteTrap, setWebsiteTrap] = useState("");
  const [sentRef, setSentRef] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  const validateContactField = (field: "name" | "email" | "message", val: string) => {
    const trimmed = val.trim();
    if (field === "name") {
      return trimmed.length < 2
        ? locale === "ms"
          ? "Sila masukkan nama penuh anda"
          : "Enter your full name (at least 2 characters)"
        : undefined;
    }
    if (field === "email") {
      return !EMAIL_RE.test(trimmed)
        ? locale === "ms"
          ? "Masukkan alamat e-mel yang sah"
          : "Enter a valid email address including @"
        : undefined;
    }
    return trimmed.length < 5
      ? locale === "ms"
        ? "Sila tulis mesej sekurang-kurangnya 5 aksara"
        : "Enter at least 5 characters in your enquiry"
      : undefined;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const nextErrors = {
      name: validateContactField("name", name),
      email: validateContactField("email", email),
      message: validateContactField("message", message),
    };
    setFieldErrors(nextErrors);
    if (nextErrors.name || nextErrors.email || nextErrors.message) {
      setError(
        locale === "ms"
          ? "Sila semak medan yang ditanda sebelum menghantar."
          : "Please correct highlighted fields before sending."
      );
      return;
    }
    if (!pdpaAccepted) {
      setError(
        locale === "ms"
          ? "Sila sahkan persetujuan Notis Privasi PDPA 2010."
          : "Please accept the PDPA 2010 Privacy Notice."
      );
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          pdpaAccepted,
          websiteTrap,
        }),
      });
      const data = (await res.json()) as { error?: string; referenceId?: string };
      if (!res.ok) {
        setError(
          data.error ||
            (locale === "ms"
              ? "Sila lengkapkan semua medan wajib."
              : "Please complete all fields.")
        );
      } else {
        setSentRef(data.referenceId || "MSG-OK");
      }
    } catch {
      setError(
        locale === "ms"
          ? "Ralat rangkaian. Sila cuba lagi."
          : "Network error. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:py-10">
      {/* Stitch Split Hero: Campus Address + Phone + Office Hours + Entrance Photo */}
      <section className="alfa-surface-lg grid grid-cols-1 items-center gap-8 p-6 sm:p-8 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-6">
          <span className="alfa-eyebrow">
            USJ 1, Subang Jaya · Selangor
          </span>
          <h1 className="font-display text-[32px] font-semibold leading-[40px] text-[var(--text-primary)] lg:text-[44px] lg:leading-[48px]">
            {dict.forms.contactTitle}
          </h1>
          <p className="text-base leading-relaxed text-[var(--text-secondary)]">
            {content.contact.address}. Accessible via LRT USJ 7 and BRT Sunway-USJ line.
          </p>
          <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
            <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-3.5">
              <span className="text-xs text-[var(--text-secondary)]">{dict.forms.telephone}</span>
              <a
                href={`tel:${content.contact.phone.replace(/\s+/g, "")}`}
                className="mt-1 block font-mono-code text-sm font-semibold text-[var(--text-primary)]"
              >
                {content.contact.phone}
              </a>
            </div>
            <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-3.5">
              <span className="text-xs text-[var(--text-secondary)]">
                {locale === "ms" ? "Waktu Pejabat" : "Office Hours"}
              </span>
              <p className="mt-1 font-mono-code text-sm font-semibold text-[var(--text-primary)]">
                {locale === "ms" ? "Isn-Jum · 08:30-17:30" : "Mon-Fri · 08:30-17:30"}
              </p>
            </div>
          </div>
        </div>

        <figure className="flex flex-col gap-2 lg:col-span-6">
          <div className="aspect-video w-full overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)]">
            <img
              src={content.hero.campusImage || "/images/campus/campus-entrance.jpg"}
              alt="Main entrance of ALFA University College along Persiaran Kewajipan, USJ 1"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="alfa-caption">
            Main campus entrance along Persiaran Kewajipan, USJ 1, Subang Jaya
          </figcaption>
        </figure>
      </section>

      {/* MOBILE 1-TAP ACTION STRIP */}
      <div className="grid grid-cols-2 gap-3 lg:hidden">
        <a
          href={`tel:${content.contact.phone.replace(/\s+/g, "")}`}
          className="alfa-surface alfa-press flex min-h-[48px] items-center justify-center gap-2 py-3 text-sm font-medium text-[var(--text-primary)]"
        >
          <Phone className="h-4 w-4 text-[var(--light-primary)]" />
          <span>{dict.forms.callCampus}</span>
        </a>
        <a
          href="https://maps.google.com/?q=13+Persiaran+Kewajipan+USJ+1+Subang+Jaya"
          target="_blank"
          rel="noopener noreferrer"
          className="alfa-surface alfa-press flex min-h-[48px] items-center justify-center gap-2 py-3 text-sm font-medium text-[var(--text-primary)]"
        >
          <Navigation className="h-4 w-4 text-[var(--light-primary)]" />
          <span>{dict.forms.openMaps}</span>
        </a>
      </div>

      {/* Stitch Map & Wayfinding + Enquiry Form */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-5 lg:col-span-6">
          <div className="alfa-surface-lg flex flex-col gap-3 p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[var(--light-tertiary)]">
                  <Train className="h-4 w-4" />
                  <span>Transit &amp; Campus Access</span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[var(--text-primary)]">
                  USJ 1 Subang Jaya Wayfinding
                </h2>
              </div>
              <HairlineFigure
                figure="relay"
                surface="card"
                label="LRT and BRT transit connection to USJ 1"
                className="w-16 shrink-0"
              />
            </div>
            <p className="text-sm text-[var(--text-secondary)]">
              5-minute walk from BRT South Quay-USJ 1 station · 8 minutes from LRT USJ 7 Interchange (Kelana Jaya Line).
            </p>
            <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] p-4">
              <div className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--light-primary)]" />
                <div>
                  <div className="font-medium">{content.contact.address}</div>
                  <div className="mt-1 font-mono-code text-xs text-[var(--text-secondary)]">
                    3.0604° N, 101.5955° E
                  </div>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=13+Persiaran+Kewajipan+USJ+1+Subang+Jaya"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--light-primary)] hover:underline"
              >
                <span>{dict.forms.openMaps}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="alfa-surface space-y-2.5 p-6 text-sm">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--light-tertiary)]">
                <Mail className="h-4 w-4" />
                <span>{dict.forms.officialEmails}</span>
              </div>
              <HairlineFigure
                figure="hub"
                surface="card"
                label="ALFA admissions and APEL departments"
                className="w-14 shrink-0"
              />
            </div>
            <div className="alfa-wrap-anywhere">
              Admissions:{" "}
              <a href={`mailto:${content.contact.emails.admissions}`} className="font-medium text-[var(--light-primary)] hover:underline">
                {content.contact.emails.admissions}
              </a>
            </div>
            <div className="alfa-wrap-anywhere">
              General:{" "}
              <a href={`mailto:${content.contact.emails.general}`} className="font-medium text-[var(--light-primary)] hover:underline">
                {content.contact.emails.general}
              </a>
            </div>
            <div className="alfa-wrap-anywhere">
              APEL:{" "}
              <a href={`mailto:${content.contact.emails.apel}`} className="font-medium text-[var(--light-primary)] hover:underline">
                {content.contact.emails.apel}
              </a>
            </div>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-6">
          {sentRef ? (
            <div className="alfa-surface-lg space-y-3 p-8 text-center">
              <HairlineFigure
                figure="settle"
                surface="card"
                play
                label="Enquiry received"
                className="mx-auto w-32"
              />
              <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                {dict.forms.successTitle}
              </h2>
              <p className="text-base text-[var(--text-secondary)]">
                {locale === "ms" ? "Rujukan:" : "Reference:"}{" "}
                <strong className="font-mono-code text-[var(--light-primary)]">{sentRef}</strong>
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="alfa-surface-lg flex flex-col gap-4 p-6">
              <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                {dict.forms.contactSubtitle}
              </h2>
              <input
                type="text"
                name="websiteTrap"
                value={websiteTrap}
                onChange={(e) => setWebsiteTrap(e.target.value)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="contact-name"
                  className="text-xs font-medium text-[var(--text-primary)]"
                >
                  {dict.forms.fullName}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  autoComplete="name"
                  enterKeyHint="next"
                  value={name}
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? "contact-name-err" : undefined}
                  onChange={(e) => {
                    const val = e.target.value;
                    setName(val);
                    if (fieldErrors.name) {
                      setFieldErrors((prev) => ({
                        ...prev,
                        name: validateContactField("name", val),
                      }));
                    }
                  }}
                  onBlur={() =>
                    setFieldErrors((prev) => ({
                      ...prev,
                      name: validateContactField("name", name),
                    }))
                  }
                  className={`h-11 rounded border bg-[var(--bg-surface-alt)] px-3.5 text-base focus:outline-none ${
                    fieldErrors.name
                      ? "border-[var(--light-error)]"
                      : "border-[var(--border-subtle)] focus:border-[var(--light-primary)]"
                  }`}
                />
                {fieldErrors.name && (
                  <p id="contact-name-err" className="text-xs text-[var(--light-error)]">
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="contact-email"
                  className="text-xs font-medium text-[var(--text-primary)]"
                >
                  {dict.forms.email}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  autoComplete="email"
                  inputMode="email"
                  autoCapitalize="none"
                  autoCorrect="off"
                  enterKeyHint="next"
                  value={email}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "contact-email-err" : undefined}
                  onChange={(e) => {
                    const val = e.target.value;
                    setEmail(val);
                    if (fieldErrors.email) {
                      setFieldErrors((prev) => ({
                        ...prev,
                        email: validateContactField("email", val),
                      }));
                    }
                  }}
                  onBlur={() =>
                    setFieldErrors((prev) => ({
                      ...prev,
                      email: validateContactField("email", email),
                    }))
                  }
                  className={`h-11 rounded border bg-[var(--bg-surface-alt)] px-3.5 text-base focus:outline-none ${
                    fieldErrors.email
                      ? "border-[var(--light-error)]"
                      : "border-[var(--border-subtle)] focus:border-[var(--light-primary)]"
                  }`}
                />
                {fieldErrors.email && (
                  <p id="contact-email-err" className="text-xs text-[var(--light-error)]">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-medium text-[var(--text-primary)]"
                  >
                    {dict.forms.contactMessage}
                  </label>
                  <span className="font-mono-code text-xs text-[var(--text-muted)] tabular-nums">
                    {message.length} / 2000
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  maxLength={2000}
                  value={message}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? "contact-msg-err" : undefined}
                  onChange={(e) => {
                    const val = e.target.value;
                    setMessage(val);
                    if (fieldErrors.message) {
                      setFieldErrors((prev) => ({
                        ...prev,
                        message: validateContactField("message", val),
                      }));
                    }
                  }}
                  onBlur={() =>
                    setFieldErrors((prev) => ({
                      ...prev,
                      message: validateContactField("message", message),
                    }))
                  }
                  className={`rounded border bg-[var(--bg-surface-alt)] p-3.5 text-base focus:outline-none ${
                    fieldErrors.message
                      ? "border-[var(--light-error)]"
                      : "border-[var(--border-subtle)] focus:border-[var(--light-primary)]"
                  }`}
                />
                {fieldErrors.message && (
                  <p id="contact-msg-err" className="text-xs text-[var(--light-error)]">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              <label
                htmlFor="contact-pdpa"
                className="flex items-start gap-3 text-xs text-[var(--text-secondary)]"
              >
                <input
                  id="contact-pdpa"
                  type="checkbox"
                  checked={pdpaAccepted}
                  onChange={(e) => setPdpaAccepted(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[var(--light-primary)]"
                />
                <span>
                  {dict.forms.pdpaConsent}{" "}
                  <Link href={href("/privacy-pdpa")} className="font-medium text-[var(--light-primary)] underline">
                    {dict.forms.pdpaLinkText}
                  </Link>
                  .
                </span>
              </label>

              {error && (
                <div
                  role="alert"
                  className="rounded border border-[var(--light-error)] bg-[var(--light-error-container)] px-4 py-2.5 text-xs text-[var(--light-on-error-container)]"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="alfa-btn-primary h-11 w-full text-sm font-medium"
              >
                {submitting ? dict.forms.submitting : dict.forms.submitEnquiry}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

export function PrivacyPdpaView() {
  const { dict } = useSite();

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6 lg:py-10">
      <div className="alfa-eyebrow">
        <ShieldCheck className="h-3.5 w-3.5" />
        <span>Personal Data Protection Act 2010 (Malaysia)</span>
      </div>
      <h1 className="font-display text-[32px] font-semibold leading-[40px] text-[var(--text-primary)] lg:text-[44px] lg:leading-[48px]">
        {dict.footer.pdpaNotice}
      </h1>

      <div className="alfa-surface-lg space-y-4 p-6 text-base leading-relaxed text-[var(--text-secondary)] sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <p className="flex-1">
            ALFA University College (&ldquo;AUC&rdquo;) respects and is committed to protecting personal data in compliance with the <strong>Personal Data Protection Act 2010 (PDPA 2010)</strong> of Malaysia.
          </p>
          <HairlineFigure
            figure="cabinet"
            surface="card"
            label="Governed PDPA 2010 records"
            className="hidden w-16 shrink-0 sm:block"
          />
        </div>
        <h2 className="text-lg font-medium text-[var(--text-primary)]">
          1. Purpose of Collection
        </h2>
        <p>
          Personal information submitted through our website enquiry and application forms is collected solely for academic admissions assessment, programme counselling, regulatory reporting (KPT / MQA / EMGS), and institutional communication.
        </p>
        <h2 className="text-lg font-medium text-[var(--text-primary)]">
          2. Security &amp; Confidentiality
        </h2>
        <p>
          All form submissions are transmitted exclusively over encrypted HTTPS channels, validated server-side, and never shared with unauthorised third parties. Supporting applicant documents in upcoming portal phases are stored in encrypted private object storage with role-based access control.
        </p>
        <h2 className="text-lg font-medium text-[var(--text-primary)]">
          3. Access &amp; Correction Rights
        </h2>
        <p>
          You may request access to, correction of, or withdrawal of consent for your personal data at any time by contacting our Admissions &amp; Compliance Office at{" "}
          <a href="mailto:enquiry@alfa.edu.my" className="font-medium text-[var(--light-primary)] underline">
            enquiry@alfa.edu.my
          </a>
          .
        </p>
      </div>
    </div>
  );
}
