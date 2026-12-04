import programmesData from "@/src/data/programmes.json";
import schoolsData from "@/src/data/schools.json";
import postsData from "@/src/data/posts.json";
import pagesData from "@/src/data/pages.json";
import redirectsData from "@/src/data/redirects.json";
import type {
  NewsPost,
  Programme,
  QualificationLevel,
  RedirectRule,
  School,
  SiteContent,
} from "@/src/types/alfa";

export const QUALIFICATION_LEVELS: QualificationLevel[] = [
  "Foundation",
  "Diploma",
  "Bachelor",
  "Masters",
  "PhD",
  "SKM",
  "DKM",
];

export function getAllProgrammes(): Programme[] {
  return programmesData as Programme[];
}

export function getProgrammeBySlug(slug: string): Programme | undefined {
  return getAllProgrammes().find(
    (p) => p.slug === slug || p.legacySlug === slug
  );
}

export function getProgrammesBySchool(schoolSlug: string): Programme[] {
  return getAllProgrammes().filter((p) => p.schoolSlug === schoolSlug);
}

export function getAllSchools(): School[] {
  return schoolsData as School[];
}

export function getSchoolBySlug(slug: string): School | undefined {
  return getAllSchools().find((s) => s.slug === slug);
}

export function getAllPosts(): NewsPost[] {
  return (postsData as NewsPost[]).slice().sort((a, b) => (b.date > a.date ? 1 : -1));
}

export function getPostBySlug(slug: string): NewsPost | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function getSiteContent(): SiteContent {
  return pagesData as SiteContent;
}

export function getRedirects(): RedirectRule[] {
  return redirectsData as RedirectRule[];
}
