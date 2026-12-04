import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Locale } from "@/src/types/alfa";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function stripLocalePrefix(pathname: string): string {
  if (pathname === "/ms") return "/";
  if (pathname.startsWith("/ms/")) return pathname.slice(3) || "/";
  return pathname || "/";
}

const PRESERVED_ACRONYMS = new Set([
  "ALFA",
  "AUC",
  "MQA",
  "KPT",
  "MOHE",
  "EMGS",
  "TVET",
  "SDG",
  "SDGS",
  "AI",
  "UI",
  "UX",
  "3D",
  "IT",
  "MBA",
  "PHD",
  "SPM",
  "STPM",
  "UEC",
  "APEL",
  "PTPTN",
  "EPF",
  "KWSP",
  "JPK",
  "PILC",
  "USJ",
  "BRT",
  "LRT",
  "ISO",
  "UN",
  "UK",
  "NZ",
  "KL",
  "MOU",
  "MOA",
  "THE",
]);

const MINOR_TITLE_WORDS = new Set([
  "a",
  "an",
  "and",
  "as",
  "at",
  "by",
  "for",
  "from",
  "in",
  "into",
  "of",
  "on",
  "or",
  "the",
  "to",
  "via",
  "with",
  "dan",
  "di",
  "ke",
  "dari",
  "untuk",
  "pada",
  "yang",
]);

/**
 * Normalizes imported ALL-CAPS CMS headlines into clean editorial Title Case
 * while preserving uppercase institutional acronyms (ALFA, MQA, SDG, EMGS, etc.).
 */
export function formatEditorialHeadline(raw: string): string {
  const letters = raw.replace(/[^a-zA-Z]/g, "");
  if (!letters) return raw;
  const upperCount = (letters.match(/[A-Z]/g) || []).length;
  // Only normalize headlines that are predominantly all-caps (>75% uppercase)
  if (upperCount / letters.length < 0.75) return raw;

  const words = raw.trim().split(/\s+/);
  return words
    .map((word, idx) => {
      const match = /^([^A-Za-z0-9]*)([A-Za-z0-9'’-]+)([^A-Za-z0-9]*)$/.exec(word);
      if (!match) return word;
      const [, prefix, core, suffix] = match;
      const upper = core.toUpperCase();
      if (PRESERVED_ACRONYMS.has(upper)) {
        return `${prefix}${upper}${suffix}`;
      }
      const lower = core.toLowerCase();
      if (idx > 0 && idx < words.length - 1 && MINOR_TITLE_WORDS.has(lower)) {
        return `${prefix}${lower}${suffix}`;
      }
      return `${prefix}${lower.charAt(0).toUpperCase()}${lower.slice(1)}${suffix}`;
    })
    .join(" ");
}

export function localePath(path: string, locale: Locale): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === "ms") {
    return clean === "/" ? "/ms" : `/ms${clean}`;
  }
  return clean;
}
