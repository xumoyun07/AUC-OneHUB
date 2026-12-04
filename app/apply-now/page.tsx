import type { Metadata } from "next";
import { ApplyNowView } from "@/src/views/FormsAndLegalViews";

export const metadata: Metadata = {
  title: "Apply Now",
  description:
    "Submit your online admission application request to ALFA University College securely.",
};

export default function ApplyNowPage() {
  return <ApplyNowView />;
}
