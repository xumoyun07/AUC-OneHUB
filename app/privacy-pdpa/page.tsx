import type { Metadata } from "next";
import { PrivacyPdpaView } from "@/src/views/FormsAndLegalViews";

export const metadata: Metadata = {
  title: "PDPA 2010 Privacy Notice",
  description:
    "Personal Data Protection Act 2010 (PDPA) privacy notice and data governance standards of ALFA University College.",
};

export default function PrivacyPdpaPage() {
  return <PrivacyPdpaView />;
}
