import type { Metadata } from "next";
import { PaymentMethodsView } from "@/src/views/AdmissionsViews";

export const metadata: Metadata = {
  title: "Payment Methods",
  description:
    "Official Hong Leong Bank tuition payment details and upcoming Billplz FPX/Card portal integration at ALFA University College.",
};

export default function PaymentMethodsPage() {
  return <PaymentMethodsView />;
}
