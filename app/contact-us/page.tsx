import type { Metadata } from "next";
import { ContactUsView } from "@/src/views/FormsAndLegalViews";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact ALFA University College in Subang Jaya, Selangor for admissions, APEL, and general enquiries.",
};

export default function ContactUsPage() {
  return <ContactUsView />;
}
