import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllProgrammes, getProgrammeBySlug } from "@/src/lib/data";
import { ProgrammeDetailView } from "@/src/views/ProgrammeDetailView";

export function generateStaticParams() {
  return getAllProgrammes().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const programme = getProgrammeBySlug(slug);
  if (!programme) return { title: "Programme Not Found" };
  return {
    title: `${programme.title} (${programme.level})`,
    description:
      programme.overview[0] ||
      `${programme.title} offered by ${programme.schoolName} at ALFA University College.`,
  };
}

export default async function ProgrammeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const programme = getProgrammeBySlug(slug);
  if (!programme) notFound();
  return <ProgrammeDetailView programme={programme} />;
}
