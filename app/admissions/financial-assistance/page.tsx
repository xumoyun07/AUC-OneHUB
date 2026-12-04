import type { Metadata } from "next";
import { FinancialAssistanceView } from "@/src/views/AdmissionsViews";

export const metadata: Metadata = {
  title: "Financial Assistance & Education Loans",
  description:
    "PTPTN loans, Bank Rakyat Education Financing-i, and KWSP/EPF Account 2 withdrawal guide for ALFA students.",
};

export default function FinancialAssistancePage() {
  return <FinancialAssistanceView />;
}
