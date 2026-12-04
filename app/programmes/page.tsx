import type { Metadata } from "next";
import { ProgrammesFinderView } from "@/src/views/ProgrammesFinderView";

export const metadata: Metadata = {
  title: "Academic Programmes (64+ MQA Accredited)",
  description:
    "Explore Foundation, SKM, DKM, Diploma, Bachelor, Master, and PhD programmes at ALFA University College in Subang Jaya.",
};

export default function ProgrammesPage() {
  return <ProgrammesFinderView />;
}
