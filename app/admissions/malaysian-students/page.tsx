import type { Metadata } from "next";
import { MalaysianAdmissionsView } from "@/src/views/AdmissionsViews";

export const metadata: Metadata = {
  title: "Admissions for Malaysian Students",
  description:
    "Admission steps, SPM/STPM/UEC/APEL pathways, and payment guidance for Malaysian students at ALFA University College.",
};

export default function MalaysianStudentsPage() {
  return <MalaysianAdmissionsView />;
}
