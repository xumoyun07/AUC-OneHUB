import type { Metadata } from "next";
import { SdgHubView } from "@/src/views/CampusAndSdgViews";

export const metadata: Metadata = {
  title: "Sustainable Development Goals (SDG)",
  description:
    "ALFA University College commitment to UN Sustainable Development Goals: Goal 1, Goal 4, Goal 5, and Goal 17.",
};

export default function SdgPage() {
  return <SdgHubView />;
}
