import type { Metadata } from "next";
import { UniversityPartnersView } from "@/src/views/LeadershipAndAboutView";

export const metadata: Metadata = {
  title: "University Partners",
  description:
    "Local and international university articulation partners across Malaysia, Australia, UK, and New Zealand.",
};

export default function UniversityPartnersPage() {
  return <UniversityPartnersView />;
}
