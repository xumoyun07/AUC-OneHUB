import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSiteContent } from "@/src/lib/data";
import { SdgGoalDetailView } from "@/src/views/CampusAndSdgViews";

export function generateStaticParams() {
  return getSiteContent().sdg.goals.map((g) => ({ goal: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ goal: string }>;
}): Promise<Metadata> {
  const { goal } = await params;
  const found = getSiteContent().sdg.goals.find((g) => g.slug === goal);
  if (!found) return { title: "SDG Goal Not Found" };
  return {
    title: `${found.code}: ${found.title}`,
    description: found.paragraphs[0] || found.title,
  };
}

export default async function SdgGoalPage({
  params,
}: {
  params: Promise<{ goal: string }>;
}) {
  const { goal } = await params;
  const found = getSiteContent().sdg.goals.find((g) => g.slug === goal);
  if (!found) notFound();
  return <SdgGoalDetailView goal={found} />;
}
