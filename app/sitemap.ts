import type { MetadataRoute } from "next";
import { getAllPosts, getAllProgrammes, getAllSchools, getSiteContent } from "@/src/lib/data";

const BASE = "https://alfa.edu.my";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/programmes",
    "/schools",
    "/about-alfa",
    "/leadership-governance",
    "/university-partners",
    "/lifelong-learning-access-policy",
    "/career",
    "/admissions/malaysian-students",
    "/admissions/international-students",
    "/admissions/financial-assistance",
    "/admissions/payment-methods",
    "/life-at-alfa",
    "/pilc-language-center",
    "/sustainable-development-goals",
    "/news",
    "/apply-now",
    "/contact-us",
    "/privacy-pdpa",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const p of staticPaths) {
    entries.push({ url: `${BASE}${p || "/"}`, changeFrequency: "weekly", priority: p === "" ? 1 : 0.8 });
    entries.push({ url: `${BASE}/ms${p}`, changeFrequency: "weekly", priority: p === "" ? 0.9 : 0.7 });
  }

  for (const s of getAllSchools()) {
    entries.push({ url: `${BASE}/schools/${s.slug}`, changeFrequency: "monthly", priority: 0.8 });
  }

  for (const pr of getAllProgrammes()) {
    entries.push({ url: `${BASE}/programmes/${pr.slug}`, changeFrequency: "monthly", priority: 0.85 });
  }

  for (const g of getSiteContent().sdg.goals) {
    entries.push({ url: `${BASE}/sustainable-development-goals/${g.slug}`, changeFrequency: "monthly", priority: 0.7 });
  }

  for (const post of getAllPosts()) {
    entries.push({ url: `${BASE}/news/${post.slug}`, changeFrequency: "yearly", priority: 0.6 });
  }

  return entries;
}
