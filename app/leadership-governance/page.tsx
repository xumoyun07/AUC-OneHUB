import type { Metadata } from "next";
import { LeadershipGovernanceView } from "@/src/views/LeadershipAndAboutView";

export const metadata: Metadata = {
  title: "Leadership & Governance",
  description:
    "Executive messages from the Chairman, Managing Director, and Vice-Chancellor, alongside the Board of Governors.",
};

export default function LeadershipPage() {
  return <LeadershipGovernanceView />;
}
