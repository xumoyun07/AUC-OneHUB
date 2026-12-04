import type { Metadata } from "next";
import { AboutAlfaView } from "@/src/views/LeadershipAndAboutView";

export const metadata: Metadata = {
  title: "About ALFA University College",
  description:
    "Established in 1999 in Subang Jaya, ALFA University College unites creative excellence, technology, and industry-ready education.",
};

export default function AboutAlfaPage() {
  return <AboutAlfaView />;
}
