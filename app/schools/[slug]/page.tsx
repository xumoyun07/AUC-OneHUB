import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllSchools, getSchoolBySlug } from "@/src/lib/data";
import { SchoolDetailView } from "@/src/views/SchoolsView";

export function generateStaticParams() {
  return getAllSchools().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const school = getSchoolBySlug(slug);
  if (!school) return { title: "School Not Found" };
  return {
    title: school.name,
    description: school.overview[0] || school.name,
  };
}

export default async function SchoolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const school = getSchoolBySlug(slug);
  if (!school) notFound();
  return <SchoolDetailView school={school} />;
}
