import type { Metadata } from "next";
import { InternationalAdmissionsView } from "@/src/views/AdmissionsViews";

export const metadata: Metadata = {
  title: "Admissions for International Students",
  description:
    "International application steps, EMGS Student Pass visa checklist, and English requirements (IELTS/MUET/TOEFL) at ALFA University College.",
};

export default function InternationalStudentsPage() {
  return <InternationalAdmissionsView />;
}
