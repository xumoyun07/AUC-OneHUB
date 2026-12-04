import type { Metadata } from "next";
import { LifelongLearningView } from "@/src/views/LeadershipAndAboutView";

export const metadata: Metadata = {
  title: "Lifelong Learning Access Policy",
  description:
    "ALFA University College policy on lifelong learning, APEL pathways, and inclusive higher education access.",
};

export default function LifelongLearningPage() {
  return <LifelongLearningView />;
}
